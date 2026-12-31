# **5 Advanced JavaScript & React Senior Developer Interview Questions**

These questions cover promise orchestration, concurrency control, frontend architecture, state consistency, and distributed event-driven systems.

## **1. Implement custom **`Promise.race()`**, **`Promise.any()`**, and **`Promise.allSettled()`

These three methods look similar, but their completion and rejection behavior is different.

### **A. Custom **`Promise.race()`

**Requirement:** Return the result of the first promise that settles, whether fulfilled or rejected.

```javascript
function customPromiseRace(iterable) {
    return new Promise((resolve, reject) => {
        for (const item of iterable) {
            Promise.resolve(item).then(resolve, reject);
        }
    });
}
```

Example:

```javascript
const p1 = new Promise(resolve =>
    setTimeout(() => resolve('First'), 3000)
);

const p2 = new Promise(resolve =>
    setTimeout(() => resolve('Second'), 1000)
);

const p3 = new Promise((_, reject) =>
    setTimeout(() => reject('Third failed'), 2000)
);

customPromiseRace([p1, p2, p3])
    .then(console.log)
    .catch(console.error);
```

Output:

```plaintext
Second
```

**Why?**

`Promise.race()` settles as soon as the first input settles.

Important: If the iterable is empty, the returned promise remains pending forever.

### **B. Custom **`Promise.any()`

**Requirement:** Return the first fulfilled promise. Reject only when every input rejects.

```javascript
function customPromiseAny(iterable) {
    return new Promise((resolve, reject) => {
        const items = Array.from(iterable);
        const errors = new Array(items.length);

        if (items.length === 0) {
            reject(new AggregateError([], 'All promises were rejected'));
            return;
        }

        let rejectedCount = 0;

        items.forEach((item, index) => {
            Promise.resolve(item)
                .then(resolve)
                .catch(error => {
                    errors[index] = error;
                    rejectedCount++;

                    if (rejectedCount === items.length) {
                        reject(
                            new AggregateError(
                                errors,
                                'All promises were rejected'
                            )
                        );
                    }
                });
        });
    });
}
```

Example:

```javascript
const p1 = Promise.reject('Server 1 failed');

const p2 = new Promise(resolve =>
    setTimeout(() => resolve('Server 2 success'), 2000)
);

const p3 = Promise.reject('Server 3 failed');

customPromiseAny([p1, p2, p3])
    .then(console.log)
    .catch(console.error);
```

Output:

```plaintext
Server 2 success
```

If all promises reject:

```javascript
customPromiseAny([
    Promise.reject('Error 1'),
    Promise.reject('Error 2')
])
.catch(error => {
    console.log(error instanceof AggregateError); // true
    console.log(error.errors);
});
```

Output:

```javascript
true
['Error 1', 'Error 2']
```

### **C. Custom **`Promise.allSettled()`

**Requirement:** Wait for every promise to settle, regardless of whether it fulfills or rejects.

```javascript
function customPromiseAllSettled(iterable) {
    const items = Array.from(iterable);

    return Promise.all(
        items.map(item =>
            Promise.resolve(item).then(
                value => ({
                    status: 'fulfilled',
                    value
                }),
                reason => ({
                    status: 'rejected',
                    reason
                })
            )
        )
    );
}
```

Example:

```javascript
customPromiseAllSettled([
    Promise.resolve('Success'),
    Promise.reject('API failed'),
    100
]).then(console.log);
```

Output:

```javascript
[
    { status: 'fulfilled', value: 'Success' },
    { status: 'rejected', reason: 'API failed' },
    { status: 'fulfilled', value: 100 }
]
```

### **Comparison**

| Method                 | Resolves when        | Rejects when                                    |
| ---------------------- | -------------------- | ----------------------------------------------- |
| `Promise.race()`       | First input settles  | First input rejects                             |
| `Promise.any()`        | First input fulfills | All inputs reject                               |
| `Promise.allSettled()` | Every input settles  | Normally does not reject due to input rejection |
| `Promise.all()`        | Every input fulfills | First input rejects                             |

### **Dry run**

Inputs:

```javascript
[
    Promise.reject('A'),
    Promise.resolve('B'),
    Promise.resolve('C')
]
```

| Method         | Result                               |
| -------------- | ------------------------------------ |
| `race()`       | Depends on which settles first       |
| `any()`        | `B` or `C`, whichever fulfills first |
| `allSettled()` | Three status objects                 |
| `all()`        | Rejects with `A`                     |

### **Complexity**

For n inputs:

- Time: O(n) bookkeeping.
- Space: O(n) for results or errors.

**Senior-level note:** These are simplified implementations. Native Promise combinators also handle iterator errors and specification-level promise resolution behavior. `Promise.any()` preserves rejection reasons in input order, not rejection order.

## **2. Implement a concurrency-limited promise pool for 100 API requests, maximum 5 simultaneously**

### **Problem**

Suppose we have 100 customer API requests.

Requirements:

- Maximum 5 requests running simultaneously.
- Start another request whenever one finishes.
- Preserve the original result order.
- Handle individual failures.
- Do not start all 100 requests immediately.

### **Approach 1: Worker pool**

This is a commonly used approach.

```javascript
async function promisePool(tasks, concurrency = 5) {
    if (!Number.isInteger(concurrency) || concurrency < 1) {
        throw new RangeError('Concurrency must be a positive integer');
    }

    const results = new Array(tasks.length);
    let nextIndex = 0;

    async function worker() {
        while (true) {
            const index = nextIndex++;

            if (index >= tasks.length) {
                return;
            }

            try {
                results[index] = await tasks[index]();
            } catch (error) {
                results[index] = {
                    error: error.message
                };
            }
        }
    }

    const workers = Array.from(
        { length: Math.min(concurrency, tasks.length) },
        () => worker()
    );

    await Promise.all(workers);

    return results;
}
```

### **Usage**

```javascript
const tasks = Array.from(
    { length: 100 },
    (_, index) => async () => {
        const response = await fetch(`/api/users/${index + 1}`);

        if (!response.ok) {
            throw new Error(`Request ${index + 1} failed`);
        }

        return response.json();
    }
);

promisePool(tasks, 5).then(results => {
    console.log(results);
});
```

### **How does it work?**

**100 tasks, 5 workers**

**Worker 1**

Active

**Worker 2**

Active

**Worker 3**

Active

**Worker 4**

Active

**Worker 5**

Active

Each worker takes one task, waits for it to finish, and then takes another.

**Initial batch**

5 running

**One finishes**

1 new task starts

**All complete**

100 results

Example execution:

```plaintext
Time 0: Request 1, 2, 3, 4, 5 start
Time 1: Request 2 finishes → Request 6 starts
Time 2: Request 4 finishes → Request 7 starts
Time 3: Request 1 finishes → Request 8 starts
...
```

At no point will more than five workers be executing a task.

### **Approach 2: Batch processing**

A simpler alternative is to divide requests into batches of five.

```javascript
async function batchPool(tasks, limit = 5) {
    const results = [];

    for (let i = 0; i < tasks.length; i += limit) {
        const batch = tasks.slice(i, i + limit);

        const batchResults = await Promise.allSettled(
            batch.map(task => task())
        );

        results.push(...batchResults);
    }

    return results;
}
```

**Difference:**

- Worker pool: Starts a replacement immediately when any request finishes.
- Batch processing: Waits for every request in the current batch before starting the next batch.

For variable API response times, the worker pool generally offers better throughput.

### **Approach 3: Reusable concurrency limiter**

Sometimes you want a reusable limiter for individual operations.

```javascript
function createLimiter(limit) {
    let activeCount = 0;
    const queue = [];

    function runNext() {
        if (activeCount >= limit || queue.length === 0) {
            return;
        }

        const { task, resolve, reject } = queue.shift();

        activeCount++;

        Promise.resolve()
            .then(task)
            .then(resolve, reject)
            .finally(() => {
                activeCount--;
                runNext();
            });
    }

    return function limitTask(task) {
        return new Promise((resolve, reject) => {
            queue.push({ task, resolve, reject });
            runNext();
        });
    };
}
```

Usage:

```javascript
const limit = createLimiter(5);

const requests = Array.from({ length: 100 }, (_, index) =>
    limit(() => fetch(`/api/users/${index + 1}`))
);

const results = await Promise.allSettled(requests);
```

### **Comparison**

| Approach         | Best use case                                              |
| ---------------- | ---------------------------------------------------------- |
| Worker pool      | Processing a fixed list of tasks                           |
| Batch processing | Simple grouped API requests                                |
| Reusable limiter | Limiting requests across different parts of an application |

**Senior interview considerations:**

- Add retry with exponential backoff for transient failures.
- Support cancellation with `AbortController`.
- Consider rate limits such as 100 requests per minute separately from concurrency limits.
- Avoid unbounded queues for very large task streams.
- Preserve task identity and result ordering.
- Decide whether one task failure should stop the entire pool.

### **Complexity**

For n tasks:

- Scheduling: O(n).
- Result storage: O(n).
- Active execution: At most O(c), where c is the concurrency limit.
- Total execution time depends on the request durations and concurrency.

For 100 tasks and a concurrency limit of 5, at most five tasks run simultaneously.

## **3. Design a React application with micro-frontends and shared authentication**

### **Real-world scenario**

Imagine an enterprise banking portal with several independently developed modules:

- Dashboard
- Customer management
- Payments
- Reports
- User profile

Different development teams own different modules, but users should experience one application.

This is where micro-frontends are useful.

### **Recommended architecture**

**Main application / Shell**

Routing · Navigation · Layout · Error boundaries

**Shared platform services**

Authentication · Permissions · Design system · Logging

**Dashboard MFE**

Team A

**Payments MFE**

Team B

**Customers MFE**

Team C

**Reports MFE**

Team D

### **Step 1: Choose a micro-frontend integration strategy**

| Strategy               | Description                                         | Suitable when                                       |
| ---------------------- | --------------------------------------------------- | --------------------------------------------------- |
| Module Federation      | Loads independently deployed JavaScript modules     | Teams use compatible frontend tooling               |
| Single-SPA             | Orchestrates multiple frontend applications         | Different applications need lifecycle orchestration |
| Web Components         | Integrates independently built custom elements      | Framework independence is important                 |
| Build-time integration | Combines packages during build                      | Independent deployment is not essential             |
| iframe                 | Isolates applications in separate browsing contexts | Strong isolation is required                        |

For a React application, Module Federation is a common choice.

### **Step 2: Configure the shell application**

Example using Webpack Module Federation:

```javascript
// webpack.config.js

const ModuleFederationPlugin =
    require('webpack').container.ModuleFederationPlugin;

module.exports = {
    plugins: [
        new ModuleFederationPlugin({
            name: 'shell',

            remotes: {
                dashboard:
                    'dashboard@http://localhost:3001/remoteEntry.js',

                payments:
                    'payments@http://localhost:3002/remoteEntry.js',

                customers:
                    'customers@http://localhost:3003/remoteEntry.js'
            },

            shared: {
                react: {
                    singleton: true,
                    requiredVersion: '^18.0.0'
                },

                'react-dom': {
                    singleton: true,
                    requiredVersion: '^18.0.0'
                }
            }
        })
    ]
};
```

The remote applications expose their components independently.

Example remote configuration:

```javascript
// Dashboard remote webpack configuration

new ModuleFederationPlugin({
    name: 'dashboard',

    filename: 'remoteEntry.js',

    exposes: {
        './Dashboard': './src/Dashboard'
    },

    shared: {
        react: { singleton: true },
        'react-dom': { singleton: true }
    }
});
```

### **Step 3: Load micro-frontends in the shell**

```javascript
import React, { Suspense, lazy } from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';

const Dashboard = lazy(() => import('dashboard/Dashboard'));
const Payments = lazy(() => import('payments/Payments'));
const Customers = lazy(() => import('customers/Customers'));

function App() {
    return (
        <BrowserRouter>
            <Navigation />

            <Suspense fallback={<div>Loading module...</div>}>
                <Routes>
                    <Route path="/dashboard" element={<Dashboard />} />
                    <Route path="/payments" element={<Payments />} />
                    <Route path="/customers" element={<Customers />} />
                </Routes>
            </Suspense>
        </BrowserRouter>
    );
}
```

In production, remote loading should also have an error boundary and a fallback for unavailable remote applications.

### **Step 4: Design shared authentication**

This is the most important architectural decision.

You should avoid implementing separate login systems inside every micro-frontend.

Use a central identity provider.

Examples include:

- Keycloak
- Auth0
- Microsoft Entra ID

Recommended authentication flow:

**User opens application**

**Shell checks authentication**

**Identity provider**

OAuth 2.0 / OpenID Connect

**Secure session established**

**Shell loads authorized micro-frontends**

### **Step 5: Share authentication context**

The shell can expose a small authentication interface.

```javascript
const authService = {
    getCurrentUser() {
        return currentUser;
    },

    isAuthenticated() {
        return Boolean(currentUser);
    },

    hasPermission(permission) {
        return currentUser?.permissions?.includes(permission) ?? false;
    }
};

export default authService;
```

A micro-frontend can consume this interface through an agreed integration contract.

For example:

```javascript
function Payments({ auth }) {
    if (!auth.isAuthenticated()) {
        return <div>Please sign in.</div>;
    }

    if (!auth.hasPermission('PAYMENTS_VIEW')) {
        return <div>Access denied.</div>;
    }

    return <PaymentsDashboard />;
}
```

The actual interface can be injected by the shell or exposed through a shared platform package.

### **Important security consideration**

Frontend permission checks are for user experience, not security enforcement.

The backend must independently validate authentication and authorization for every protected API request.

For browser-based applications, a common design is:

- Use OpenID Connect Authorization Code Flow with PKCE.
- Keep sensitive session credentials in appropriately protected cookies, commonly `HttpOnly`, `Secure`, and suitable `SameSite` settings.
- Avoid storing long-lived access or refresh tokens in `localStorage`.
- Validate authorization on the backend.
- Apply CSRF protections when cookie-based authentication is used.
- Define a coordinated logout and session-expiry strategy.

### **Step 6: Share common functionality carefully**

| Shared functionality | Recommended approach                             |
| -------------------- | ------------------------------------------------ |
| Authentication       | Central identity provider and shell              |
| Design system        | Shared component library                         |
| Routing              | Shell owns top-level routes                      |
| User context         | Small shared contract                            |
| API clients          | Shared package or platform service               |
| Logging              | Centralized observability                        |
| Business state       | Keep within owning micro-frontend where possible |

Avoid sharing one giant global React state across all micro-frontends. It creates tight coupling and makes independent deployment harder.

### **Senior-level interview challenges**

**What happens if the Payments micro-frontend fails?**

- Shell should continue running.
- Show a module-specific fallback.
- Log the error.
- Provide a retry mechanism.

**What happens if two micro-frontends use incompatible React versions?**

- Define dependency compatibility policies.
- Use separate runtime boundaries where required.
- Avoid assuming every remote can share one singleton version.

**What happens when the user logs out?**

- Invalidate the central session.
- Notify all active modules.
- Clear module-specific user state.
- Close authenticated WebSocket connections.
- Redirect to the identity provider's logout flow when appropriate.

**Interview takeaway:** A micro-frontend architecture should support independent deployment without sacrificing consistent authentication, authorization, routing, observability, and user experience.

## **4. How would you implement optimistic UI updates with rollback when an API request fails?**

### **Real-world scenario**

Imagine a task-management application.

A user clicks the Complete button.

Instead of waiting for the server response, the UI immediately displays the task as completed.

If the server request fails, the application restores the previous state.

This is called optimistic UI updating.

### **Normal API approach**

```plaintext
User clicks Complete
       ↓
API request
       ↓
Wait for server response
       ↓
Update UI
```

### **Optimistic UI approach**

```plaintext
User clicks Complete
       ↓
Update UI immediately
       ↓
Send API request
       ↓
   API succeeds?
     /       \
   Yes       No
    ↓         ↓
 Keep UI    Rollback UI
```

### **Approach 1: React useState with rollback**

```javascript
import React, { useState } from 'react';

function TaskList() {
    const [tasks, setTasks] = useState([
        { id: 1, title: 'Learn React', completed: false },
        { id: 2, title: 'Learn JavaScript', completed: false }
    ]);

    const [pendingIds, setPendingIds] = useState([]);

    async function toggleTask(id) {
        const previousTask = tasks.find(task => task.id === id);

        if (!previousTask) return;

        // 1. Optimistic update
        setTasks(previous =>
            previous.map(task =>
                task.id === id
                    ? { ...task, completed: !task.completed }
                    : task
            )
        );

        setPendingIds(previous => [...previous, id]);

        try {
            // 2. API request
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({
                    completed: !previousTask.completed
                })
            });

            if (!response.ok) {
                throw new Error('Unable to update task');
            }

            const updatedTask = await response.json();

            // 3. Synchronize with server response
            setTasks(previous =>
                previous.map(task =>
                    task.id === id ? updatedTask : task
                )
            );
        } catch (error) {
            // 4. Rollback
            setTasks(previous =>
                previous.map(task =>
                    task.id === id ? previousTask : task
                )
            );

            console.error(error);
        } finally {
            setPendingIds(previous =>
                previous.filter(taskId => taskId !== id)
            );
        }
    }

    return (
        <div>
            {tasks.map(task => (
                <div key={task.id}>
                    <span>{task.title}</span>

                    <button
                        disabled={pendingIds.includes(task.id)}
                        onClick={() => toggleTask(task.id)}
                    >
                        {task.completed ? 'Completed' : 'Complete'}
                    </button>
                </div>
            ))}
        </div>
    );
}
```

This is a basic implementation, but it has an important concurrency limitation: two overlapping mutations to the same task can cause an older failed request to overwrite a newer successful update.

### **Approach 2: Snapshot-based rollback with TanStack Query**

For production applications, a server-state library can simplify optimistic updates.

Using TanStack Query:

```javascript
import { useMutation, useQueryClient } from '@tanstack/react-query';

function useUpdateTask() {
    const queryClient = useQueryClient();

    return useMutation({
        mutationFn: async ({ id, completed }) => {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ completed })
            });

            if (!response.ok) {
                throw new Error('Update failed');
            }

            return response.json();
        },

        onMutate: async ({ id, completed }) => {
            await queryClient.cancelQueries({
                queryKey: ['tasks']
            });

            const previousTasks =
                queryClient.getQueryData(['tasks']);

            queryClient.setQueryData(
                ['tasks'],
                previous =>
                    previous?.map(task =>
                        task.id === id
                            ? { ...task, completed }
                            : task
                    )
            );

            return { previousTasks };
        },

        onError: (_error, _variables, context) => {
            queryClient.setQueryData(
                ['tasks'],
                context?.previousTasks
            );
        },

        onSettled: () => {
            queryClient.invalidateQueries({
                queryKey: ['tasks']
            });
        }
    });
}
```

Usage:

```javascript
function TaskItem({ task }) {
    const updateTask = useUpdateTask();

    return (
        <button
            onClick={() =>
                updateTask.mutate({
                    id: task.id,
                    completed: !task.completed
                })
            }
        >
            {task.completed ? 'Completed' : 'Complete'}
        </button>
    );
}
```

### **Approach 3: Use **`useOptimistic`

React also provides the `useOptimistic` Hook for optimistic UI state.

```javascript
import React, { useOptimistic, useState } from 'react';

function TaskList({ initialTasks }) {
    const [tasks, setTasks] = useState(initialTasks);

    const [optimisticTasks, updateOptimisticTasks] =
        useOptimistic(
            tasks,
            (currentTasks, updatedTask) =>
                currentTasks.map(task =>
                    task.id === updatedTask.id
                        ? { ...task, ...updatedTask }
                        : task
                )
        );

    async function updateTask(id, completed) {
        updateOptimisticTasks({ id, completed });

        try {
            const response = await fetch(`/api/tasks/${id}`, {
                method: 'PATCH',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify({ completed })
            });

            if (!response.ok) {
                throw new Error('Update failed');
            }

            const updatedTask = await response.json();

            setTasks(previous =>
                previous.map(task =>
                    task.id === id ? updatedTask : task
                )
            );
        } catch (error) {
            console.error(error);
            // When the Action finishes, the optimistic state
            // falls back to the underlying tasks state.
        }
    }

    return (
        <div>
            {optimisticTasks.map(task => (
                <button
                    key={task.id}
                    onClick={() => updateTask(
                        task.id,
                        !task.completed
                    )}
                >
                    {task.title}: {task.completed ? 'Done' : 'Pending'}
                </button>
            ))}
        </div>
    );
}
```

`useOptimistic` is designed to work within React Actions or transitions. In a production component, call the asynchronous update through an appropriate Action/transition so the optimistic state is scoped correctly.

### **Important interview question: What if two requests update the same record?**

Consider:

```plaintext
Request A: Mark task completed
Request B: Mark task incomplete

Request B succeeds
Request A fails later
```

A naive snapshot rollback from request A might overwrite the newer state from request B.

Possible solutions:

1. Serialize mutations per record.
2. Use mutation IDs and ignore stale responses.
3. Use server-side record versions.
4. Reconcile with the latest server response.
5. Invalidate and refetch after conflicting mutations.

For example, use a version field:

```javascript
{
    id: 101,
    completed: true,
    version: 8
}
```

The server can reject updates based on an outdated version using optimistic concurrency control.

### **Optimistic UI best practices**

| Concern           | Solution                        |
| ----------------- | ------------------------------- |
| API failure       | Rollback                        |
| Multiple updates  | Mutation IDs or serialization   |
| Stale response    | Version checking                |
| Duplicate request | Idempotency key                 |
| Server conflict   | Refetch and reconcile           |
| Loading feedback  | Pending state                   |
| Network offline   | Queue or retry when appropriate |

**Interview takeaway:** Optimistic updates improve perceived responsiveness, but correct rollback and reconciliation become difficult when multiple mutations overlap. Always consider concurrent updates, not just a single API failure.

## **5. Design a real-time notification system using React, WebSockets, Redis, and Kafka**

### **Real-world scenario**

Imagine an enterprise application where users receive notifications for:

- New customer registrations.
- Payment status changes.
- Account activity.
- Approval requests.
- System alerts.
- Important announcements.

Requirements:

1. Notifications should arrive in real time.
2. Offline users should receive missed notifications after reconnecting.
3. Notifications should be user-specific.
4. Users can mark notifications as read.
5. Duplicate notifications should be avoided.
6. The system should support millions of users.

### **Step 1: Overall architecture**

**Business services**

Payment · Customer · Order · Approval

**Apache Kafka**

Durable notification events

**Notification service**

Validation · Preferences · User routing

**Database**

Persistent notification history

**Redis**

Pub/Sub · Presence · Cache

**WebSocket gateway**

Manage active user connections

**React notification center**

Bell icon · Unread count · Notification list

### **Step 2: Understand the responsibility of each technology**

| Technology           | Responsibility                                   |
| -------------------- | ------------------------------------------------ |
| React                | Notification UI                                  |
| WebSocket            | Real-time communication                          |
| Kafka                | Durable event streaming                          |
| Redis Pub/Sub        | Distribute live events between gateway instances |
| Redis cache          | Cache presence and frequently accessed data      |
| Database             | Persist notification history and read status     |
| Notification service | Business rules and notification creation         |

**Important distinction:** Redis Pub/Sub is not a durable message queue. If a subscriber is disconnected, it can miss published messages. Kafka and persistent storage provide recovery capabilities.

### **Step 3: Backend produces notification events**

Suppose a payment service publishes an event.

Example Kafka event:

```javascript
{
    eventId: 'evt-1001',
    eventType: 'PAYMENT_SUCCESS',
    userId: 'user-101',
    payload: {
        paymentId: 'PAY-5001',
        amount: 5000,
        currency: 'INR'
    },
    createdAt: '2026-12-28T10:00:00Z'
}
```

The payment service publishes this event to a Kafka topic:

```plaintext
notification-events
```

A notification consumer subscribes to this topic.

### **Step 4: Notification service processes events**

The notification service:

1. Consumes the Kafka event.
2. Validates the event.
3. Checks user notification preferences.
4. Creates a persistent notification record.
5. Publishes a live notification event to Redis.

Example notification record:

```javascript
{
    id: 'notification-1001',
    eventId: 'evt-1001',
    userId: 'user-101',
    title: 'Payment successful',
    message: 'Your payment was completed successfully.',
    read: false,
    createdAt: '2026-12-28T10:00:00Z'
}
```

Use a database with an appropriate index on:

```plaintext
(userId, createdAt)
```

For unread notifications, an index involving `userId` and `read` can also help, depending on the database and query patterns.

### **Step 5: Redis distributes live notifications**

Suppose there are three WebSocket gateway servers.

**Redis Pub/Sub**

**Gateway 1**

Users A, B

**Gateway 2**

Users C, D

**Gateway 3**

Users E, F

Each gateway delivers a notification only to the authenticated user's connection.

A possible Redis channel convention:

```plaintext
notifications:user-101
```

The notification service publishes:

```javascript
{
    id: 'notification-1001',
    userId: 'user-101',
    title: 'Payment successful',
    read: false
}
```

The gateway handling `user-101` forwards the event to that user's WebSocket connection.

For large systems, avoid creating excessive Redis channels without considering subscription overhead. A shared channel per gateway or a broker-backed routing strategy may be more appropriate.

### **Step 6: WebSocket gateway**

Simplified Node.js example using the `ws` package:

```javascript
import WebSocket, { WebSocketServer } from 'ws';

const wss = new WebSocketServer({
    port: 8080
});

const userConnections = new Map();

wss.on('connection', (socket, request) => {
    // Authentication must happen before associating
    // a socket with a user.
    const userId = authenticateConnection(request);

    if (!userId) {
        socket.close(1008, 'Unauthorized');
        return;
    }

    if (!userConnections.has(userId)) {
        userConnections.set(userId, new Set());
    }

    const connections = userConnections.get(userId);

    connections.add(socket);

    socket.on('close', () => {
        connections.delete(socket);

        if (connections.size === 0) {
            userConnections.delete(userId);
        }
    });
});

function sendNotification(userId, notification) {
    const connections = userConnections.get(userId);

    if (!connections) return;

    for (const socket of connections) {
        if (socket.readyState === WebSocket.OPEN) {
            socket.send(JSON.stringify(notification));
        }
    }
}
```

This example shows connection routing inside one process. In a distributed deployment, each gateway also subscribes to its relevant Redis messages and routes them to its local sockets.

The `authenticateConnection` function is intentionally abstract: authentication should validate a secure session or token rather than trusting a user ID supplied by the browser.

### **Step 7: React notification component**

```javascript
import React, { useEffect, useState } from 'react';

function NotificationCenter() {
    const [notifications, setNotifications] = useState([]);

    useEffect(() => {
        const socket = new WebSocket(
            'wss://example.com/notifications'
        );

        socket.onmessage = event => {
            const notification = JSON.parse(event.data);

            setNotifications(previous => {
                if (
                    previous.some(
                        item => item.id === notification.id
                    )
                ) {
                    return previous;
                }

                return [notification, ...previous];
            });
        };

        return () => {
            socket.close();
        };
    }, []);

    const unreadCount = notifications.filter(
        notification => !notification.read
    ).length;

    return (
        <div>
            <button>
                Notifications ({unreadCount})
            </button>

            <ul>
                {notifications.map(notification => (
                    <li key={notification.id}>
                        <strong>{notification.title}</strong>
                        <p>{notification.message}</p>
                    </li>
                ))}
            </ul>
        </div>
    );
}

export default NotificationCenter;
```

This demonstrates live delivery, but it is not yet a complete notification center. A production application must also fetch notification history, support reconnecting, and synchronize read status with the backend.

### **Step 8: Implement mark-as-read functionality**

Frontend:

```javascript
async function markAsRead(notificationId) {
    const response = await fetch(
        `/api/notifications/${notificationId}/read`,
        {
            method: 'PATCH'
        }
    );

    if (!response.ok) {
        throw new Error('Unable to update notification');
    }
}
```

Backend responsibilities:

- Authenticate the user.
- Verify notification ownership.
- Update the persistent read status.
- Return the updated notification.
- Keep unread counts consistent.

Never rely on the frontend alone to enforce notification ownership.

### **Step 9: Recover notifications after disconnection**

This is an important senior-level requirement.

Example:

```plaintext
10:00 - User connected
10:01 - Notification A received
10:02 - User disconnected
10:03 - Notification B created
10:04 - Notification C created
10:05 - User reconnects
```

The client must receive B and C after reconnecting.

**Solution: Persistent notification history.**

On reconnect:

```http
GET /api/notifications?after=notification-1001
```

The backend returns the missing notifications.

For reliable pagination, use an opaque cursor or a stable ordered sequence rather than relying on timestamps alone.

The flow becomes:

1. Authenticate the WebSocket connection.
2. Fetch notifications after the last acknowledged cursor.
3. Deliver missed notifications.
4. Establish or confirm live subscription.
5. Continue receiving live events.
6. Deduplicate by notification ID.

The backend should coordinate the history fetch and live subscription so an event arriving during reconnect cannot fall between the two operations.

### **Step 10: Handle duplicate notifications**

Kafka consumers can process an event more than once, particularly when a consumer restarts around an acknowledgment boundary.

Use an idempotency strategy.

For example, enforce a unique database constraint on:

```plaintext
(eventId, userId)
```

Before creating a notification, check whether that event has already been processed for that user.

A robust approach is a transactional outbox:

1. Business transaction records the business change and an outbox event together.
2. An outbox publisher sends the event to Kafka.
3. The notification consumer creates the notification idempotently.
4. Kafka offset is committed after successful processing.

This reduces the risk of losing events between a database transaction and event publication.

### **Step 11: Production failure scenarios**

| Scenario                      | Solution                                                             |
| ----------------------------- | -------------------------------------------------------------------- |
| WebSocket disconnected        | Reconnect with backoff and jitter                                    |
| User offline                  | Persistent notification history                                      |
| Duplicate Kafka event         | Idempotency key                                                      |
| Redis unavailable             | Reconnect and rebuild subscriptions; recover from persistent history |
| Gateway restart               | Reconnect client and replay missed notifications                     |
| Large notification volume     | Pagination and batching                                              |
| Too many unread notifications | Server-side unread count                                             |
| Unauthorized connection       | Authenticate and authorize each session                              |
| Read status conflict          | Server-side reconciliation                                           |
| Kafka consumer failure        | Retry, dead-letter topic, monitoring                                 |

### **Step 12: Scaling considerations**

For a large deployment:

- Run multiple Kafka partitions and consumer instances.
- Use user ID as a partition key when per-user event ordering is important.
- Scale WebSocket gateways horizontally.
- Use Redis for cross-gateway event distribution and presence where appropriate.
- Persist notification history independently of WebSocket delivery.
- Use bounded per-connection outbound queues.
- Disconnect or resynchronize slow clients rather than allowing unlimited memory growth.
- Monitor consumer lag, delivery latency, reconnect rates, and failed notifications.

**Important architecture distinction:**

Kafka is the durable event pipeline. Redis Pub/Sub is a live distribution mechanism. The database is the notification history. WebSockets deliver events to currently connected browsers.

These responsibilities should not be confused.

