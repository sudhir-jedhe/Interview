# **5 Advanced JavaScript & React Interview Challenges**

These questions cover recursion, immutable updates, data structures, React rendering optimization, and real-time application architecture.

## **1. How would you implement a custom **`flat()`** method that supports arbitrary nesting depth?**

### **Problem**

Implement a custom `flat()` method that:

- Flattens nested arrays.
- Supports arbitrary nesting depth.
- Supports a specified depth.
- Does not modify the original array.
- Preserves the order of elements.
- Skips empty slots, like native `flat()`.

### **Solution 1: Recursive approach**

```javascript
function customFlat(array, depth = 1) {
    const result = [];

    function flatten(items, currentDepth) {
        for (let i = 0; i < items.length; i++) {
            // Skip sparse-array holes
            if (!(i in items)) continue;

            const value = items[i];

            if (
                Array.isArray(value) &&
                currentDepth > 0
            ) {
                flatten(value, currentDepth - 1);
            } else {
                result.push(value);
            }
        }
    }

    flatten(array, depth);

    return result;
}
```

### **Example 1: Default depth**

```javascript
const arr = [1, [2, [3, [4]]]];

console.log(customFlat(arr));
// [1, 2, [3, [4]]]
```

### **Example 2: Depth 2**

```javascript
const arr = [1, [2, [3, [4]]]];

console.log(customFlat(arr, 2));
// [1, 2, 3, [4]]
```

### **Example 3: Infinite depth**

```javascript
const arr = [1, [2, [3, [4, [5]]]]];

console.log(customFlat(arr, Infinity));
// [1, 2, 3, 4, 5]
```

### **Example 4: Sparse array**

```javascript
const arr = [1, , [2, , 3]];

console.log(customFlat(arr, Infinity));
// [1, 2, 3]
```

### **Dry run**

Input:

```javascript
[1, [2, [3, 4]]]
```

Depth = 2.

| Value       | Current depth | Action  |
| ----------- | ------------- | ------- |
| 1           | 2             | Push 1  |
| [2, [3, 4]] | 2             | Flatten |
| 2           | 1             | Push 2  |
| [3, 4]      | 1             | Flatten |
| 3           | 0             | Push 3  |
| 4           | 0             | Push 4  |

Result:

```javascript
[1, 2, 3, 4]
```

### **Solution 2: Iterative approach**

Recursion can cause a stack overflow for extremely deeply nested arrays. An iterative approach avoids recursive function calls.

```javascript
function customFlatIterative(array, depth = 1) {
    const result = [];
    const stack = [];

    for (let i = array.length - 1; i >= 0; i--) {
        if (i in array) {
            stack.push({
                value: array[i],
                depth
            });
        }
    }

    while (stack.length > 0) {
        const { value, depth } = stack.pop();

        if (Array.isArray(value) && depth > 0) {
            for (let i = value.length - 1; i >= 0; i--) {
                if (i in value) {
                    stack.push({
                        value: value[i],
                        depth: depth - 1
                    });
                }
            }
        } else {
            result.push(value);
        }
    }

    return result;
}
```

### **Comparison**

| Approach  | Time | Auxiliary space                       |
| --------- | ---- | ------------------------------------- |
| Recursive | O(n) | O(d) call stack, excluding output     |
| Iterative | O(n) | O(n) explicit stack, excluding output |

Here, `n` is the total number of visited elements and `d` is maximum nesting depth.

**Senior-level edge case:** Native `flat()` also handles array-like objects and uses array species construction. These implementations focus on ordinary arrays and do not reproduce every specification detail.

## **2. How would you update a deeply nested object without using **`structuredClone()`**?**

### **Problem**

Suppose we have this object:

```javascript
const state = {
    user: {
        profile: {
            name: 'Alice',
            address: {
                city: 'Pune',
                country: 'India'
            }
        }
    }
};
```

Requirement: Update only the city without modifying the original object.

Expected result:

```javascript
{
    user: {
        profile: {
            name: 'Alice',
            address: {
                city: 'Mumbai',
                country: 'India'
            }
        }
    }
}
```

### **Solution 1: Manual spread operator**

```javascript
const updatedState = {
    ...state,
    user: {
        ...state.user,
        profile: {
            ...state.user.profile,
            address: {
                ...state.user.profile.address,
                city: 'Mumbai'
            }
        }
    }
};
```

### **Verify references**

```javascript
console.log(state.user.profile.address.city);
// Pune

console.log(updatedState.user.profile.address.city);
// Mumbai

console.log(state === updatedState);
// false

console.log(state.user === updatedState.user);
// false

console.log(
    state.user.profile.address ===
    updatedState.user.profile.address
);
// false
```

Unchanged branches can retain their references:

```javascript
console.log(
    state.user.profile.address.country ===
    updatedState.user.profile.address.country
);
// true
```

### **Solution 2: Generic immutable update using a path**

Instead of manually writing spread operators for every nested property, create a reusable function.

```javascript
function updateNestedObject(object, path, value) {
    if (path.length === 0) {
        return value;
    }

    const [key, ...remainingPath] = path;

    if (
        object === null ||
        typeof object !== 'object'
    ) {
        throw new TypeError('Invalid object path');
    }

    return {
        ...object,
        [key]: updateNestedObject(
            object[key],
            remainingPath,
            value
        )
    };
}
```

Usage:

```javascript
const updatedState = updateNestedObject(
    state,
    ['user', 'profile', 'address', 'city'],
    'Mumbai'
);

console.log(updatedState.user.profile.address.city);
// Mumbai

console.log(state.user.profile.address.city);
// Pune
```

This simple version handles ordinary objects. It does not preserve special object types, descriptors, or array-specific behavior.

### **Solution 3: Updating a nested array**

Original:

```javascript
const state = {
    users: [
        { id: 1, name: 'Alice' },
        { id: 2, name: 'Bob' }
    ]
};
```

Update Bob:

```javascript
const updatedState = {
    ...state,
    users: state.users.map(user =>
        user.id === 2
            ? { ...user, name: 'Robert' }
            : user
    )
};
```

### **React example**

```javascript
const [state, setState] = useState(initialState);

function updateCity() {
    setState(previous =>
        updateNestedObject(
            previous,
            ['user', 'profile', 'address', 'city'],
            'Mumbai'
        )
    );
}
```

### **Important concept: Structural sharing**

**Original object**

user → profile → address → Pune

**Updated object**

New user → New profile → New address → Mumbai

Only the changed path is copied. Unchanged branches can be shared.

**Interview takeaway:** Deep cloning everything is often unnecessary. Copy only the objects along the path being changed.

## **3. How would you implement an LRU cache using **`Map`**?**

### **Problem**

An LRU (Least Recently Used) cache stores a limited number of items.

When the cache reaches its capacity:

- Accessing an item makes it recently used.
- Updating an item makes it recently used.
- Adding a new item beyond capacity removes the least recently used item.

### **Example**

Cache capacity = 3.

| Operation  | Cache order (oldest → newest) |
| ---------- | ----------------------------- |
| set(A, 10) | A                             |
| set(B, 20) | A, B                          |
| set(C, 30) | A, B, C                       |
| get(A)     | B, C, A                       |
| set(D, 40) | C, A, D                       |

When D is inserted, B is removed because it is the least recently used.

### **Solution using Map**

JavaScript `Map` preserves insertion order, which makes it suitable for this implementation.

```javascript
class LRUCache {
    constructor(capacity) {
        if (!Number.isInteger(capacity) || capacity <= 0) {
            throw new RangeError(
                'Capacity must be a positive integer'
            );
        }

        this.capacity = capacity;
        this.cache = new Map();
    }

    get(key) {
        if (!this.cache.has(key)) {
            return -1;
        }

        const value = this.cache.get(key);

        // Move recently accessed key to the end.
        this.cache.delete(key);
        this.cache.set(key, value);

        return value;
    }

    put(key, value) {
        // Remove existing key before reinserting.
        if (this.cache.has(key)) {
            this.cache.delete(key);
        }

        this.cache.set(key, value);

        // Remove least recently used key.
        if (this.cache.size > this.capacity) {
            const oldestKey = this.cache.keys().next().value;

            this.cache.delete(oldestKey);
        }
    }

    display() {
        return [...this.cache.entries()];
    }
}
```

### **Testing**

```javascript
const cache = new LRUCache(3);

cache.put('A', 10);
cache.put('B', 20);
cache.put('C', 30);

console.log(cache.display());
// [['A', 10], ['B', 20], ['C', 30]]

console.log(cache.get('A'));
// 10

console.log(cache.display());
// [['B', 20], ['C', 30], ['A', 10]]

cache.put('D', 40);

console.log(cache.display());
// [['C', 30], ['A', 10], ['D', 40]]

console.log(cache.get('B'));
// -1
```

### **How does it work?**

The important operation is:

```javascript
this.cache.delete(key);
this.cache.set(key, value);
```

Deleting and reinserting an existing key moves it to the newest position in the Map's insertion order.

For eviction:

```javascript
const oldestKey = this.cache.keys().next().value;
```

The first key is the least recently used one.

### **Complexity**

| Operation | Average time complexity |
| --------- | ----------------------- |
| get       | O(1)                    |
| put       | O(1)                    |
| Eviction  | O(1)                    |
| Display   | O(n)                    |

JavaScript `Map` provides average sublinear access; O(1) is the usual interview assumption.

### **Alternative: Doubly linked list + Hash Map**

For a lower-level implementation or an interview requiring explicit data structures:

- Hash Map stores key → node.
- Doubly linked list maintains usage order.
- Head represents least recently used.
- Tail represents most recently used.

[When Memory is Limited: The Story of LRU vs LFU Cache | by Patilpriti | Mar, 2026 | Medium](https://images.openai.com/static-rsc-4/OMwdiWozCz1O48I2FPYvfJLid_dmXChAEVrWf7sUyvOKkethBC5U2qcNUCRnxGujam-754pvIUuUjUBfbpvD07QCtPCd8_GpRlYpJZoJoO4IBWpBevoGqXJsEuS17EdHSoQxXYAhp8INC1G0INJnFDZbPIvvgYK5q5wl5El3D4o?purpose=inline)

[medium.com](https://medium.com/%40patilpriti1930/when-memory-is-limited-the-story-of-lru-vs-lfu-cache-a9a526cc4f7d?utm_source=chatgpt.com)

This approach gives O(1) average lookup, insertion, deletion, and eviction.

**Senior interview takeaway:** `Map` provides a concise LRU implementation. A hash map plus doubly linked list demonstrates how LRU works internally.

## **4. How would you prevent unnecessary React row re-renders when one customer changes?**

### **Problem**

Suppose a React table displays 10,000 customers.

When customer ID 500 changes, ideally:

- Customer 500's row should update.
- Other customer rows should not re-render unnecessarily.
- The list should maintain stable keys.
- State updates should remain predictable.

### **Approach 1: React.memo and useCallback**

A basic implementation:

```javascript
import React, { memo, useCallback, useState } from 'react';

const UserRow = memo(function UserRow({ user, onToggle }) {
    console.log('Rendering:', user.id);

    return (
        <div>
            <span>{user.name}</span>

            <button onClick={() => onToggle(user.id)}>
                {user.active ? 'Active' : 'Inactive'}
            </button>
        </div>
    );
});

function UserList({ initialUsers }) {
    const [users, setUsers] = useState(initialUsers);

    const toggleUser = useCallback((id) => {
        setUsers(previous =>
            previous.map(user =>
                user.id === id
                    ? { ...user, active: !user.active }
                    : user
            )
        );
    }, []);

    return (
        <div>
            {users.map(user => (
                <UserRow
                    key={user.id}
                    user={user}
                    onToggle={toggleUser}
                />
            ))}
        </div>
    );
}
```

### **Why does this work?**

When the state changes:

```javascript
setUsers(previous =>
    previous.map(user =>
        user.id === id
            ? { ...user, active: !user.active }
            : user
    )
);
```

Only the matching object gets a new reference.

For unchanged users:

```javascript
previousUser === updatedUser
// true
```

For the changed user:

```javascript
previousUser === updatedUser
// false
```

`React.memo` compares props shallowly. Since the unchanged rows receive the same `user` reference and the same `onToggle` reference, they can skip rendering.

Important

`React.memo` is effective here because unchanged objects retain their references.

### **Approach 2: Virtualization**

For large tables, combine memoization with virtualization.

```javascript
import { FixedSizeList } from 'react-window';

const Row = memo(({ index, style, data }) => {
    const user = data[index];

    return (
        <div style={style}>
            {user.name}
        </div>
    );
});
```

This reduces the number of mounted rows to approximately the visible rows plus overscan.

### **Approach 3: Per-record subscriptions**

For high-frequency updates, a more advanced approach is to avoid passing one changing array or `itemData` object to every row.

Use a normalized external store where each row subscribes to its own customer record.

```javascript
function createUserStore(initialUsers) {
    const users = new Map(
        initialUsers.map(user => [user.id, user])
    );

    const listeners = new Map();

    return {
        getUser(id) {
            return users.get(id);
        },

        subscribe(id, listener) {
            if (!listeners.has(id)) {
                listeners.set(id, new Set());
            }

            const subscribers = listeners.get(id);
            subscribers.add(listener);

            return () => {
                subscribers.delete(listener);

                if (subscribers.size === 0) {
                    listeners.delete(id);
                }
            };
        },

        updateUser(id, update) {
            const previous = users.get(id);

            if (!previous) return;

            const next = {
                ...previous,
                ...update
            };

            users.set(id, next);

            listeners.get(id)?.forEach(listener => listener());
        }
    };
}
```

A row subscribes only to its own ID:

```javascript
import React, {
    memo,
    useCallback,
    useSyncExternalStore
} from 'react';

const UserRow = memo(function UserRow({ id, store }) {
    const subscribe = useCallback(
        listener => store.subscribe(id, listener),
        [id, store]
    );

    const getSnapshot = useCallback(
        () => store.getUser(id),
        [id, store]
    );

    const user = useSyncExternalStore(
        subscribe,
        getSnapshot
    );

    if (!user) return null;

    return (
        <div>
            {user.name}
            <span>{user.active ? 'Active' : 'Inactive'}</span>
        </div>
    );
});
```

Now updating customer 500 notifies only the subscribers of customer 500.

**Important:** Keep the store instance stable, such as creating it outside the component or initializing it with `useState`. Do not create a new store on every render.

### **Comparison**

| Approach                 | Best use                                  |
| ------------------------ | ----------------------------------------- |
| React.memo               | Avoid rendering rows with unchanged props |
| useCallback              | Maintain stable callback references       |
| useMemo                  | Cache expensive calculations              |
| Virtualization           | Reduce mounted DOM elements               |
| Per-record subscriptions | High-frequency individual record updates  |

**Senior interview takeaway:** For ordinary dashboards, `React.memo` plus immutable updates is often enough. For high-frequency data, consider normalized state and record-level subscriptions.

## **5. How would you handle real-time updates to 100,000 records using WebSockets without repeatedly rebuilding the entire dataset?**

### **Real-world scenario**

Imagine a financial dashboard displaying 100,000 customer accounts.

A WebSocket continuously sends updates:

```javascript
{
    id: 500,
    balance: 25000,
    status: 'ACTIVE'
}
```

Another update arrives:

```javascript
{
    id: 800,
    balance: 45000,
    status: 'INACTIVE'
}
```

Requirements:

1. Handle thousands of incoming updates.
2. Update only the affected customer records.
3. Avoid rebuilding the complete array for every message.
4. Avoid unnecessary React re-renders.
5. Keep the UI responsive.

### **Recommended architecture**

**WebSocket server**

Incoming customer updates

**Batching layer**

Collect updates using requestAnimationFrame

**Normalized data store**

Map: customer ID → customer object

**Record-level subscriptions**

Notify only affected customer rows

**Virtualized React table**

Render visible rows only

### **Step 1: Store data using Map**

Instead of storing all customers in a single React array, use a normalized store.

```javascript
function createCustomerStore(initialCustomers) {
    const customers = new Map(
        initialCustomers.map(customer => [
            customer.id,
            customer
        ])
    );

    const listeners = new Map();

    const ids = [...customers.keys()];
    const idsListeners = new Set();

    return {
        getIds() {
            return ids;
        },

        getCustomer(id) {
            return customers.get(id);
        },

        subscribeIds(listener) {
            idsListeners.add(listener);

            return () => idsListeners.delete(listener);
        },

        subscribeCustomer(id, listener) {
            if (!listeners.has(id)) {
                listeners.set(id, new Set());
            }

            const subscribers = listeners.get(id);
            subscribers.add(listener);

            return () => {
                subscribers.delete(listener);

                if (subscribers.size === 0) {
                    listeners.delete(id);
                }
            };
        },

        updateBatch(updates) {
            const changedIds = new Set();

            for (const update of updates) {
                const previous = customers.get(update.id);

                if (!previous) continue;

                const next = {
                    ...previous,
                    ...update
                };

                customers.set(update.id, next);
                changedIds.add(update.id);
            }

            // Notify only subscribers of changed records.
            for (const id of changedIds) {
                listeners.get(id)?.forEach(listener => {
                    listener();
                });
            }
        }
    };
}
```

### **Why use Map?**

Instead of:

```javascript
users.map(user =>
    user.id === id
        ? { ...user, ...update }
        : user
);
```

We can update a particular customer directly:

```javascript
customers.set(id, updatedCustomer);
```

Map lookup and replacement are O(1) on average.

More importantly, we avoid copying an entire 100,000-element array for each update.

### **Step 2: Batch incoming WebSocket messages**

Updating React state for every incoming message can create unnecessary work.

Instead, collect incoming messages and process them together.

```javascript
function createUpdateBatcher(store) {
    let pendingUpdates = new Map();
    let frameScheduled = false;

    function flush() {
        frameScheduled = false;

        const updates = [...pendingUpdates.values()];

        pendingUpdates.clear();

        if (updates.length > 0) {
            store.updateBatch(updates);
        }
    }

    function enqueue(update) {
        // Keep the latest update for each customer.
        pendingUpdates.set(update.id, {
            ...pendingUpdates.get(update.id),
            ...update
        });

        if (!frameScheduled) {
            frameScheduled = true;

            requestAnimationFrame(flush);
        }
    }

    return { enqueue, flush };
}
```

Example:

```javascript
batcher.enqueue({
    id: 500,
    balance: 25000
});

batcher.enqueue({
    id: 500,
    status: 'ACTIVE'
});

batcher.enqueue({
    id: 800,
    balance: 45000
});
```

The batch contains only two customer updates:

```javascript
[
    {
        id: 500,
        balance: 25000,
        status: 'ACTIVE'
    },
    {
        id: 800,
        balance: 45000
    }
]
```

This reduces repeated processing of the same record.

**Important:** Merging updates like this is safe for independent field patches. If the server sends complete snapshots, deletes, or order-dependent operations, handle those semantics explicitly rather than blindly merging.

### **Step 3: Create a React hook for individual customers**

Use React's `useSyncExternalStore` to subscribe to individual records.

```javascript
import {
    useCallback,
    useSyncExternalStore
} from 'react';

function useCustomer(store, id) {
    const subscribe = useCallback(
        listener => store.subscribeCustomer(id, listener),
        [store, id]
    );

    const getSnapshot = useCallback(
        () => store.getCustomer(id),
        [store, id]
    );

    return useSyncExternalStore(
        subscribe,
        getSnapshot
    );
}
```

Why use `useSyncExternalStore()`?

It is designed to connect React components to external stores and provides consistent subscription behavior with React concurrent rendering.

Also, `getSnapshot()` must return a cached/stable value when the record has not changed. Our store does that by retaining the existing object reference.

### **Step 4: Create a customer row**

```javascript
import React, { memo } from 'react';

const CustomerRow = memo(function CustomerRow({
    id,
    store
}) {
    const customer = useCustomer(store, id);

    if (!customer) return null;

    return (
        <div className="customer-row">
            <span>{customer.id}</span>

            <span>{customer.name}</span>

            <span>{customer.balance}</span>

            <span>{customer.status}</span>
        </div>
    );
});
```

When customer 500 changes:

- Customer 500's subscriber gets notified.
- Other customer subscribers are not notified.
- Unchanged rows retain their previous customer references.

### **Step 5: Connect the WebSocket**

```javascript
import React, {
    useEffect,
    useMemo,
    useState,
    useSyncExternalStore
} from 'react';

import { FixedSizeList } from 'react-window';

function CustomerDashboard({ initialCustomers }) {
    const [store] = useState(
        () => createCustomerStore(initialCustomers)
    );

    const [search, setSearch] = useState('');

    const subscribeIds = useMemo(
        () => listener => store.subscribeIds(listener),
        [store]
    );

    const getIds = useMemo(
        () => () => store.getIds(),
        [store]
    );

    const ids = useSyncExternalStore(
        subscribeIds,
        getIds
    );

    const batcher = useMemo(
        () => createUpdateBatcher(store),
        [store]
    );

    useEffect(() => {
        const socket = new WebSocket(
            'wss://example.com/customers'
        );

        socket.onmessage = event => {
            const update = JSON.parse(event.data);

            batcher.enqueue(update);
        };

        return () => {
            socket.close();

            // Process any updates still waiting.
            batcher.flush();
        };
    }, [batcher]);

    const filteredIds = useMemo(() => {
        const query = search.trim().toLowerCase();

        if (!query) return ids;

        return ids.filter(id => {
            const customer = store.getCustomer(id);

            return (
                String(id).includes(query) ||
                customer?.name.toLowerCase().includes(query)
            );
        });
    }, [ids, search, store]);

    const Row = ({ index, style }) => (
        <div style={style}>
            <CustomerRow
                id={filteredIds[index]}
                store={store}
            />
        </div>
    );

    return (
        <div>
            <h2>Live Customer Dashboard</h2>

            <input
                value={search}
                onChange={event => setSearch(event.target.value)}
                placeholder="Search customers"
            />

            <p>
                Customers: {filteredIds.length}
            </p>

            <FixedSizeList
                height={500}
                width="100%"
                itemCount={filteredIds.length}
                itemSize={50}
                itemKey={(index) => filteredIds[index]}
            >
                {Row}
            </FixedSizeList>
        </div>
    );
}
```

This is a simplified architectural example. A production implementation should also handle connection errors, reconnection, message validation, ordering, deletion, and search-index maintenance.

### **Step 6: Important production optimizations**

| Problem                        | Recommended solution               |
| ------------------------------ | ---------------------------------- |
| Too many WebSocket messages    | Batch updates                      |
| Same record updated repeatedly | Coalesce by ID                     |
| Unnecessary row renders        | Per-record subscriptions           |
| Too many DOM elements          | Virtualization                     |
| Expensive search               | Search index or server-side search |
| Lost connection                | Reconnection and resynchronization |
| Out-of-order messages          | Sequence numbers or versions       |
| Excessive incoming traffic     | Backpressure and bounded queues    |

### **Important: Handling out-of-order updates**

Suppose the server sends:

```javascript
{
    id: 500,
    version: 12,
    balance: 30000
}
```

Then an older update arrives:

```javascript
{
    id: 500,
    version: 11,
    balance: 25000
}
```

Without version checking, the old update could overwrite the newer balance.

One solution:

```javascript
function applyVersionedUpdate(previous, update) {
    if (update.version <= previous.version) {
        return previous;
    }

    return {
        ...previous,
        ...update
    };
}
```

In a production store, perform this check before replacing the record.

### **Complexity comparison**

| Strategy                         | Update cost                       |
| -------------------------------- | --------------------------------- |
| Array `.map()` for every message | O(n) per message                  |
| Map lookup and replacement       | O(1) average per record           |
| Batch of k Map updates           | O(k) average                      |
| Per-record notification          | O(subscribers of changed records) |
| Virtualized rendering            | O(visible rows + overscan)        |

The Map approach avoids rebuilding the entire dataset. It does not eliminate the cost of rendering affected components or maintaining search indexes.

