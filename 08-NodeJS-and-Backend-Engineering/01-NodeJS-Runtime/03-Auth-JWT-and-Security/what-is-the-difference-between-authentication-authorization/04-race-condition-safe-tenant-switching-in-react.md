# **Race-Condition-Safe Tenant Switching in React**

As a senior React architect, I would design tenant switching as a **controlled security transition**, not simply update a `tenantId` state variable.

The primary requirement is:

Security invariant

**Once Tenant B becomes active, no data, API response, mutation result, cached state, or UI state belonging to Tenant A must be rendered in Tenant B's context.**

I would implement this using:

1. Centralized tenant-switch orchestration.
2. Tenant-scoped query keys.
3. Request cancellation using AbortController.
4. Generation IDs to reject stale responses.
5. Cache and Redux state cleanup.
6. Server-side tenant validation.
7. UI isolation while switching.
8. Cross-tab synchronization.

## **1. Understand the real-world race condition**

Consider this scenario:

## **Tenant switching race condition**

**Tenant A — ABC Bank**

- Customer API request starts.
- Transaction API request starts.
- 10,000 customers are cached.
- A transaction update is pending.

**User switches to Tenant B**

- Tenant A requests are cancelled.
- Tenant A cache is removed.
- Tenant-specific UI state is reset.
- Tenant B membership is validated.

**Tenant B — XYZ Bank**

- Tenant B dashboard loads.
- Tenant B customers are fetched.
- Only Tenant B data is rendered.

**Late response from Tenant A arrives**

The response must be rejected, even if request cancellation failed or the server had already completed the operation.

## **2. Architecture: Centralized tenant switch manager**

I would create a dedicated `TenantManager` service.

```plaintext
TenantManager
    |
    ├── Switch lock / generation ID
    |
    ├── Cancel previous requests
    |
    ├── Remove previous tenant cache
    |
    ├── Reset tenant-specific Redux state
    |
    ├── Validate new tenant membership
    |
    ├── Update authenticated tenant context
    |
    ├── Load new tenant permissions
    |
    └── Initialize new tenant data
```

The key idea is that all tenant switches must go through this service.

Components should never directly execute:

```javascript
setTenantId("T002");
```

Instead:

```javascript
await tenantManager.switchTenant("T002");
```

## **3. Step 1: Tenant-aware query keys**

Never use generic query keys.

Incorrect:

```javascript
useQuery({
  queryKey: ["customers"],
  queryFn: getCustomers
});
```

Correct:

```javascript
export const queryKeys = {
  customers: (tenantId, generation) => [
    "tenant",
    tenantId,
    generation,
    "customers"
  ],

  customer: (tenantId, generation, customerId) => [
    "tenant",
    tenantId,
    generation,
    "customer",
    customerId
  ],

  transactions: (tenantId, generation) => [
    "tenant",
    tenantId,
    generation,
    "transactions"
  ]
};
```

Why include `generation`?

Suppose the user switches:

```plaintext
Tenant A → Tenant B → Tenant A
```

The second Tenant A session has a different generation.

This prevents responses from the first Tenant A session from being mistaken for data belonging to the newly activated session.

The generation is a client-side isolation mechanism, not an authorization credential.

## **4. Step 2: Create a centralized TenantManager**

I would maintain three pieces of information:

- `activeTenantId`
- `switching` status
- `generation` number

Example using Zustand:

```javascript
import { create } from "zustand";

export const useTenantStore = create((set) => ({
  activeTenantId: null,
  generation: 0,
  status: "idle",

  beginSwitch: () =>
    set((state) => ({
      status: "switching",
      generation: state.generation + 1
    })),

  activateTenant: (tenantId) =>
    set({
      activeTenantId: tenantId,
      status: "active"
    }),

  resetTenant: () =>
    set({
      activeTenantId: null,
      status: "idle"
    }),

  failSwitch: () =>
    set({
      activeTenantId: null,
      status: "error"
    })
}));
```

Notice that `beginSwitch()` increments the generation immediately.

This ensures previously captured generation values become invalid before asynchronous operations complete.

## **5. Step 3: Cancel previous tenant requests**

TanStack Query supports AbortSignal.

```javascript
function useCustomers() {
  const tenantId = useTenantStore(
    state => state.activeTenantId
  );

  const generation = useTenantStore(
    state => state.generation
  );

  const status = useTenantStore(
    state => state.status
  );

  return useQuery({
    queryKey: queryKeys.customers(
      tenantId,
      generation
    ),

    enabled: Boolean(tenantId) && status === "active",

    queryFn: async ({ signal }) => {
      const response = await fetch(
        `/api/tenants/${tenantId}/customers`,
        { signal }
      );

      if (!response.ok) {
        throw new Error("Failed to fetch customers");
      }

      return response.json();
    }
  });
}
```

During switching:

```javascript
await queryClient.cancelQueries({
  queryKey: ["tenant", previousTenantId]
});
```

**Important:** Passing the signal to `fetch` is essential. Merely calling `cancelQueries()` does not guarantee the underlying HTTP operation has stopped.

Also, cancellation does not undo server-side operations that have already started.

## **6. Step 4: Implement the actual tenant switch**

Here is the central orchestration logic.

```javascript
class TenantManager {
  constructor(queryClient, store, api) {
    this.queryClient = queryClient;
    this.store = store;
    this.api = api;
    this.switchPromise = null;
  }

  async switchTenant(nextTenantId) {
    // Prevent simultaneous switching operations.
    if (this.switchPromise) {
      return this.switchPromise;
    }

    this.switchPromise = this.performSwitch(nextTenantId);

    try {
      return await this.switchPromise;
    } finally {
      this.switchPromise = null;
    }
  }

  async performSwitch(nextTenantId) {
    const previousTenantId =
      this.store.getState().activeTenantId;

    if (previousTenantId === nextTenantId) {
      return;
    }

    // 1. Immediately block tenant-sensitive rendering.
    this.store.getState().beginSwitch();

    const generation =
      this.store.getState().generation;

    try {
      // 2. Cancel old tenant requests.
      if (previousTenantId) {
        await this.queryClient.cancelQueries({
          queryKey: ["tenant", previousTenantId]
        });
      }

      // 3. Remove old tenant cache.
      if (previousTenantId) {
        this.queryClient.removeQueries({
          queryKey: ["tenant", previousTenantId]
        });
      }

      // 4. Reset tenant-specific Redux state.
      this.store.getState().resetTenantData?.();

      // 5. Ask backend to validate and switch tenant.
      const result = await this.api.switchTenant(
        nextTenantId
      );

      // 6. Ensure this transition is still current.
      if (
        this.store.getState().generation !== generation
      ) {
        return;
      }

      // 7. Activate the validated tenant.
      this.store.getState().activateTenant(
        result.tenantId
      );

      // 8. Load initial data for the new tenant.
      await this.queryClient.prefetchQuery({
        queryKey: queryKeys.customers(
          result.tenantId,
          generation
        ),
        queryFn: ({ signal }) =>
          this.api.getCustomers(
            result.tenantId,
            signal
          )
      });

    } catch (error) {
      this.store.getState().failSwitch();
      throw error;
    }
  }
}
```

This illustrates the orchestration pattern, but I would strengthen it before production:

- The switch lock must support explicit cancellation or superseding requests rather than silently ignoring a second tenant selection.
- Compare-and-set generation checks should protect every asynchronous completion.
- Activate the tenant only after the backend has established and validated the new session context.
- Do not let prefetch failure or an obsolete transition accidentally leave the application in a partially active state.
- Reset sensitive state before any new tenant data can render.

I would generally use a monotonically increasing transition ID and an AbortController for the entire switch operation.

## **7. Step 5: Reject stale API responses**

This is one of the most important protections.

Even if cancellation fails, we should verify the response belongs to the current tenant generation.

Create a reusable API wrapper:

```javascript
async function tenantFetch({
  url,
  tenantId,
  generation,
  signal
}) {
  const response = await fetch(url, { signal });

  if (!response.ok) {
    throw new Error("API request failed");
  }

  const data = await response.json();

  const current = useTenantStore.getState();

  if (
    current.activeTenantId !== tenantId ||
    current.generation !== generation ||
    current.status !== "active"
  ) {
    throw new Error("Stale tenant response");
  }

  return data;
}
```

Use it inside a query:

```javascript
useQuery({
  queryKey: queryKeys.customers(
    tenantId,
    generation
  ),

  queryFn: ({ signal }) =>
    tenantFetch({
      url: `/api/tenants/${tenantId}/customers`,
      tenantId,
      generation,
      signal
    })
});
```

This protects against stale responses reaching the query cache through this API wrapper.

However, I would also protect component rendering and mutation callbacks. A stale response must not be written into shared Redux state or displayed through an unscoped component state variable.

## **8. Step 6: Implement a tenant rendering boundary**

This is an additional safety layer.

Even if an old component has data in memory, it should not render after the active tenant changes.

```javascript
function TenantBoundary({ children }) {
  const status = useTenantStore(
    state => state.status
  );

  const tenantId = useTenantStore(
    state => state.activeTenantId
  );

  const generation = useTenantStore(
    state => state.generation
  );

  if (status !== "active" || !tenantId) {
    return <TenantSwitchLoader />;
  }

  return (
    <TenantApplication
      key={`${tenantId}:${generation}`}
    >
      {children}
    </TenantApplication>
  );
}
```

Why use a React `key`?

When the tenant or generation changes, React unmounts the previous tenant application subtree and mounts a new one.

This helps clear:

- Component-local state.
- Uncontrolled form values.
- Selected customer records.
- Modal state.
- Tenant-specific filters.
- Temporary UI selections.

It is not a replacement for cache cleanup, but it provides an additional isolation boundary.

## **9. Step 7: Handle pending mutations**

A common architectural mistake is cancelling queries but ignoring mutations.

Consider:

```plaintext
Tenant A:
User submits transaction approval.

Tenant switch:
User switches to Tenant B.

Late mutation response:
Tenant A approval completes.
```

There are two separate problems:

1. The server operation may already have been executed.
2. The old mutation response may update the new tenant's UI.

My approach:

- Disable tenant switching during critical non-idempotent operations, or require explicit confirmation.
- Use server-side authorization for every mutation.
- Bind mutations to the tenant and authenticated session under which they started.
- Use idempotency keys for operations such as payments.
- Ignore stale mutation callbacks when their generation is no longer active.
- Never assume aborting an HTTP request rolls back a transaction.

Example:

```javascript
const mutation = useMutation({
  mutationFn: approveTransaction,

  onSuccess: (data, variables) => {
    const current = useTenantStore.getState();

    if (
      current.activeTenantId !== variables.tenantId ||
      current.generation !== variables.generation ||
      current.status !== "active"
    ) {
      return;
    }

    queryClient.invalidateQueries({
      queryKey: queryKeys.transactions(
        variables.tenantId,
        variables.generation
      )
    });
  }
});
```

## **10. Step 8: Backend enforcement is mandatory**

React-side protection cannot guarantee data security by itself.

The Node.js backend must validate the tenant context independently.

Example:

```javascript
async function getCustomers(req, res) {
  const authenticatedUserId = req.user.id;

  // Resolve active tenant from trusted server-side context.
  const tenantId = req.session.activeTenantId;

  const membership = await db.membership.findFirst({
    where: {
      userId: authenticatedUserId,
      tenantId,
      status: "ACTIVE"
    }
  });

  if (!membership) {
    return res.sendStatus(403);
  }

  const customers = await db.customer.findMany({
    where: {
      tenantId
    }
  });

  res.json(customers);
}
```

Do not trust the tenant ID supplied by the browser as proof of access.

For concurrent tenant switches across tabs or requests, also consider session-version checks and transactional session updates.

## **11. Cross-tab synchronization**

Another scenario senior architects should consider:

```plaintext
Browser Tab 1 → Tenant A
Browser Tab 2 → Tenant A

Tab 1 switches to Tenant B.

Tab 2 still displays Tenant A.
```

Use `BroadcastChannel` to notify other tabs.

```javascript
const channel = new BroadcastChannel("tenant-events");

function notifyTenantSwitch(tenantId) {
  channel.postMessage({
    type: "TENANT_CHANGED",
    tenantId
  });
}

channel.onmessage = (event) => {
  if (event.data.type === "TENANT_CHANGED") {
    window.location.reload();
  }
};
```

In production, I would use a versioned, non-sensitive notification and have each tab revalidate its server-side session context before rendering. Do not treat the message itself as authorization.

Also account for logout and session revocation across tabs.

## **12. Complete production testing strategy**

| Test case                   | Expected behavior                    |
| --------------------------- | ------------------------------------ |
| A → B switch                | A data immediately disappears        |
| A API response arrives late | Response rejected                    |
| A → B → A rapidly           | Old A generation rejected            |
| Switch during API request   | Request cancelled where possible     |
| Switch during mutation      | No cross-tenant UI update            |
| Switch API fails            | No partially activated tenant        |
| Browser tab switching       | Other tabs revalidate context        |
| Logout during switching     | Session and sensitive caches cleared |
| Refresh browser             | Only validated active tenant loads   |
| Persisted cache contains A  | A data is not rendered under B       |

## **13. Final architecture: Defense in depth**

## **Tenant isolation layers**

**Layer 1 — React UI isolation**

Tenant boundary, loading state, component remount.

**Layer 2 — Query cache isolation**

Tenant-aware keys, generation IDs, cancellation, removal.

**Layer 3 — State isolation**

Reset Redux state, forms, selections, and persisted data.

**Layer 4 — Backend authorization**

Validate session, tenant membership, roles, and permissions.

**Layer 5 — Database isolation**

Tenant-scoped queries and PostgreSQL Row-Level Security.

## **14. Interview-ready answer**

If an interviewer asks this question, I would answer:

"I would implement tenant switching as a centralized state transition rather than directly updating the tenant ID.

First, I would immediately block tenant-sensitive rendering and increment a tenant generation ID. Then I would cancel ongoing requests, remove the previous tenant's React Query cache, reset tenant-specific Redux and component state, and validate the new tenant membership through the backend.

After successful validation, I would activate the new tenant context and fetch fresh data using tenant-aware query keys.

To handle race conditions, I would use AbortController and generation checks to reject stale API responses and mutation callbacks. I would also use a React rendering boundary keyed by tenant and generation to prevent old component state from leaking into the new tenant.

Finally, I would enforce tenant membership and resource-level authorization on every backend request and use database-level tenant isolation as an additional security layer.

The key principle is that cancellation is not enough. We need cache isolation, stale-response rejection, UI isolation, and backend authorization working together."

Senior architect takeaway

**Never trust request cancellation alone. Never trust the frontend tenant ID. Never render data unless it belongs to the currently validated tenant context.**

One important qualification: no React implementation alone can provide an absolute security guarantee. The guarantee comes from combining frontend isolation with server-side session consistency, authorization, and database enforcement.

As a senior React architect, design BroadcastChannel tenant synchronization and WebSocket/SSE rebinding without stale event leaks.

To keep multi-tab tenant switching and live streams (`WebSocket` / `SSE`) free of stale events, treat **every external event**—whether from `BroadcastChannel`, a socket, or an `EventSource`—as **untrusted until it passes a `(tenantId, epoch)` provenance gate**. Never mutate React Query/RTK Query caches or UI state from a listener that closes over a stale `tenantId`.

---

## Architecture & Provenance Contract

Every realtime message and cross-tab signal should carry an explicit envelope:

```ts
export type TenantSyncMessage =
  | {
      type: 'TENANT_SWITCH_STARTED';
      tabId: string;
      tenantId: string;
      epoch: number;
    }
  | {
      type: 'TENANT_SWITCH_COMMITTED';
      tabId: string;
      tenantId: string;
      epoch: number;
    }
  | {
      type: 'CACHE_INVALIDATE';
      tabId: string;
      tenantId: string;
      epoch: number;
      entity: 'invoices' | 'permissions';
    }
  | {
      type: 'SESSION_REVOKED';
      tabId: string;
    };

```

### Hard Invariants

1. **Single source of truth for active context**: Store `{ activeTenantId, epoch, status }` in a coordinator/store and read it inside handlers via a `getSnapshot()` ref—never via stale React hook closures.
2. **Hard drop on mismatch**: Ignore any `BroadcastChannel`, WebSocket, or SSE event where `event.tenantId !== activeTenantId` or `event.epoch < activeEpoch`.
3. **Transport-level binding**: Open WebSockets/SSE with explicit `tenantId` + `epoch` (or bind the BFF session first), and assign each connection a `connectionId` so late `close`/`error` callbacks from an old socket cannot tear down the new one.

---

## BroadcastChannel: Cross-Tab Policy & Guardrails

Decide upfront whether tabs are **pinned** (each tab can stay on its own tenant until manually switched) or **workspace-synced** (switching in Tab A moves Tab B). In multi-tenant SaaS, **defaulting to pinned tabs with a non-intrusive "Active tenant changed in another tab" banner** prevents accidental mid-form data loss—while still honoring `SESSION_REVOKED` across all tabs.

| Scenario                         | Recommended Behavior                                                                                                                                                       | Leak It Prevents                               |
| -------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **Another tab switches tenant**  | Broadcast `TENANT_SWITCH_COMMITTED`; if synced, run `TenantSwitchCoordinator`; if pinned, invalidate only *that* tab's background badges if needed, never swap active view | Silent mid-edit form clobbering                |
| **Another tab mutates a record** | Broadcast `CACHE_INVALIDATE` scoped to `(tenantId, epoch)`; trigger targeted refetch only if `tenantId === activeTenantId`                                                 | Cross-tenant cache pollution                   |
| **Logout / RBAC revocation**     | Broadcast `SESSION_REVOKED`; abort sockets, clear tenant caches, redirect to auth                                                                                          | Lingering authenticated PII in background tabs |
| **Channel lifecycle**            | Create one `BroadcastChannel` per origin/namespace; close on unmount; guard `onmessage` with `typeof window`                                                               | Duplicate listeners & leaked ports             |

```ts
export function createTenantSyncBus(channelName = 'app.tenant.sync') {
  const tabId = crypto.randomUUID();
  const channel =
    typeof BroadcastChannel !== 'undefined' ? new BroadcastChannel(channelName) : null;

  function publish(msg: Omit<TenantSyncMessage, 'tabId'>) {
    channel?.postMessage({ ...msg, tabId } satisfies TenantSyncMessage);
  }

  function subscribe(
    onMessage: (msg: TenantSyncMessage, isSelf: boolean) => void
  ): () => void {
    if (!channel) return () => {};
    const handler = (event: MessageEvent<TenantSyncMessage>) => {
      const data = event.data;
      if (!data?.type) return;
      onMessage(data, data.tabId === tabId);
    };
    channel.addEventListener('message', handler);
    return () => channel.removeEventListener('message', handler);
  }

  function close() {
    channel?.close();
  }

  return { tabId, publish, subscribe, close };
}

```

---

## WebSocket & SSE Rebinding Without Stale Leaks

Both WebSockets and `EventSource` (SSE) fail in subtle ways during rapid `A → B → C` switches:

- **Zombie reconnect timers**: A backoff `setTimeout` from Tenant A fires after switching to Tenant B and opens a Tenant A socket.
- **Out-of-order teardown**: Closing Socket A asynchronously triggers `onclose` *after* Socket B is already open, clearing `socketRef.current` or flipping UI status to `disconnected`.
- **Silent query writes**: A buffered frame arrives right as `queryClient.removeQueries(['tenant', prevTenantId])` runs.

```ts
export interface StreamBinding {
  tenantId: string;
  epoch: number;
  connectionId: number;
}

export class TenantStreamManager {
  private current: StreamBinding | null = null;
  private socket: WebSocket | null = null;
  private sse: EventSource | null = null;
  private reconnectTimer: number | null = null;
  private seq = 0;

  constructor(
    private readonly queryClient: QueryClient,
    private readonly getActive: () => { tenantId: string | null; epoch: number; status: string }
  ) {}

  rebind(nextTenantId: string | null, nextEpoch: number) {
    // 1. Invalidate any pending reconnect timer from the prior tenant
    if (this.reconnectTimer !== null) {
      window.clearTimeout(this.reconnectTimer);
      this.reconnectTimer = null;
    }

    // 2. Detach & close prior transports without letting late events mutate state
    this.teardownTransports();

    if (!nextTenantId) {
      this.current = null;
      return;
    }

    const binding: StreamBinding = {
      tenantId: nextTenantId,
      epoch: nextEpoch,
      connectionId: ++this.seq,
    };
    this.current = binding;

    this.connectWebSocket(binding);
    this.connectSse(binding);
  }

  private isCurrent(binding: StreamBinding): boolean {
    const active = this.getActive();
    return (
      this.current?.connectionId === binding.connectionId &&
      active.status === 'ready' &&
      active.tenantId === binding.tenantId &&
      active.epoch === binding.epoch
    );
  }

  private connectWebSocket(binding: StreamBinding) {
    const url = `/ws?tenantId=${encodeURIComponent(binding.tenantId)}&epoch=${binding.epoch}`;
    const ws = new WebSocket(url);
    this.socket = ws;

    ws.onmessage = (event) => {
      if (!this.isCurrent(binding)) return;
      const payload = JSON.parse(event.data) as {
        tenantId: string;
        epoch?: number;
        queryKey: unknown[];
        data: unknown;
      };
      if (payload.tenantId !== binding.tenantId) return;
      if (payload.epoch !== undefined && payload.epoch < binding.epoch) return;

      this.queryClient.setQueryData(['tenant', binding.tenantId, ...payload.queryKey], payload.data);
    };

    ws.onclose = () => {
      if (this.current?.connectionId !== binding.connectionId) return;
      this.scheduleReconnect(binding);
    };
  }

  private connectSse(binding: StreamBinding) {
    const url = `/api/events?tenantId=${encodeURIComponent(binding.tenantId)}&epoch=${binding.epoch}`;
    const es = new EventSource(url, { withCredentials: true });
    this.sse = es;

    es.addEventListener('invoice.updated', (ev) => {
      if (!this.isCurrent(binding)) return;
      const msg = JSON.parse((ev as MessageEvent).data) as { tenantId: string };
      if (msg.tenantId !== binding.tenantId) return;

      this.queryClient.invalidateQueries({
        queryKey: ['tenant', binding.tenantId, 'invoices'],
      });
    });

    es.onerror = () => {
      // Browser EventSource auto-retries; close explicitly if tenant is no longer active
      if (!this.isCurrent(binding)) {
        es.close();
      }
    };
  }

  private scheduleReconnect(binding: StreamBinding) {
    this.reconnectTimer = window.setTimeout(() => {
      if (!this.isCurrent(binding)) return;
      this.connectWebSocket(binding);
    }, 1500);
  }

  private teardownTransports() {
    if (this.socket) {
      this.socket.onopen = null;
      this.socket.onmessage = null;
      this.socket.onerror = null;
      this.socket.onclose = null;
      this.socket.close(1000, 'tenant-switch');
      this.socket = null;
    }
    if (this.sse) {
      this.sse.close();
      this.sse = null;
    }
  }

  dispose() {
    if (this.reconnectTimer !== null) window.clearTimeout(this.reconnectTimer);
    this.teardownTransports();
    this.current = null;
  }
}

```

---

## Wiring Into `TenantSwitchCoordinator` & Server Side

- **Server-side authorization on streams**: Re-verify session membership and ABAC scope on WebSocket upgrade / SSE handshake—never trust the `tenantId` query param alone.
- **Gap recovery (missed events)**: After `switchTenant` commits and `rebind()` opens the stream, accept a `hello` / `cursor` frame or run one scoped `invalidateQueries` for `['tenant', nextTenantId]` so events dropped during the switch window don't leave stale rows.
- **Coordinator hook**: Call `streamManager.rebind(null, nextEpoch)` at the start of `switchTo()` (right after `cancelQueries()`), and `streamManager.rebind(nextTenantId, myEpoch)` only after `status` becomes `'ready'`.

