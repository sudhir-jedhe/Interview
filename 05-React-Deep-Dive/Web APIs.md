# **Web APIs Cheat Sheet — Senior React Developer Guide**

Browser Web APIs are built-in capabilities provided by the browser. They let React applications communicate with servers, store data, observe DOM changes, perform background work, interact with devices and improve performance.

For senior React interviews, knowing the API syntax is not enough. You should understand:

1. When to use each API.
2. How to integrate it with React hooks.
3. How to handle cleanup and cancellation.
4. How to deal with browser compatibility.
5. How to avoid memory leaks and race conditions.
6. How to combine multiple APIs in production applications.

# **Part 1 — Network APIs**

## **1. Fetch API**

**Purpose:** Communicate with backend APIs using HTTP.

Typical operations:

- GET — retrieve data.
- POST — create data.
- PUT — replace data.
- PATCH — partially update data.
- DELETE — remove data.

### **Basic example**

```javascript
const response = await fetch("/api/users");

if (!response.ok) {
  throw new Error(`HTTP ${response.status}`);
}

const users = await response.json();
```

### **Important interview question: Does Fetch reject on HTTP 404 or 500?**

No. Fetch normally resolves with a Response object for HTTP error statuses. You must check `response.ok` or `response.status`.

### **Production React hook**

```typescript
function useUsers() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      try {
        setLoading(true);

        const response = await fetch("/api/users", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Unable to fetch users");
        }

        setUsers(await response.json());
      } catch (err) {
        if (err instanceof Error && err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => controller.abort();
  }, []);

  return { users, loading, error };
}
```

**Senior considerations:**

- Handle HTTP errors separately from network errors.
- Handle empty and malformed responses.
- Cancel obsolete requests.
- Prevent stale responses.
- Use idempotency for retryable mutations.
- Consider TanStack Query for server-state caching and synchronization.

## **2. AbortController**

**Purpose:** Cancel operations that support an AbortSignal.

Common uses:

- Cancel an API request when a component unmounts.
- Cancel an autocomplete request when the search term changes.
- Stop unnecessary downloads.
- Cancel a request when a user changes filters.

### **Example**

```javascript
const controller = new AbortController();

fetch("/api/users", {
  signal: controller.signal,
});

controller.abort();
```

### **React autocomplete example**

```typescript
function SearchUsers() {
  const [query, setQuery] = useState("");
  const [users, setUsers] = useState([]);

  useEffect(() => {
    if (!query) {
      setUsers([]);
      return;
    }

    const controller = new AbortController();

    async function search() {
      try {
        const response = await fetch(
          `/api/users?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Search failed");
        }

        setUsers(await response.json());
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== "AbortError"
        ) {
          console.error(error);
        }
      }
    }

    search();

    return () => controller.abort();
  }, [query]);

  return (
    <input
      value={query}
      onChange={e => setQuery(e.target.value)}
    />
  );
}
```

**Important:** Aborting a browser request does not guarantee that the server stops processing it. This matters especially for POST requests and payment operations.

## **3. Streams API**

**Purpose:** Process data incrementally instead of waiting for an entire response.

Useful for:

- Large file downloads.
- Streaming AI responses.
- Large data transfers.
- Processing data progressively.

### **Example**

```javascript
const response = await fetch("/api/stream");

if (!response.ok || !response.body) {
  throw new Error("Streaming unavailable");
}

const reader = response.body.getReader();
const decoder = new TextDecoder();

while (true) {
  const { value, done } = await reader.read();

  if (done) break;

  const chunk = decoder.decode(value, {
    stream: true,
  });

  console.log(chunk);
}

console.log(decoder.decode());
```

### **Important concepts**

| Concept        | Purpose                                        |
| -------------- | ---------------------------------------------- |
| ReadableStream | Source of data                                 |
| Reader         | Reads stream chunks                            |
| TextDecoder    | Converts bytes into text                       |
| Backpressure   | Prevents producers from overwhelming consumers |
| `cancel()`     | Stops reading when supported                   |

**Senior scenario:** You are streaming a large AI response. How do you prevent the UI from rerendering for every tiny chunk?

Buffer chunks and update React state at controlled intervals. Also support cancellation and handle partial messages.

## **4. WebSocket**

**Purpose:** Two-way communication between browser and server.

[Understanding WebSocket Connection (Simple Explanation) - DEV Community](https://images.openai.com/static-rsc-4/AEUs4Kv9X1352-LnOkfnIOZ8sv2wL_KffWwqaini95Wxys7RrQRjp0oWDACFJS12AXpXrrYxXxs-iQgG58d5GvB6x6Xf5lcXLx23h_jLAikZDfDueS1_KmQt8tDKloicGzmt2WcZc_0EKhgpn8H8EFMIMYm8y0dIIKYjEQmmQWI?purpose=inline)

[dev.to](https://dev.to/rajat10/understanding-websocket-connection-simple-explanation-5b15?utm_source=chatgpt.com)

Useful for:

- Chat.
- Collaborative editing.
- Live dashboards.
- Multiplayer applications.
- Real-time notifications requiring client-server communication.

```javascript
const socket = new WebSocket("wss://api.example.com");

socket.onopen = () => {
  console.log("Connected");
};

socket.onmessage = (event) => {
  console.log(JSON.parse(event.data));
};

socket.onerror = (error) => {
  console.error(error);
};

socket.onclose = () => {
  console.log("Disconnected");
};
```

### **Production considerations**

- Reconnect with exponential backoff and jitter.
- Authenticate and authorize connections.
- Validate incoming messages.
- Handle duplicate and out-of-order events.
- Implement heartbeat or connection health checks.
- Clean up on unmount.
- Handle high-frequency messages with batching.

WebSocket is not automatically reliable message delivery. Applications often need sequence numbers, acknowledgements, persistence or resynchronization.

## **5. Server-Sent Events (SSE)**

**Purpose:** Receive server-to-browser updates over an HTTP connection.

Unlike WebSocket, SSE is one-way: server to client.

```javascript
const source = new EventSource("/api/events");

source.onmessage = (event) => {
  console.log(event.data);
};

source.onerror = () => {
  console.log("Connection interrupted");
};

// Cleanup
source.close();
```

### **WebSocket vs SSE**

| Feature             | WebSocket           | SSE                           |
| ------------------- | ------------------- | ----------------------------- |
| Direction           | Two-way             | Server to browser             |
| Protocol            | WebSocket           | HTTP                          |
| Automatic reconnect | No built-in default | Yes                           |
| Binary messages     | Supported           | No native binary event format |
| Typical use         | Chat, collaboration | Notifications, live feeds     |

**Senior interview question:** You need live order-status updates, but the browser does not need to send messages through the connection. Which API?

SSE is often a simpler choice.

## **6. Beacon API**

**Purpose:** Send small amounts of data without delaying page navigation or unload.

Common use: analytics and diagnostic events.

```javascript
const payload = JSON.stringify({
  event: "page_exit",
  timestamp: Date.now(),
});

navigator.sendBeacon(
  "/api/analytics",
  new Blob([payload], {
    type: "application/json",
  }),
);
```

Important:

- It is designed for small, fire-and-forget payloads.
- It does not provide a response body.
- A successful return means the browser accepted the data for queuing, not that the server processed it.
- Do not use it as a payment or critical data-saving mechanism.

# **Part 2 — Storage APIs**

## **7. localStorage**

**Purpose:** Persist small string values across browser sessions.

```javascript
localStorage.setItem("theme", "dark");

const theme = localStorage.getItem("theme");

localStorage.removeItem("theme");
```

For objects:

```javascript
localStorage.setItem("preferences", JSON.stringify({ theme: "dark" }));

const preferences = JSON.parse(localStorage.getItem("preferences") ?? "{}");
```

Important:

- Synchronous API.
- String values only.
- Shared across same-origin tabs.
- Accessible to JavaScript.
- Subject to browser storage quotas and privacy policies.

Avoid storing sensitive authentication credentials here when a safer session architecture is available.

## **8. sessionStorage**

**Purpose:** Store data for a particular browsing tab session.

```javascript
sessionStorage.setItem("activeTab", "transactions");

const activeTab = sessionStorage.getItem("activeTab");
```

Differences:

| localStorage                     | sessionStorage                |
| -------------------------------- | ----------------------------- |
| Persists across browser restarts | Usually ends with tab session |
| Shared by same-origin tabs       | Separate per tab              |
| Persistent preferences           | Temporary tab state           |

Both are synchronous and accessible to JavaScript.

## **9. IndexedDB**

**Purpose:** Store large amounts of structured data asynchronously.

Useful for:

- Offline applications.
- Large datasets.
- Drafts.
- Cached records.
- Queued offline operations.

[The Ultimate Guide to Browser Storage: LocalStorage, IndexedDB, Cookies, and More - DEV Community](https://images.openai.com/static-rsc-4/nbPz-T2NGoXelkSwIS-iMV8pEVKJqdSovddaEkb0cBdFEn8FZdP1I-BjzWMn49jqkH3br2X_YO-TWzROmRZxYMmov2zDVu5OZJZwa0ha_qO5zd8PC-KTViPaJiHvF5acSSCo06R3DdlJ6EiBnSvMj_LixV2r8vKTYASPpbst_d8?purpose=inline)

[dev.to](https://dev.to/dthiwanka/the-ultimate-guide-to-browser-storage-localstorage-indexeddb-cookies-and-more-4g6l?utm_source=chatgpt.com)

IndexedDB has an asynchronous API, but its direct interface is event-based. A promise-based wrapper such as `idb` makes it easier to work with.

Example using the `idb` library:

```javascript
import { openDB } from "idb";

const db = await openDB("AppDB", 1, {
  upgrade(db) {
    db.createObjectStore("users", {
      keyPath: "id",
    });
  },
});

await db.put("users", {
  id: 1,
  name: "Alex",
});

const user = await db.get("users", 1);
```

**Senior consideration:** IndexedDB supports transactions and schema versioning. Think about migration failures, quota errors, concurrent tabs and data cleanup.

## **10. Cache API**

**Purpose:** Store HTTP Request and Response objects.

Commonly used by Service Workers.

```javascript
const cache = await caches.open("app-v1");

const response = await fetch("/api/products");

if (response.ok) {
  await cache.put("/api/products", response.clone());
}
```

Important:

- Cache API is different from HTTP browser caching.
- Cache Storage does not automatically expire old entries.
- You must manage cache versions and cleanup.
- Avoid caching private or user-specific responses without a deliberate security strategy.

# **Part 3 — UI and Interaction APIs**

## **11. Clipboard API**

```javascript
await navigator.clipboard.writeText("Copied text");
```

Read:

```javascript
const text = await navigator.clipboard.readText();
```

Common use: Copying IDs, URLs, codes and user-generated content.

Considerations:

- Secure context generally required.
- Browser permission and user-activation rules apply.
- Handle rejected promises.
- Provide a fallback or useful message.

## **12. Notifications API**

Display system notifications outside the application tab.

```javascript
const permission = await Notification.requestPermission();

if (permission === "granted") {
  new Notification("New message", {
    body: "You have received an update.",
  });
}
```

Do not request permission automatically when the page loads. Explain the value and ask in response to an appropriate user action.

For persistent notifications and background notifications, consider Service Worker notifications and Push API.

## **13. Fullscreen API**

```javascript
await document.documentElement.requestFullscreen();
```

Exit:

```javascript
await document.exitFullscreen();
```

Check:

```javascript
const isFullscreen = document.fullscreenElement !== null;
```

Common use:

- Video players.
- Presentations.
- Games.
- Interactive visualizations.

The API is permission/user-activation constrained. Handle rejection and provide an obvious exit mechanism.

## **14. Pointer Lock API**

Captures mouse movement without being constrained by screen boundaries.

```javascript
await canvas.requestPointerLock();
```

Listen:

```javascript
document.addEventListener("pointerlockchange", () => {
  console.log(document.pointerLockElement);
});
```

Useful for 3D applications and specialized editors.

Remember to handle `pointerlockerror` and let the user exit pointer lock using the browser's supported escape behavior.

# **Part 4 — Observer APIs**

Observer APIs let your application react to changes without continuously polling the browser.

They are particularly useful for performance-sensitive React applications.

## **15. IntersectionObserver**

**Purpose:** Detect when an element enters or leaves a viewport or scrollable container.

[Medium](https://images.openai.com/static-rsc-4/RkP_taGZczEJzmugxbBvHZIjtnrlFptsQtkOIX1LhVC-XIVaaBEkwDGO1TBpMwXL7s-AcI7EfHZdUI4KgOHPOIhwbC3dQOdKaQyekkKlRqnh22o5hF_D0mCEgJe_6vOG_4wmSNvznAHQ1gFpJ9y6xh-nrdyyh0hkclyaUoBWbC4?purpose=inline)

[medium.com](https://medium.com/%40mahantapranita/the-intersection-observer-api-does-more-than-you-think-72a5f71ad3e4?utm_source=chatgpt.com)

Common use cases:

- Infinite scrolling.
- Lazy loading images.
- Triggering animations.
- Tracking element visibility.

### **Basic example**

```javascript
const observer = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      console.log("Element visible");
    }
  });
});

observer.observe(document.querySelector("#target"));
```

### **React custom hook**

```typescript
function useInView<T extends HTMLElement>() {
  const [inView, setInView] = useState(false);
  const ref = useRef<T | null>(null);

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        setInView(entry.isIntersecting);
      },
      {
        threshold: 0.2,
      },
    );

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { ref, inView };
}
```

Usage:

```typescript
function LazySection() {
  const { ref, inView } =
    useInView<HTMLDivElement>();

  return (
    <div ref={ref}>
      {inView ? <HeavyComponent /> : <p>Loading...</p>}
    </div>
  );
}
```

**Senior interview question:** Why is IntersectionObserver generally preferable to a scroll event handler?

It lets the browser manage intersection detection efficiently instead of requiring application code to repeatedly calculate element positions during scrolling.

## **16. MutationObserver**

**Purpose:** Observe changes to the DOM.

Common use cases:

- Integrating third-party widgets.
- Detecting dynamically inserted elements.
- Monitoring DOM attributes.
- Working with externally managed DOM.

```javascript
const observer = new MutationObserver((mutations) => {
  mutations.forEach((mutation) => {
    console.log(mutation.type);
  });
});

observer.observe(document.body, {
  childList: true,
  subtree: true,
  attributes: true,
});

// Cleanup
observer.disconnect();
```

### **React consideration**

React already manages its own DOM updates.

Do not use MutationObserver to replace normal React state management.

Use it when you genuinely need to observe DOM changes made outside React, such as by a third-party library.

## **17. ResizeObserver**

**Purpose:** Detect when an individual element changes size.

[ResizeObserver vs Window Resize: When to Use Each](https://images.openai.com/static-rsc-4/mjETIBpH_HxtTg7QXYOgRjZJ1cJvdZ57_-amLo9i6afF3hT8NCbkSwP6Ry8ptlQI5wquURmJSesgu0BbHrEhAzxkoXquPR0nqjhKn95zthWbYW9kVIG5Rhg5yA6jVAI5aJVbY6-TktNnU5EwreHy7ap33HgLV5umNx3YJ79NX7g?purpose=inline)

[blog.openreplay.com](https://blog.openreplay.com/resizeobserver-vs-window-resize-when-to-use/?utm_source=chatgpt.com)

Unlike the window resize event, ResizeObserver can detect changes to individual elements.

```javascript
const observer = new ResizeObserver((entries) => {
  for (const entry of entries) {
    console.log(entry.contentRect.width, entry.contentRect.height);
  }
});

observer.observe(document.querySelector("#chart"));

observer.disconnect();
```

### **React example**

```typescript
function useElementSize<T extends HTMLElement>() {
  const ref = useRef<T | null>(null);

  const [size, setSize] = useState({
    width: 0,
    height: 0,
  });

  useEffect(() => {
    const element = ref.current;

    if (!element) return;

    const observer = new ResizeObserver((entries) => {
      const rect = entries[0].contentRect;

      setSize({
        width: rect.width,
        height: rect.height,
      });
    });

    observer.observe(element);

    return () => observer.disconnect();
  }, []);

  return { ref, size };
}
```

Useful for:

- Responsive charts.
- Dashboard widgets.
- Dynamic sidebars.
- Resizable panels.

**Senior consideration:** Avoid changing an observed element's dimensions in a way that creates an endless resize feedback loop. ResizeObserver can report a resize loop error in such situations.

## **18. Performance API**

**Purpose:** Measure execution time and understand browser performance.

### **Basic measurement**

```javascript
const start = performance.now();

performCalculation();

const duration = performance.now() - start;

console.log(`Execution: ${duration}ms`);
```

### **Marks and measures**

```javascript
performance.mark("calculation-start");

performCalculation();

performance.mark("calculation-end");

performance.measure(
  "calculation-duration",
  "calculation-start",
  "calculation-end",
);

const measures = performance.getEntriesByName("calculation-duration");

console.log(measures[0].duration);
```

### **Important APIs**

| API                              | Purpose                           |
| -------------------------------- | --------------------------------- |
| `performance.now()`              | High-resolution time              |
| `performance.mark()`             | Record a timestamp                |
| `performance.measure()`          | Measure between marks             |
| `PerformanceObserver`            | Observe performance entries       |
| `performance.getEntriesByType()` | Retrieve performance measurements |

### **Observe long tasks**

```javascript
const observer = new PerformanceObserver((list) => {
  for (const entry of list.getEntries()) {
    console.log("Long task:", entry.duration);
  }
});

observer.observe({
  type: "longtask",
  buffered: true,
});
```

A long task is generally a task occupying the main thread for more than 50 milliseconds.

### **Senior interview consideration**

Suppose a React dashboard renders only five times but still feels slow.

Investigate:

- Long JavaScript tasks.
- Expensive calculations.
- Layout and paint.
- Large DOM trees.
- Network waterfalls.
- Third-party scripts.
- Large bundles.
- Image decoding.

React Profiler measures React rendering behavior. Browser Performance tools reveal broader browser execution costs. Use both.

## **19. Geolocation API**

**Purpose:** Request the user's geographical location with permission.

```javascript
navigator.geolocation.getCurrentPosition(
  (position) => {
    const { latitude, longitude } = position.coords;

    console.log(latitude, longitude);
  },
  (error) => {
    console.error(error.message);
  },
  {
    enableHighAccuracy: false,
    timeout: 10000,
    maximumAge: 60000,
  },
);
```

For continuous location updates:

```javascript
const watchId = navigator.geolocation.watchPosition((position) => {
  console.log(position.coords);
});

// Stop watching
navigator.geolocation.clearWatch(watchId);
```

**Production considerations:**

- Request location only when needed.
- Explain why the application needs it.
- Handle permission denial.
- Provide a manual location alternative.
- Avoid retaining precise location longer than necessary.
- Geolocation generally requires a secure context.

## **20. History API**

**Purpose:** Manage browser history without performing a full page reload.

```javascript
history.pushState({ page: 1 }, "", "/dashboard");
```

Replace the current history entry:

```javascript
history.replaceState({ page: 2 }, "", "/dashboard/reports");
```

Listen for back/forward navigation:

```javascript
window.addEventListener("popstate", (event) => {
  console.log(event.state);
});
```

### **Important React Router connection**

React Router uses browser navigation capabilities to manage client-side routing.

In normal React applications, use:

```typescript
navigate("/dashboard");
```

rather than manually calling `history.pushState()` throughout your components.

Manual History API manipulation can desynchronize your router's internal navigation state.

# **Part 5 — Background and Asynchronous APIs**

## **21. Service Worker**

**Purpose:** Run a script separately from the page and intercept eligible network requests.

[How To Make A Progressive Web App (PWA)](https://images.openai.com/static-rsc-4/zCCE_tF5qU8R-ey1NTkI3_FSJVdbQaRSADm9dSQitKoBV4xKQxZz7GXnJP4tfiZlBxwxLa0uDGo8Nnh9PKqxfrlA856msadKFBBSdvXh30XwZHHt0bUPvYtV5Z-l2x8ZYcsvF50i9pP_dHnm9wo5ED8esxm-_KpeZ4vL0ylyKCk?purpose=inline)

[3sidedcube.com](https://3sidedcube.com/blog/how-to-develop-a-progressive-web-app-pwa?utm_source=chatgpt.com)

Common use cases:

- Offline support.
- Caching.
- Push notifications.
- Background synchronization where supported.
- Progressive Web Applications.

### **Basic example**

```javascript
// Register from application code

if ("serviceWorker" in navigator) {
  await navigator.serviceWorker.register("/sw.js");
}
```

Service Worker:

```javascript
self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open("app-v1").then((cache) => cache.addAll(["/", "/index.html"])),
  );
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((keys) =>
        Promise.all(
          keys
            .filter((key) => key !== "app-v1")
            .map((key) => caches.delete(key)),
        ),
      ),
  );
});
```

### **Important concepts**

- Service Workers have their own lifecycle.
- They do not have direct access to the DOM.
- They can be stopped and restarted by the browser.
- They require HTTPS in normal deployments, with localhost development exceptions.
- Cache versioning and update strategies are essential.

**Senior interview question:** Why should you not store important application state only inside a Service Worker variable?

Because the browser can terminate the worker at any time. Persist important data in durable storage such as IndexedDB.

## **22. Web Worker**

**Purpose:** Run JavaScript computations in a background thread, keeping expensive work away from the main UI thread.

[GitHub - vasanthk/browser-rendering-optimization: Browser rendering optimization for 60fps smoothness!](https://images.openai.com/static-rsc-4/Y-kfxuHRJ1uHTCCwKGvobMplu6K7XrtpQRAkiPJsfRUMQ3vBl_0EL7eSRq_hBOwvYoQTmPfgjueeP87TmDgcOcR4X-jbCumqmzXZa5uKf-H7ju-naPKQCDdbhYVrwxnMXfKP_qEhRwWJf7tvCr5XYeAez2LPHCMVlCs9FonFuLQ?purpose=inline)

[github.com](https://github.com/vasanthk/browser-rendering-optimization?utm_source=chatgpt.com)

Useful for:

- Large sorting operations.
- Image processing.
- Data parsing.
- Complex calculations.
- CPU-intensive transformations.

### **Main thread**

```javascript
const worker = new Worker(new URL("./worker.js", import.meta.url), {
  type: "module",
});

worker.postMessage({
  numbers: [10, 20, 30],
});

worker.onmessage = (event) => {
  console.log(event.data);
};
```

### **Worker file**

```javascript
self.onmessage = (event) => {
  const { numbers } = event.data;

  const result = numbers.reduce((total, value) => total + value, 0);

  self.postMessage(result);
};
```

Cleanup:

```javascript
worker.terminate();
```

### **Important limitations**

Web Workers cannot directly:

- Access the DOM.
- Update React state.
- Use the `window` object.

They communicate using messages and can use transferable objects to reduce copying costs.

**Senior interview scenario:** A financial dashboard must process 50,000 transactions without freezing the interface.

Move expensive filtering, sorting or aggregation into a Web Worker when profiling shows that main-thread computation is the bottleneck.

## **23. SharedWorker**

**Purpose:** Share one worker instance between multiple browsing contexts of the same origin, subject to browser support and connection rules.

Example:

```javascript
const worker = new SharedWorker("/shared-worker.js");

worker.port.start();

worker.port.postMessage("Hello");

worker.port.onmessage = (event) => {
  console.log(event.data);
};
```

Worker:

```javascript
const connections = [];

onconnect = (event) => {
  const port = event.ports[0];

  connections.push(port);

  port.onmessage = (message) => {
    connections.forEach((connection) => {
      connection.postMessage(message.data);
    });
  };

  port.start();
};
```

Useful for:

- Shared coordination between tabs.
- Centralized communication.
- Shared long-running work.

SharedWorker has more limited browser support than ordinary Web Workers. Check compatibility before making it a core application dependency.

## **24. BroadcastChannel**

**Purpose:** Communicate between tabs and same-origin browsing contexts.

[🚀 Unlocking Broadcast Communication in the Frontend: Tabs Talking to Each Other?!](https://images.openai.com/static-rsc-4/Q3Xb8cpgvM7yDSEiHzvRIaFgGWZ24Us3qu8FxPMD5OYDEOE3SQls_eQAaMbqfgfoiYXhWrQZlXYjgVikXo8Nu9BEjiyuGusWpsE6BTnaU6foF0BBKgfTZ1Dlbi9Z7b3tAwsVgaQWg6iuyavWcxl200kCJcYpnKbIU7EXhx7tlA8?purpose=inline)

[linkedin.com](https://www.linkedin.com/pulse/unlocking-broadcast-communication-frontend-tabs-talking-nalla-u9uzc?utm_source=chatgpt.com)

Example:

```javascript
const channel = new BroadcastChannel("app-channel");

channel.postMessage({
  type: "LOGOUT",
});

channel.onmessage = (event) => {
  console.log(event.data);
};

// Cleanup
channel.close();
```

### **Real-world example: Synchronize logout**

Tab A:

```javascript
const channel = new BroadcastChannel("auth");

function logout() {
  channel.postMessage({
    type: "LOGOUT",
  });
}
```

Tab B:

```javascript
const channel = new BroadcastChannel("auth");

channel.onmessage = (event) => {
  if (event.data.type === "LOGOUT") {
    clearApplicationSession();
  }
};
```

Important: BroadcastChannel is a notification mechanism, not an authentication mechanism. The backend must still invalidate or expire the actual session.

# **Part 6 — Other Useful APIs**

## **25. File API and File System Access API**

These are related but different browser capabilities.

**File API:** Read files selected by a user.

```typescript
function FileUpload() {
  const handleChange = async (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    const file = event.target.files?.[0];

    if (!file) return;

    console.log(file.name);
    console.log(file.size);
    console.log(file.type);

    const text = await file.text();

    console.log(text);
  };

  return (
    <input type="file" onChange={handleChange} />
  );
}
```

Read a file as an ArrayBuffer:

```javascript
const buffer = await file.arrayBuffer();
```

**File System Access API:** Allows supported browsers to let users explicitly select files or directories and interact with them.

```javascript
if ("showOpenFilePicker" in window) {
  const [handle] = await window.showOpenFilePicker();

  const file = await handle.getFile();

  console.log(await file.text());
}
```

Important:

- File System Access support varies by browser.
- User permission is required.
- Always provide a conventional file-input fallback.
- Do not assume file access is available just because the application runs on HTTPS.

## **26. Payment Request API**

**Purpose:** Request payment information through a browser-supported payment interface.

Conceptual example:

```javascript
const request = new PaymentRequest(paymentMethods, paymentDetails);

const response = await request.show();
```

Important distinction:

Payment Request API does not itself process or guarantee a payment.

A secure payment workflow still needs:

- A payment provider or supported payment handler.
- Backend verification.
- Payment intent or order management.
- Idempotency.
- Server-side confirmation.
- Handling of pending and unknown outcomes.

For modern checkout implementations, use a supported payment provider integration and check browser compatibility rather than depending exclusively on Payment Request.

## **27. Screen Wake Lock API**

**Purpose:** Prevent the screen from automatically sleeping while an application is actively being used.

```javascript
let wakeLock = null;

async function enableWakeLock() {
  if ("wakeLock" in navigator) {
    wakeLock = await navigator.wakeLock.request("screen");
  }
}

async function disableWakeLock() {
  await wakeLock?.release();
  wakeLock = null;
}
```

Useful for:

- Presentations.
- Reading applications.
- Interactive displays.
- Navigation interfaces.

Wake locks may be released automatically when the document becomes inactive. Reacquire them when appropriate, and respect user and battery considerations.

## **28. Web Share API**

**Purpose:** Use the operating system's native sharing interface.

```javascript
async function shareContent() {
  if (!navigator.share) {
    console.log("Sharing not supported");
    return;
  }

  try {
    await navigator.share({
      title: "React Learning",
      text: "Useful React resources",
      url: location.href,
    });
  } catch (error) {
    if (error instanceof Error && error.name !== "AbortError") {
      console.error(error);
    }
  }
}
```

Common use cases:

- Share an article.
- Share a product.
- Share a report link.

Call it in response to a user action. Provide a copy-link fallback.

# **Part 7 — Which API Should You Use?**

This is an important interview revision table.

| Requirement                      | Recommended API        |
| -------------------------------- | ---------------------- |
| HTTP requests                    | Fetch                  |
| Cancel requests                  | AbortController        |
| Stream large responses           | Streams API            |
| Two-way real-time updates        | WebSocket              |
| Server-only live updates         | SSE                    |
| Send analytics during navigation | Beacon                 |
| Store simple preferences         | localStorage           |
| Store temporary tab state        | sessionStorage         |
| Store structured offline data    | IndexedDB              |
| Cache HTTP responses             | Cache API              |
| Detect visible elements          | IntersectionObserver   |
| Detect DOM mutations             | MutationObserver       |
| Detect element resizing          | ResizeObserver         |
| Measure execution time           | Performance API        |
| Obtain location                  | Geolocation            |
| Manage browser navigation        | History API            |
| Offline application support      | Service Worker         |
| Heavy computation                | Web Worker             |
| Share work across tabs           | SharedWorker           |
| Send cross-tab messages          | BroadcastChannel       |
| Read selected files              | File API               |
| Access selected local files      | File System Access API |
| Keep display awake               | Screen Wake Lock       |
| Native sharing                   | Web Share              |

# **Part 8 — Senior React Developer: Combining APIs**

Knowing individual APIs is useful. Knowing how to combine them is what matters in production.

Consider a dashboard with:

- 50,000 transactions.
- Live transaction updates.
- Search and filters.
- Offline support.
- Multiple browser tabs.
- Expensive calculations.

**Production dashboard architecture**

**React UI**

Search · Filters · Virtualized list · Loading states

**Fetch API**

Initial data

**WebSocket**

Live updates

**IndexedDB**

Offline data

**BroadcastChannel**

Tab synchronization

**Web Worker**

Heavy filtering · Sorting · Aggregation

**Performance API**

Measure responsiveness and execution time

### **Example: API selection for a real requirement**

| Problem                        | API or technique     |
| ------------------------------ | -------------------- |
| Load transactions              | Fetch                |
| Cancel old filter request      | AbortController      |
| Display only visible rows      | Virtualization       |
| Calculate expensive totals     | Web Worker           |
| Receive new transactions       | WebSocket            |
| Save offline drafts            | IndexedDB            |
| Cache application assets       | Service Worker       |
| Synchronize logout across tabs | BroadcastChannel     |
| Detect when chart is visible   | IntersectionObserver |
| Measure long tasks             | PerformanceObserver  |

# **Part 9 — 20 Senior-Level Web API Interview Questions**

**Interview practice**

20/20 answers revealed

1.Fetch returns HTTP 500. Why does the promise resolve instead of reject?

Fetch resolves for HTTP responses, including error statuses. Check response.ok and handle transport failures separately.

2.An autocomplete request is slower than the next request. How do you prevent stale results?

AbortController, request identity or sequence numbers, and only applying the latest response.

3.Why is AbortController not enough to guarantee a payment was cancelled?

The server may already be processing the operation. Use idempotency and operation-status reconciliation.

4.When would you choose Streams API over response.json()?

When processing large or incrementally generated data without buffering the entire response.

5.WebSocket or SSE for live notifications?

SSE when updates are server-to-client only; WebSocket when bidirectional messaging is required.

6.Why use sendBeacon instead of fetch during page navigation?

It is designed for small fire-and-forget data transfers without delaying navigation.

7.Why should you avoid localStorage for large datasets?

It is synchronous, string-based and unsuitable for large structured data.

8.How do you migrate IndexedDB schema safely?

Use versioned upgrades, transactional migrations, error handling and multi-tab coordination.

9.Why can a cached API response expose another user's data?

An improperly designed cache can reuse private responses across sessions or identities.

10.How do you prevent excessive IntersectionObserver callbacks from triggering duplicate requests?

Use request locks, cursor tracking and explicit loading state.

11.When would you use MutationObserver in React?

When observing DOM changes made by an external library or system, not for ordinary React state.

12.ResizeObserver versus window resize?

ResizeObserver detects individual element size changes; window resize detects viewport changes.

13.How do you investigate a page with high main-thread blocking?

Performance panel, PerformanceObserver, long-task analysis and React Profiler.

14.How do you handle Geolocation permission denial?

Provide a manual fallback and avoid blocking the rest of the application.

15.Why can manually using pushState break a React Router application?

The router may not be aware of the manually changed history state.

16.Why must Service Worker state be persisted?

The browser can terminate and restart a Service Worker at any time.

17.How would you process 100,000 records without freezing the UI?

Profile first, move CPU-intensive work to a Web Worker and virtualize rendering.

18.SharedWorker versus BroadcastChannel?

SharedWorker provides shared worker execution; BroadcastChannel provides message communication between browsing contexts.

19.How do you synchronize logout across tabs?

BroadcastChannel or a storage event for notification, backed by actual server-side session invalidation.

20.How do you avoid excessive React rendering from 100 WebSocket updates per second?

Batch updates, aggregate events, throttle UI updates and use normalized state.

Hide all answers

# **Part 10 — Recommended hands-on projects**

These projects will help you understand the APIs beyond interview definitions.

[Multikart - React Next JS Multipurpose Ecommerce, React Hooks , GraphQL - Reactemplates](https://images.openai.com/static-rsc-4/mzYnRT1PWH7kVjo6NmFdJ-pMBcJ7IBRSe1WQJho3xBZaVvRbM546piJcrKE4PE3ieRsDcwxQULT0xYY3M09It4JVKHRG-AF18VquTWskrDytSYegNT218DUFw_Bfj57BtG0Te9yfOKDSWLMyGnBI0V_EVeOogu8woH7inmtXLOE?purpose=inline)

**1. Infinite Scroll Explorer**

IntersectionObserver + Fetch + AbortController + pagination + virtualization.

Intermediate

[NoteMD - Your notes. Your device. Your rules.](https://images.openai.com/static-rsc-4/jow36Q1nkJqW2Oot9Yv3Inn2_3L6HbTsYK6CQPs26E1OpTzczUurekDZf7pZwICfNITg6nQgRUatgwum7rHlTOyoL0w3XS-nYYK8yPAY5KnlzvK6MViret9XeBPelD_HSN2obFGJ7ywgZ6TV4McHFCgC285FSKV4qmkl797Wulk?purpose=inline)

**2. Offline Notes Application**

IndexedDB + Service Worker + BroadcastChannel + autosave + synchronization.

Advanced

[OrbiDesk AI — AI WhatsApp Receptionist for Clinics](https://images.openai.com/static-rsc-4/hrBMT5VK6G86wr3BFcko705R2Nj3-SkUaE5iz04ENXsu-l5lidOm1hFrW3GdAMYtxc5ZaeW8zsu-w2R4Hk7MWIPkZ14IgaWuW5rM9-JldbiLBdvfZbPiH7dCwTd7jcPC-1fPV8yJGnPWiMPKpWCLQK6Fg0-rUjg8D5Fy48cRVq0?purpose=inline)

**3. Real-Time Dashboard**

WebSocket + Web Worker + Performance API + ResizeObserver.

Advanced

[Leveraging JS File Uploader Libraries in PHP Forms: Example Using FilePond | by Jim Dee — From Blockchain to Bookshelves. | Web3 & Generative NFT Programming Articles | Medium](https://images.openai.com/static-rsc-4/AMA9KYx5LJiVJXeTrhepWpTNBruDKRIuLkMfoxbbqOfPo0hLRT5NfKzgNN10uCRPqI7no22rtCuSCYRmTWQ1eax2JfdHWSSGWvm8Wn3J1YAfOtf0zHAE5L3uS87iOnuOr23CF5q0hu3-I1fjGFSFka42tTeMbcMgH4r021r-c9E?purpose=inline)

**4. Browser Image Editor**

File API + Web Worker + Canvas API + undo/redo + IndexedDB.

Advanced

**My recommendation:** Start with the Offline Notes Application. It combines several important browser APIs and introduces real production problems: persistence, synchronization, concurrency, cancellation and conflict resolution.

The key principle to remember is that browser APIs provide capabilities, not complete application architecture. A senior developer must decide how those capabilities work together, how failures are handled and how the user experience remains reliable.
