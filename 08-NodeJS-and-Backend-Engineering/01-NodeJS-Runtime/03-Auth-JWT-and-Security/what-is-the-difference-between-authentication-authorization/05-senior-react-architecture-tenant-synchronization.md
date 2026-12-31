# **Senior React architecture: tenant synchronization across tabs and real-time connections**

The core design principle is:

**A tenant switch is a security-sensitive context transition, not just a React state update.**

BroadcastChannel coordinates tabs. WebSocket or SSE transports deliver real-time events. Neither is an authorization boundary. The backend must validate the tenant and user permissions for every connection and event subscription.

I would design this around a centralized **Tenant Context Coordinator** with four responsibilities:

1. Synchronize tenant changes across browser tabs.
2. Invalidate old tenant state and pending asynchronous work.
3. Rebind real-time connections to the new tenant.
4. Reject stale events, callbacks, and reconnect attempts.

## **1. Target architecture**

**Backend — source of truth**

Session · tenant membership · authorization · connection validation

**Tenant Context Coordinator**

tenantId · epoch · status · AbortController

**BroadcastChannel**

Cross-tab notification

**Realtime Manager**

WebSocket / SSE lifecycle

**Tab A**

React · Query cache · UI

**Tab B**

React · Query cache · UI

Each tab owns its own connection. BroadcastChannel carries synchronization messages, not tokens or trusted authorization decisions.

## **2. Define a tenant context with an epoch**

The epoch is a monotonically increasing number that identifies each context transition. It protects against the A → B → A problem, where an old event from the first A connection could otherwise look valid after returning to tenant A.

```typescript
type TenantStatus =
  | "active"
  | "switching"
  | "disconnected";

type TenantContext = {
  tenantId: string | null;
  epoch: number;
  status: TenantStatus;
};

let tenantContext: TenantContext = {
  tenantId: null,
  epoch: 0,
  status: "disconnected",
};

function getTenantContext() {
  return tenantContext;
}

function updateTenantContext(next: TenantContext) {
  tenantContext = next;
}
```

Every asynchronous operation captures the context at the time it starts.

```typescript
function isCurrentContext(
  tenantId: string,
  epoch: number
) {
  const current = getTenantContext();

  return (
    current.status === "active" &&
    current.tenantId === tenantId &&
    current.epoch === epoch
  );
}
```

An event is accepted only if its tenant and epoch match the active context.

## **3. BroadcastChannel synchronization**

Use BroadcastChannel to notify other tabs that the active tenant context changed.

Important rules:

- Include a unique message ID and origin tab ID.
- Include the new tenant ID and epoch.
- Do not broadcast access tokens, refresh tokens, session IDs, or sensitive user data.
- Treat messages as untrusted notifications.
- Ask the backend to validate the session's current tenant before activating it.
- Ignore older epochs and messages originating from the same tab.

```typescript
type TenantMessage = {
  type: "TENANT_CHANGED";
  messageId: string;
  sourceTabId: string;
  tenantId: string;
  epoch: number;
};

const tabId = crypto.randomUUID();

const channel = new BroadcastChannel(
  "app-tenant-sync"
);

function publishTenantChange(
  tenantId: string,
  epoch: number
) {
  const message: TenantMessage = {
    type: "TENANT_CHANGED",
    messageId: crypto.randomUUID(),
    sourceTabId: tabId,
    tenantId,
    epoch,
  };

  channel.postMessage(message);
}
```

Receiver:

```typescript
const processedMessages = new Set<string>();

channel.onmessage = async (event) => {
  const message = event.data as TenantMessage;

  if (message.type !== "TENANT_CHANGED") return;

  if (message.sourceTabId === tabId) return;

  if (processedMessages.has(message.messageId)) return;

  processedMessages.add(message.messageId);

  const current = getTenantContext();

  if (message.epoch <= current.epoch) return;

  // Do not trust the message as proof of authorization.
  await synchronizeTenantFromServer(message);
};
```

`processedMessages` should be bounded in a production implementation so it does not grow indefinitely. Also validate the message schema and tenant ID format before processing it.

### **Important production correction: use a server-issued revision across tabs**

A local epoch is excellent for rejecting stale work inside one tab, but it is not a reliable cross-tab ordering mechanism: Tab A and Tab B may have different local counters.

Use two separate values:

- `contextVersion`: server-issued, monotonically increasing version for the authenticated session's tenant context. Used for cross-tab synchronization.
- `generation`: local monotonically increasing number. Used to invalidate callbacks, requests, and connections inside one tab.

The tenant-switch API should return the authoritative context version:

```typescript
type TenantSwitchResponse = {
  tenantId: string;
  contextVersion: number;
};

// Server validates membership and updates the session.
async function switchTenantOnServer(
  tenantId: string
): Promise<TenantSwitchResponse> {
  const response = await fetch("/api/session/tenant", {
    method: "PUT",
    credentials: "include",
    headers: {
      "Content-Type": "application/json",
      "X-CSRF-Token": getCsrfToken(),
    },
    body: JSON.stringify({ tenantId }),
  });

  if (!response.ok) {
    throw new Error("Tenant switch failed");
  }

  return response.json();
}
```

The server must update the session context atomically and return its new version. Other tabs use the BroadcastChannel message only as a signal to fetch the current context from the server.

## **4. Build a race-safe cross-tab coordinator**

```typescript
type ServerTenantContext = {
  tenantId: string;
  contextVersion: number;
};

let generation = 0;
let currentContextVersion = -1;
let switchController: AbortController | null = null;

async function fetchServerTenantContext(
  signal?: AbortSignal
): Promise<ServerTenantContext> {
  const response = await fetch("/api/session/context", {
    credentials: "include",
    signal,
  });

  if (!response.ok) {
    throw new Error("Unable to validate session");
  }

  return response.json();
}

async function applyTenantContext(
  context: ServerTenantContext
) {
  if (context.contextVersion < currentContextVersion) {
    return;
  }

  // Invalidate all callbacks from the previous context.
  const myGeneration = ++generation;

  switchController?.abort();
  switchController = new AbortController();

  // Immediately block tenant-owned UI.
  updateTenantContext({
    tenantId: null,
    epoch: myGeneration,
    status: "switching",
  });

  // Stop previous real-time subscriptions.
  realtimeManager.stop();

  // Cancel and remove tenant-specific cached data here.
  await clearPreviousTenantState();

  // A newer transition may have started while cleanup was running.
  if (myGeneration !== generation) return;

  currentContextVersion = context.contextVersion;

  // The server context is now validated.
  updateTenantContext({
    tenantId: context.tenantId,
    epoch: myGeneration,
    status: "active",
  });

  // Realtime manager creates a new, tenant-scoped connection.
  realtimeManager.start({
    tenantId: context.tenantId,
    generation: myGeneration,
  });
}
```

`clearPreviousTenantState()` is where you cancel and remove tenant-scoped React Query data, reset tenant-specific Redux state, clear persisted tenant data, and reset forms or selections. Its implementation should be idempotent.

The local generation check prevents an older asynchronous cleanup or connection setup from activating after a newer switch.

### **Publish only after the server confirms the switch**

```typescript
async function changeTenant(tenantId: string) {
  const result = await switchTenantOnServer(tenantId);

  await applyTenantContext(result);

  channel.postMessage({
    type: "TENANT_CHANGED",
    messageId: crypto.randomUUID(),
    sourceTabId: tabId,
  });
}
```

### **Receive messages in other tabs**

```typescript
channel.addEventListener("message", async (event) => {
  const message = event.data;

  if (
    message?.type !== "TENANT_CHANGED" ||
    message?.sourceTabId === tabId
  ) {
    return;
  }

  // A notification is not authorization.
  // Read the authoritative server state.
  const serverContext = await fetchServerTenantContext();

  await applyTenantContext(serverContext);
});
```

For production, also handle:

- `visibilitychange` when a suspended tab becomes active.
- `pageshow` for restored pages.
- Session expiry or revocation.
- Failed synchronization by keeping tenant UI blocked.
- Duplicate notifications and simultaneous tenant switches.

The server's context version—not the notification's contents—decides which tenant is active.

## **5. WebSocket rebinding without stale event leaks**

A common mistake is to change `tenantId` in React state but keep the original WebSocket connection alive.

That old connection may still deliver events after the switch.

The real-time manager should own the connection lifecycle. Every connection captures the tenant ID and local generation that created it.

```typescript
type ConnectionContext = {
  tenantId: string;
  generation: number;
};

class RealtimeManager {
  private socket: WebSocket | null = null;
  private activeGeneration = -1;

  start(context: ConnectionContext) {
    this.stop();

    this.activeGeneration = context.generation;

    const socket = new WebSocket(
      `wss://api.example.com/realtime?tenantId=${
        encodeURIComponent(context.tenantId)
      }`
    );

    this.socket = socket;

    socket.onmessage = (event) => {
      if (this.socket !== socket) return;

      if (
        !isCurrentContext(
          context.tenantId,
          context.generation
        )
      ) {
        return;
      }

      const message = JSON.parse(event.data);

      if (message.tenantId !== context.tenantId) {
        return;
      }

      this.handleMessage(message);
    };

    socket.onclose = () => {
      // An old connection must not affect a new one.
      if (this.socket !== socket) return;

      this.socket = null;
    };

    socket.onerror = (error) => {
      if (this.socket !== socket) return;

      this.handleError(error);
    };
  }

  stop() {
    const oldSocket = this.socket;

    // Detach first, so old callbacks cannot affect new state.
    this.socket = null;
    this.activeGeneration = -1;

    if (oldSocket) {
      oldSocket.onopen = null;
      oldSocket.onmessage = null;
      oldSocket.onerror = null;
      oldSocket.onclose = null;

      if (
        oldSocket.readyState === WebSocket.OPEN ||
        oldSocket.readyState === WebSocket.CONNECTING
      ) {
        oldSocket.close(1000, "Tenant context changed");
      }
    }
  }

  private handleMessage(message: unknown) {
    // Dispatch to tenant-scoped event handlers.
  }

  private handleError(error: Event) {
    // Report connection error.
  }
}

const realtimeManager = new RealtimeManager();
```

This uses three safeguards:

1. `this.socket !== socket` rejects callbacks from an obsolete connection.
2. `isCurrentContext()` rejects events from an obsolete local generation.
3. The event's `tenantId` must match the active tenant.

The WebSocket URL's tenant ID is only a requested subscription. The server must authenticate the connection and authorize that tenant independently.

## **6. SSE rebinding with AbortController**

SSE uses `EventSource`, which does not support custom authorization headers or an `AbortSignal` constructor option. For cookie-authenticated SSE, use `EventSource` and close the old instance. If you need explicit cancellation and custom headers, use `fetch()` with a streaming response.

A `fetch`-based SSE client gives more control:

```typescript
class SSEManager {
  private controller: AbortController | null = null;

  async start(context: ConnectionContext) {
    this.stop();

    const controller = new AbortController();
    this.controller = controller;

    try {
      const response = await fetch(
        `/api/events?tenantId=${encodeURIComponent(
          context.tenantId
        )}`,
        {
          credentials: "include",
          signal: controller.signal,
          headers: {
            Accept: "text/event-stream",
          },
        }
      );

      if (!response.ok || !response.body) {
        throw new Error("SSE connection failed");
      }

      if (
        this.controller !== controller ||
        !isCurrentContext(
          context.tenantId,
          context.generation
        )
      ) {
        return;
      }

      const reader = response.body.getReader();
      const decoder = new TextDecoder();

      while (!controller.signal.aborted) {
        const { value, done } = await reader.read();

        if (done) break;

        if (
          this.controller !== controller ||
          !isCurrentContext(
            context.tenantId,
            context.generation
          )
        ) {
          break;
        }

        const chunk = decoder.decode(value, {
          stream: true,
        });

        // Production: use a proper SSE parser to handle
        // multiline data, event names and chunk boundaries.
        this.processChunk(chunk, context);
      }

      reader.releaseLock();
    } catch (error) {
      if (!controller.signal.aborted) {
        this.handleError(error);
      }
    }
  }

  stop() {
    this.controller?.abort();
    this.controller = null;
  }

  private processChunk(
    chunk: string,
    context: ConnectionContext
  ) {
    if (
      !isCurrentContext(
        context.tenantId,
        context.generation
      )
    ) {
      return;
    }

    // Parse complete SSE events and dispatch them.
  }

  private handleError(error: unknown) {
    // Report error and schedule controlled reconnect.
  }
}
```

Use a real SSE parser in production. Network chunks are not guaranteed to align with complete SSE events.

## **7. Reconnection must also be generation-safe**

This is a frequently missed source of stale event leaks.

Consider this sequence:

1. Tenant A WebSocket disconnects.
2. A reconnect timer is scheduled.
3. User switches to Tenant B.
4. Tenant B connection starts.
5. Tenant A's reconnect timer fires.

Without protection, the old connection can be recreated.

Use a generation check inside every reconnect callback:

```typescript
function scheduleReconnect(
  context: ConnectionContext,
  delay: number
) {
  setTimeout(() => {
    if (
      !isCurrentContext(
        context.tenantId,
        context.generation
      )
    ) {
      return;
    }

    realtimeManager.start(context);
  }, delay);
}
```

In a production implementation, retain the timeout ID and clear it during `stop()`. Also use exponential backoff, jitter, a maximum retry policy, and a connection identity check.

## **8. React integration**

Avoid creating WebSockets inside individual components. That creates duplicate connections, difficult cleanup, and stale closures.

Instead, use one application-level real-time manager.

```typescript
function TenantRealtimeProvider() {
  const tenant = useTenantStore();

  useEffect(() => {
    if (
      !tenant.tenantId ||
      tenant.status !== "active"
    ) {
      return;
    }

    const context = {
      tenantId: tenant.tenantId,
      generation: tenant.generation,
    };

    realtimeManager.start(context);

    return () => {
      realtimeManager.stop();
    };
  }, [
    tenant.tenantId,
    tenant.generation,
    tenant.status,
  ]);

  return null;
}
```

Mount this provider inside the authenticated application, above tenant-specific pages.

For event subscriptions, make handlers explicitly disposable:

```typescript
function subscribeToOrderUpdates(
  handler: (event: OrderEvent) => void
) {
  return eventBus.subscribe("order.updated", handler);
}

useEffect(() => {
  return subscribeToOrderUpdates((event) => {
    if (event.tenantId !== tenantId) return;

    queryClient.invalidateQueries({
      queryKey: ["tenant", tenantId, "orders"],
    });
  });
}, [tenantId, queryClient]);
```

The subscription function should return an unsubscribe callback. This ensures component unmounts do not leave event listeners behind.

## **9. Backend responsibilities**

Frontend checks protect the UI from stale events. They do not provide tenant isolation.

The backend must enforce these rules:

| Area                | Backend responsibility                                          |
| ------------------- | --------------------------------------------------------------- |
| WebSocket handshake | Authenticate session and validate requested tenant membership   |
| SSE connection      | Authenticate and authorize tenant before streaming              |
| Subscription        | Subscribe only to authorized tenant topics                      |
| Event delivery      | Filter events by authorized tenant                              |
| Tenant switch       | Atomically update session context and increment context version |
| Reconnection        | Revalidate current session and tenant membership                |
| Revocation          | Close connections when session or tenant access is revoked      |

For WebSocket, the server should associate each connection with an immutable authorized context:

```typescript
type AuthorizedConnection = {
  userId: string;
  tenantId: string;
  sessionVersion: number;
  connectionId: string;
};
```

Do not rely on a mutable global `session.activeTenantId` lookup for every event without accounting for concurrent requests and switches. Each connection should have a validated tenant context, and the server should revoke or invalidate it when the session context changes.

For cookie-authenticated WebSocket connections, validate the `Origin` header and authenticate the session during the handshake. Avoid putting bearer tokens in URLs.

## **10. Full lifecycle**

1. **User switches Tenant A → Tenant B**

   Immediately block tenant-owned UI and start the server-side tenant switch.
2. **Backend validates Tenant B**

   Verify membership, update the session atomically, and return the new `contextVersion`.
3. **Current tab cleans up**

   Increment local generation, abort old requests, remove old cache, stop WebSocket/SSE, and clear subscriptions.
4. **Current tab activates Tenant B**

   Establish a fresh connection and load Tenant B data.
5. **BroadcastChannel notifies other tabs**

   Other tabs fetch authoritative session context, clean up their old state, and activate Tenant B.
6. **Old events and reconnects are rejected**

   Connection identity, tenant ID, and generation checks prevent old callbacks from updating the new UI.

## **11. Production test scenarios**

| Scenario                                   | Expected result                                         |
| ------------------------------------------ | ------------------------------------------------------- |
| A → B switch while A WebSocket is open     | A connection closes; B gets a fresh connection          |
| A event arrives after B activation         | Event is discarded                                      |
| A reconnect timer fires after B activation | Reconnect is rejected                                   |
| A → B → A quickly                          | First A connection cannot update second A context       |
| Two tabs switch simultaneously             | Server context version determines authoritative state   |
| Browser tab wakes after suspension         | Session context is revalidated                          |
| Tenant membership is revoked               | Server terminates subscription; client blocks tenant UI |
| React Strict Mode mounts/unmounts          | No duplicate persistent connection or leaked listener   |
| SSE response arrives after abort           | Old stream is ignored                                   |
| Network disconnects during switching       | Only the currently active tenant may reconnect          |

## **12. Senior architect design decisions**

**BroadcastChannel**

Use

Cross-tab notifications only. Server remains the authority.

**Local generation**

Use

Reject stale callbacks, requests, events, and reconnects.

**Server context version**

Use

Order tenant transitions across tabs.

**Centralized connection manager**

Use

One controlled WebSocket/SSE lifecycle per tab and authenticated application context.

**Frontend-only authorization**

Avoid

Always enforce tenant authorization on the backend.

**My interview-level conclusion:** I would use BroadcastChannel for cross-tab coordination, a server-issued context version for authoritative ordering, a local generation counter for stale-work protection, and a centralized real-time connection manager for WebSocket/SSE lifecycle management. Every event, callback, and reconnect must prove that it still belongs to the active tenant generation. The backend remains the final security boundary.

A useful next step is to implement this as a complete React + TypeScript + Node.js reference architecture with TanStack Query, Zustand, WebSocket, SSE, and integration tests.
