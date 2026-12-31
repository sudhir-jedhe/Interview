# **5 Advanced JavaScript & React System Design Interview Questions**

These are senior-level topics involving asynchronous JavaScript, event scheduling, network reliability, React architecture, and high-throughput real-time systems.

## **1. How would you implement a custom **`Promise.all()`**?**

### **Problem**

Implement a function that:

- Accepts an iterable of promises or normal values.
- Resolves when all promises resolve.
- Preserves the original input order.
- Rejects immediately when any input rejects.
- Resolves immediately for an empty iterable.

### **Solution**

```javascript
function customPromiseAll(iterable) {
    return new Promise((resolve, reject) => {
        const items = Array.from(iterable);
        const results = [];

        if (items.length === 0) {
            resolve(results);
            return;
        }

        let completed = 0;

        items.forEach((item, index) => {
            Promise.resolve(item)
                .then(value => {
                    results[index] = value;
                    completed++;

                    if (completed === items.length) {
                        resolve(results);
                    }
                })
                .catch(reject);
        });
    });
}
```

### **Example 1: All promises resolve**

```javascript
const p1 = Promise.resolve(10);
const p2 = Promise.resolve(20);
const p3 = Promise.resolve(30);

customPromiseAll([p1, p2, p3])
    .then(result => console.log(result))
    .catch(error => console.error(error));
```

Output:

```javascript
[10, 20, 30]
```

### **Example 2: Mixed promises and normal values**

```javascript
customPromiseAll([
    Promise.resolve('A'),
    'B',
    100
]).then(console.log);
```

Output:

```javascript
['A', 'B', 100]
```

### **Example 3: One promise rejects**

```javascript
customPromiseAll([
    Promise.resolve(10),
    Promise.reject('API failed'),
    Promise.resolve(30)
])
.then(console.log)
.catch(console.error);
```

Output:

```plaintext
API failed
```

### **Why do we use **`Promise.resolve()`**?**

```javascript
Promise.resolve(item)
```

It converts normal values and thenables into promises.

This allows us to handle all input types consistently.

### **Why store results using the index?**

Consider:

```javascript
const promises = [
    delay(3000).then(() => 'A'),
    delay(1000).then(() => 'B'),
    delay(2000).then(() => 'C')
];
```

Completion order:

```plaintext
B → C → A
```

But Promise.all returns:

```javascript
['A', 'B', 'C']
```

Because results are stored using the original input index.

### **Dry run**

| Promise | Completion | Stored result    |
| ------- | ---------- | ---------------- |
| P1      | Third      | `results[0] = A` |
| P2      | First      | `results[1] = B` |
| P3      | Second     | `results[2] = C` |

The counter reaches 3 only after all three fulfill.

### **Complexity**

- Time: O(n) bookkeeping, excluding the asynchronous work.
- Space: O(n) for results.

**Senior interview note:** This is a simplified implementation for ordinary iterable inputs. The native `Promise.all()` has additional specification details around iterator handling, thenable assimilation, and abrupt completion.

## **2. How would you implement debounce and throttle with cancellation?**

Both techniques control how frequently a function executes.

### **Debounce**

Debounce executes a function only after a specified period has passed without another call.

**Real-world example:** Search suggestions.

When a user types:

```plaintext
R → Re → Rea → Reac → React
```

Instead of making five API requests, wait until typing stops.

### **Implementation**

```javascript
function debounce(callback, delay) {
    let timerId;

    function debounced(...args) {
        const context = this;

        clearTimeout(timerId);

        timerId = setTimeout(() => {
            callback.apply(context, args);
            timerId = undefined;
        }, delay);
    }

    debounced.cancel = () => {
        clearTimeout(timerId);
        timerId = undefined;
    };

    debounced.flush = () => {
        if (timerId === undefined) return;

        clearTimeout(timerId);
        timerId = undefined;

        callback();
    };

    return debounced;
}
```

A more complete implementation should preserve the latest arguments and `this` value when `flush()` is called:

```javascript
function debounce(callback, delay) {
    let timerId;
    let latestArgs;
    let latestThis;

    function invoke() {
        const args = latestArgs;
        const context = latestThis;

        timerId = undefined;
        latestArgs = latestThis = undefined;

        callback.apply(context, args);
    }

    function debounced(...args) {
        latestArgs = args;
        latestThis = this;

        clearTimeout(timerId);

        timerId = setTimeout(invoke, delay);
    }

    debounced.cancel = () => {
        clearTimeout(timerId);
        timerId = undefined;
        latestArgs = latestThis = undefined;
    };

    debounced.flush = () => {
        if (timerId !== undefined) {
            clearTimeout(timerId);
            invoke();
        }
    };

    return debounced;
}
```

Usage:

```javascript
const search = debounce(query => {
    console.log('API request:', query);
}, 500);

search('R');
search('Re');
search('React');
```

Only the last call executes after 500ms of inactivity.

Cancel:

```javascript
search.cancel();
```

Flush immediately:

```javascript
search('JavaScript');
search.flush();
```

### **Throttle**

Throttle ensures a function executes at most once during a specified time interval.

**Real-world example:** Scroll events, resize events, and frequent UI updates.

```javascript
function throttle(callback, delay) {
    let lastExecution = 0;
    let timerId;
    let latestArgs;
    let latestThis;

    function throttled(...args) {
        const now = Date.now();
        const remaining = delay - (now - lastExecution);

        latestArgs = args;
        latestThis = this;

        if (remaining <= 0) {
            clearTimeout(timerId);
            timerId = undefined;

            lastExecution = now;

            const callArgs = latestArgs;
            const context = latestThis;

            latestArgs = latestThis = undefined;

            callback.apply(context, callArgs);
        } else if (timerId === undefined) {
            timerId = setTimeout(() => {
                lastExecution = Date.now();
                timerId = undefined;

                const callArgs = latestArgs;
                const context = latestThis;

                latestArgs = latestThis = undefined;

                callback.apply(context, callArgs);
            }, remaining);
        }
    }

    throttled.cancel = () => {
        clearTimeout(timerId);

        timerId = undefined;
        latestArgs = latestThis = undefined;
        lastExecution = 0;
    };

    return throttled;
}
```

### **Comparison**

| Feature          | Debounce         | Throttle                   |
| ---------------- | ---------------- | -------------------------- |
| Execution        | After inactivity | At controlled intervals    |
| Search input     | Excellent        | Usually less suitable      |
| Scroll events    | Sometimes        | Excellent                  |
| Resize events    | Sometimes        | Excellent                  |
| Cancellation     | Supported        | Supported                  |
| Typical behavior | Last call wins   | Limits execution frequency |

### **React example**

```javascript
import { useEffect, useMemo, useState } from 'react';

function SearchBox() {
    const [query, setQuery] = useState('');

    const debouncedSearch = useMemo(
        () => debounce(value => {
            console.log('Search API:', value);
        }, 500),
        []
    );

    useEffect(() => {
        return () => debouncedSearch.cancel();
    }, [debouncedSearch]);

    function handleChange(event) {
        const value = event.target.value;

        setQuery(value);
        debouncedSearch(value);
    }

    return (
        <input
            value={query}
            onChange={handleChange}
            placeholder="Search..."
        />
    );
}
```

**Senior interview takeaway:** Debouncing controls when work starts; throttling controls how frequently work can execute.

## **3. How would you handle WebSocket reconnection without losing updates?**

### **Real-world scenario**

Imagine a live banking dashboard receiving account updates through WebSockets.

The connection drops temporarily because of:

- Network interruption.
- Server restart.
- Browser going offline.
- Load balancer disconnecting an idle connection.

The application must reconnect and recover updates that occurred while disconnected.

### **Important concept: Reconnecting is not the same as recovering missed messages**

Simply reconnecting is insufficient.

Consider:

```plaintext
Client receives update 101
Client receives update 102
Connection disconnects
Server generates updates 103, 104, 105
Client reconnects
```

Without a recovery mechanism, updates 103–105 may be lost.

The server must support message replay, a snapshot, or another synchronization mechanism.

### **Solution architecture**

**WebSocket connection**

Receive messages with sequence numbers

**Track last processed sequence**

Example: 102

**Connection lost**

Reconnect using exponential backoff

**Resume from sequence 102**

Server replays 103, 104, 105

**Apply missed updates**

Continue live streaming

### **Step 1: Server sends sequence numbers**

Example message:

```javascript
{
    sequence: 103,
    id: 500,
    balance: 25000,
    status: 'ACTIVE'
}
```

The client tracks the last successfully applied sequence.

```javascript
let lastSequence = 102;
```

When message 103 arrives:

```javascript
function processMessage(message) {
    if (message.sequence <= lastSequence) {
        return; // Duplicate or old message
    }

    if (message.sequence !== lastSequence + 1) {
        console.warn('Missing messages detected');
        return;
    }

    applyUpdate(message);

    lastSequence = message.sequence;
}
```

This example assumes a single ordered sequence. For multiple independent partitions, maintain a separate sequence per partition.

### **Step 2: Implement exponential backoff**

Repeatedly reconnecting immediately can overload the server.

Use exponential backoff with random jitter.

```javascript
function getReconnectDelay(attempt) {
    const baseDelay = 1000;
    const maxDelay = 30000;

    const exponentialDelay = Math.min(
        baseDelay * (2 ** attempt),
        maxDelay
    );

    const jitter = Math.random() * 1000;

    return exponentialDelay + jitter;
}
```

Example:

| Attempt | Approximate delay    |
| ------- | -------------------- |
| 1       | 1–2 seconds          |
| 2       | 2–3 seconds          |
| 3       | 4–5 seconds          |
| 4       | 8–9 seconds          |
| 5       | 16–17 seconds        |
| 6+      | Around 30–31 seconds |

Jitter prevents many clients from reconnecting simultaneously.

### **Step 3: WebSocket connection manager**

```javascript
class ReconnectingSocket {
    constructor(url, onMessage) {
        this.url = url;
        this.onMessage = onMessage;

        this.attempt = 0;
        this.socket = null;
        this.timer = null;
        this.closedManually = false;
        this.lastSequence = 0;
    }

    connect() {
        if (this.closedManually) return;

        const socket = new WebSocket(this.url);
        this.socket = socket;

        socket.onopen = () => {
            this.attempt = 0;

            // Ask the server to replay missed messages.
            socket.send(JSON.stringify({
                type: 'RESUME',
                lastSequence: this.lastSequence
            }));
        };

        socket.onmessage = event => {
            const message = JSON.parse(event.data);

            if (message.type === 'SNAPSHOT') {
                this.onMessage(message);
                this.lastSequence = message.sequence;
                return;
            }

            if (message.sequence <= this.lastSequence) {
                return;
            }

            if (message.sequence !== this.lastSequence + 1) {
                socket.send(JSON.stringify({
                    type: 'RESUME',
                    lastSequence: this.lastSequence
                }));

                return;
            }

            this.onMessage(message);
            this.lastSequence = message.sequence;
        };

        socket.onclose = () => {
            this.scheduleReconnect();
        };

        socket.onerror = () => {
            socket.close();
        };
    }

    scheduleReconnect() {
        if (this.closedManually || this.timer) return;

        const delay = getReconnectDelay(this.attempt++);

        this.timer = setTimeout(() => {
            this.timer = null;
            this.connect();
        }, delay);
    }

    close() {
        this.closedManually = true;

        clearTimeout(this.timer);
        this.timer = null;

        this.socket?.close();
    }
}
```

This is an architectural starting point, not a complete production implementation. In particular, the server's replay protocol, snapshot behavior, sequence scope, and message validation must be defined.

### **Step 4: What if the server cannot replay messages?**

Use snapshot synchronization.

For example:

1. Client reconnects.
2. Client requests the latest complete snapshot.
3. Server returns current customer data and a snapshot version.
4. Client replaces its local state with the snapshot.
5. Server streams messages after that snapshot version.

The snapshot and stream handoff must be coordinated by the server. Otherwise, updates can be missed between snapshot creation and subscription.

### **Step 5: Important production considerations**

| Problem               | Solution                             |
| --------------------- | ------------------------------------ |
| Duplicate messages    | Idempotent updates                   |
| Missing messages      | Sequence numbers and replay          |
| Server restart        | Durable event log                    |
| Long disconnection    | Snapshot resynchronization           |
| Reconnect storm       | Exponential backoff + jitter         |
| Slow client           | Bounded queues and backpressure      |
| Invalid messages      | Schema validation                    |
| Authentication expiry | Refresh authentication and reconnect |
| Component unmount     | Close socket and clear timers        |

**Important interview distinction:**

A WebSocket connection alone does not guarantee that no messages are lost. Reliable recovery requires cooperation from the server, typically through sequence numbers, durable message retention, replay, and snapshots.

## **4. How would you implement an infinite-scrolling React table with server-side pagination?**

### **Real-world scenario**

A customer dashboard contains 500,000 records.

Loading every record at once is expensive, so the backend exposes cursor-based pagination.

Example API:

```http
GET /api/customers?limit=50&cursor=abc123
```

Example response:

```javascript
{
    "items": [
        {
            "id": 101,
            "name": "Alice"
        },
        {
            "id": 102,
            "name": "Bob"
        }
    ],
    "nextCursor": "def456",
    "hasMore": true
}
```

### **Why cursor-based pagination?**

There are two common approaches:

| Offset pagination               | Cursor pagination                                  |
| ------------------------------- | -------------------------------------------------- |
| `page=2&limit=50`               | `cursor=abc123`                                    |
| Simple to implement             | Better for changing datasets                       |
| Large offsets can be expensive  | Efficient with suitable indexed ordering           |
| Records can shift between pages | More stable when cursor uses a unique ordering key |

For large changing datasets, cursor pagination is often preferable.

### **Architecture**

**React customer table**

**IntersectionObserver**

Detects when the bottom sentinel becomes visible

**Fetch next cursor**

GET /api/customers?cursor=...

**Append unique records**

Deduplicate by customer ID

### **Complete React implementation**

```javascript
import React, {
    useState,
    useEffect,
    useRef,
    useCallback
} from 'react';

function CustomerTable() {
    const [customers, setCustomers] = useState([]);
    const [cursor, setCursor] = useState(null);
    const [hasMore, setHasMore] = useState(true);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const observerRef = useRef(null);
    const loadingRef = useRef(false);
    const cursorRef = useRef(null);
    const hasMoreRef = useRef(true);
    const seenIdsRef = useRef(new Set());

    const loadCustomers = useCallback(async (signal) => {
        if (loadingRef.current || !hasMoreRef.current) {
            return;
        }

        loadingRef.current = true;
        setLoading(true);
        setError('');

        try {
            const params = new URLSearchParams({
                limit: '50'
            });

            if (cursorRef.current) {
                params.set('cursor', cursorRef.current);
            }

            const response = await fetch(
                `/api/customers?${params}`,
                { signal }
            );

            if (!response.ok) {
                throw new Error('Failed to load customers');
            }

            const data = await response.json();

            setCustomers(previous => {
                const next = [...previous];

                for (const customer of data.items) {
                    if (!seenIdsRef.current.has(customer.id)) {
                        seenIdsRef.current.add(customer.id);
                        next.push(customer);
                    }
                }

                return next;
            });

            cursorRef.current = data.nextCursor;
            hasMoreRef.current = data.hasMore;

            setCursor(data.nextCursor);
            setHasMore(data.hasMore);
        } catch (error) {
            if (error.name !== 'AbortError') {
                setError(error.message);
            }
        } finally {
            loadingRef.current = false;
            setLoading(false);
        }
    }, []);

    useEffect(() => {
        const controller = new AbortController();

        loadCustomers(controller.signal);

        return () => {
            controller.abort();
        };
    }, [loadCustomers]);

    const lastRowRef = useCallback(node => {
        observerRef.current?.disconnect();

        if (!node) return;

        observerRef.current = new IntersectionObserver(
            entries => {
                if (entries[0].isIntersecting) {
                    loadCustomers();
                }
            },
            {
                rootMargin: '200px'
            }
        );

        observerRef.current.observe(node);
    }, [loadCustomers]);

    useEffect(() => {
        return () => observerRef.current?.disconnect();
    }, []);

    return (
        <div>
            <h2>Customer Table</h2>

            <table>
                <thead>
                    <tr>
                        <th>ID</th>
                        <th>Name</th>
                    </tr>
                </thead>

                <tbody>
                    {customers.map((customer, index) => (
                        <tr
                            key={customer.id}
                            ref={
                                index === customers.length - 1
                                    ? lastRowRef
                                    : null
                            }
                        >
                            <td>{customer.id}</td>
                            <td>{customer.name}</td>
                        </tr>
                    ))}
                </tbody>
            </table>

            {loading && <p>Loading...</p>}

            {error && <p role="alert">{error}</p>}

            {!hasMore && <p>No more records.</p>}
        </div>
    );
}

export default CustomerTable;
```

This example illustrates cursor pagination and infinite loading. For production, the observer and request lifecycle should be further coordinated, particularly when search filters change or the component unmounts during a request.

### **Important implementation improvements**

**A. Search and filtering**

When the search query changes:

- Reset the cursor.
- Clear previously loaded records.
- Clear the deduplication set.
- Abort the previous request.
- Start loading from the first page for the new query.

**B. Prevent duplicate requests**

Use a loading guard or an in-flight request reference. This is especially important because `IntersectionObserver` can trigger multiple times.

**C. Handle stale requests**

Use `AbortController` and associate requests with the current search/filter version. An older response must not overwrite the latest search results.

**D. Add virtualization**

Infinite scrolling reduces how much data is initially loaded, but the DOM can still grow indefinitely.

For a long-running session, combine pagination with virtualization so old rows do not all remain mounted.

**E. Preserve record identity**

Use:

```javascript
key={customer.id}
```

Never use array indexes as keys when rows can be inserted, deleted, filtered, or reordered.

### **Complexity**

If each server page contains `k` records:

- Fetching one page: O(k) client-side processing.
- Appending records to an ordinary array: O(m + k), where m is the number already loaded.
- Rendering with virtualization: O(v), where v is the visible window plus overscan.

**Senior interview takeaway:** Infinite scrolling controls data loading. Virtualization controls DOM rendering. They solve different problems.

## **5. How would you design a real-time dashboard that receives 50,000 updates per second?**

### **Real-world scenario**

Imagine a financial monitoring dashboard receiving 50,000 account, transaction, and market updates every second.

Requirements:

- Process high-volume incoming events.
- Avoid freezing the browser.
- Display the latest values.
- Update only affected records.
- Avoid unnecessary React renders.
- Handle network interruptions.
- Maintain data consistency.

**First important decision:** Do not attempt to render 50,000 React updates every second.

Separate event ingestion from UI rendering.

### **Recommended architecture**

**Backend event producers**

50,000 events per second

**Message broker**

Partitioning, buffering, replay

**WebSocket gateway**

Subscriptions and delivery

**Browser ingestion**

WebSocket + Web Worker

**Batching and aggregation**

Coalesce updates by record ID

**Normalized client store**

Notify affected subscribers

**React dashboard**

Controlled rendering frequency + virtualization

### **Step 1: Use a message broker on the backend**

For high-volume event processing, consider technologies such as:

- Apache Kafka
- Apache Pulsar
- Redis Streams

The broker provides:

- Event buffering.
- Partitioning.
- Consumer groups.
- Replay capabilities.
- Fault tolerance.

Partition events by a suitable key, such as customer ID, so related events can maintain ordering within a partition.

### **Step 2: Use WebSocket subscriptions**

Instead of broadcasting every event to every connected browser, send only relevant updates.

Example:

```javascript
{
    type: 'ACCOUNT_UPDATE',
    sequence: 10501,
    id: 500,
    balance: 25000,
    version: 12
}
```

The backend should filter events based on the user's authorized subscriptions.

### **Step 3: Move expensive processing into a Web Worker**

A Web Worker can process incoming messages without blocking the main UI thread.

Main thread:

```javascript
const worker = new Worker(
    new URL('./dashboard.worker.js', import.meta.url),
    { type: 'module' }
);

const socket = new WebSocket(
    'wss://example.com/dashboard'
);

socket.onmessage = event => {
    worker.postMessage(event.data);
};

worker.onmessage = event => {
    updateDashboardStore(event.data);
};
```

Worker (`dashboard.worker.js`):

```javascript
const pendingUpdates = new Map();

self.onmessage = event => {
    const message = JSON.parse(event.data);

    const previous = pendingUpdates.get(message.id);

    pendingUpdates.set(message.id, {
        ...previous,
        ...message
    });
};

// Send aggregated updates periodically.
setInterval(() => {
    if (pendingUpdates.size === 0) return;

    const updates = [...pendingUpdates.values()];

    pendingUpdates.clear();

    self.postMessage(updates);
}, 100);
```

Here, updates are collected into approximately 100ms batches.

If the same account receives several independent field updates during that period, they can be merged into one latest-state update.

**Important:** Do not coalesce events when every event matters. Financial transactions, audit events, and event counters may need to preserve every individual event. In those cases, aggregate only the UI representation while retaining the complete event stream elsewhere.

### **Step 4: Update a normalized store**

Use a Map for efficient record lookup and replacement.

```javascript
const accounts = new Map();

function applyBatch(updates) {
    const changedIds = new Set();

    for (const update of updates) {
        const previous = accounts.get(update.id);

        if (!previous) continue;

        if (
            update.version <= previous.version
        ) {
            continue;
        }

        accounts.set(update.id, {
            ...previous,
            ...update
        });

        changedIds.add(update.id);
    }

    notifySubscribers(changedIds);
}
```

Instead of rebuilding a 100,000-element array for every update, this replaces only affected records.

For production, the store should also validate message schemas, handle missing records, and distinguish full snapshots from partial patches.

### **Step 5: Control React rendering frequency**

Suppose the backend sends 50,000 events per second.

We might process all relevant events but refresh the dashboard 10 times per second.

```javascript
const REFRESH_INTERVAL = 100;
```

This is approximately 10 UI refresh cycles per second.

The exact frequency should be selected based on user experience, display requirements, and measured browser performance.

Use:

- `useSyncExternalStore` for external store subscriptions.
- `React.memo` for stable row components.
- Virtualization for large tables.
- Aggregated chart updates instead of rendering every individual event.

### **Step 6: Apply backpressure**

What happens if incoming events arrive faster than the browser can process them?

Without controls:

```plaintext
Incoming events: 50,000/sec
Processing capacity: 20,000/sec

Backlog continuously grows.
Memory consumption increases.
UI becomes unresponsive.
```

Possible solutions:

1. Bound client-side queues.
2. Coalesce replaceable state updates.
3. Drop obsolete visual updates when appropriate.
4. Pause or reduce delivery where the protocol supports it.
5. Request a fresh snapshot if the client falls too far behind.
6. Move heavy processing to workers or backend services.

For events that cannot be dropped, the system must preserve them in a durable backend stream and let consumers recover from their last acknowledged position.

### **Step 7: Design separate data paths**

A useful architectural decision is to distinguish two types of information.

| Data type              | Processing strategy           |
| ---------------------- | ----------------------------- |
| Latest account balance | Keep latest value per account |
| Customer status        | Keep latest state             |
| Transaction history    | Preserve every event          |
| Audit records          | Durable event storage         |
| Chart values           | Aggregate into time buckets   |
| Live counters          | Incrementally aggregate       |

This distinction is crucial.

For example, if an account balance changes 100 times in one second, the dashboard may only need to display the latest balance. But a transaction-history component must not silently discard those 100 transactions.

### **Performance considerations**

| Area              | Recommended strategy         |
| ----------------- | ---------------------------- |
| Network           | WebSocket subscriptions      |
| Backend ingestion | Message broker               |
| Processing        | Web Worker                   |
| Data structure    | Map / normalized store       |
| Updates           | Batching and coalescing      |
| Rendering         | Controlled refresh frequency |
| Large tables      | Virtualization               |
| Charts            | Time-bucket aggregation      |
| Reliability       | Sequence numbers and replay  |
| Memory            | Bounded buffers              |

### **Senior-level discussion: What should you measure?**

Do not optimize based only on event count.

Monitor:

- Incoming events per second.
- Events processed per second.
- Queue length and processing lag.
- WebSocket latency.
- Worker processing time.
- Main-thread blocking time.
- React commit duration.
- Memory usage.
- Dropped or duplicated events.
- Snapshot recovery frequency.

**Interview takeaway:** Processing 50,000 events per second and rendering 50,000 updates per second are two different problems. A scalable design processes events efficiently, aggregates what can be aggregated, and updates the UI at a controlled frequency.

