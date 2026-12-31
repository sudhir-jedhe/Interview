Here is your code and explanation in Markdown format:

```javascript
// Create an object to track listeners associated with event names
Array.prototype.listeners = {};

// To add/assign a new event with listener
Array.prototype.addListener = function(name, callback) {
  // If no listeners are present for this event, create a new array for listeners
  if (!this.listeners[name]) {
    this.listeners[name] = [];
  }
  // Add the callback to the listeners array for the event
  this.listeners[name].push(callback);
};

// Method to push new items into the array and trigger the event
Array.prototype.pushWithEvent = function(event, args) {
  // Add the new values to the array
  this.push(...args);
  
  // Trigger the specified event
  this.triggerEvent(event, args);
};

// Method to pop the last item from the array and trigger the event
Array.prototype.popWithEvent = function(event) {
  // Remove the last element
  const element = this.pop();
  
  // Trigger the specified event for the removed element
  this.triggerEvent(event, element);
};

// Helper function to trigger all the callbacks for a specified event
Array.prototype.triggerEvent = function(eventName, elements) {
  // If listeners exist for the event, invoke all callbacks
  if (this.listeners[eventName]) {
    this.listeners[eventName].forEach(callback =>
      callback(eventName, elements, this)
    );
  }
};

// Method to remove a specific listener from an event
Array.prototype.removeListener = function(eventName, callback) {
  // If event listeners exist
  if (this.listeners[eventName]) {
    // Filter out the specific callback
    this.listeners[eventName] = this.listeners[eventName].filter((e) => e !== callback);
  }
};

// Sample usage:

// Initialize an empty array
const arr = [];

// Define listener callbacks
const onAdd = (eventName, items, Array) => {
  console.log('items were added', items);
};

const onAddAgain = (eventName, items, Array) => {
  console.log('items were added again', items);
};

// Add event listeners
arr.addListener('add', onAdd);
arr.addListener('add', onAddAgain);
arr.addListener('remove', (eventName, item, Array) => {
  console.log(item, ' was removed');
});

// Push new items to the array and trigger the 'add' event
arr.pushWithEvent('add', [1, 2, 3, 'a', 'b']);

// Remove the second 'add' listener
arr.removeListener('add', onAddAgain);

// Push more items to the array and trigger the 'add' event
arr.pushWithEvent('add', [4, 5]);

// Pop an item from the array and trigger the 'remove' event
arr.popWithEvent('remove');

// Output the final array
console.log(arr);
```

### Explanation

1. **Custom Array Methods**:
    - **`addListener(name, callback)`**: Adds a callback to the event listeners for the specified event name.
    - **`pushWithEvent(event, args)`**: Pushes elements into the array and triggers an event (e.g., `add`).
    - **`popWithEvent(event)`**: Pops the last element from the array and triggers the event (e.g., `remove`).
    - **`triggerEvent(eventName, elements)`**: Triggers all the registered callbacks for the given event name, passing the relevant data.
    - **`removeListener(eventName, callback)`**: Removes the specific listener (callback) for a given event.

2. **Listener Management**:
    - The `listeners` object is used to track which callbacks are associated with each event name.
    - You can add multiple listeners for the same event (e.g., `add`), and they will be triggered in the order they were added.
    - You can also remove specific listeners using `removeListener`.

3. **Event Handling**:
    - When items are added (`pushWithEvent`), the `add` event is triggered.
    - When items are removed (`popWithEvent`), the `remove` event is triggered.

4. **Removing Listeners**:
    - You can remove specific listeners by calling `removeListener`. In the example, the second listener `onAddAgain` is removed before the second `pushWithEvent` call.

### Example Input

```javascript
const arr = [];

const onAdd = (eventName, items, Array) => {
  console.log('items were added', items);
}

const onAddAgain = (eventName, items, Array) => {
  console.log('items were added again', items);
}

arr.addListener('add', onAdd);
arr.addListener('add', onAddAgain);
arr.addListener('remove', (eventName, item, Array) => {
  console.log(item, ' was removed');
});

arr.pushWithEvent('add', [1, 2, 3, 'a', 'b']);
arr.removeListener('add', onAddAgain); // removes the second listener
arr.pushWithEvent('add', [4, 5]);
arr.popWithEvent('remove');

console.log(arr);
```

### Example Output

```bash
items were added [1, 2, 3, "a", "b"]
items were added again [1, 2, 3, "a", "b"]
items were added [4, 5]
5  was removed
[1, 2, 3, "a", "b", 4]
```

### Breakdown of Output

1. **First `pushWithEvent('add', [1, 2, 3, 'a', 'b'])`**:
    - Both listeners for the `add` event are triggered:
      - `onAdd` prints: `items were added [1, 2, 3, "a", "b"]`.
      - `onAddAgain` prints: `items were added again [1, 2, 3, "a", "b"]`.

2. **Removing the second listener** (`removeListener('add', onAddAgain)`):
    - The second listener (`onAddAgain`) is removed, so it won't be triggered in future events.

3. **Second `pushWithEvent('add', [4, 5])`**:
    - Only the first listener (`onAdd`) is triggered:
      - `items were added [4, 5]`.

4. **`popWithEvent('remove')`**:
    - The last item (`5`) is removed, and the `remove` event is triggered:
      - `5 was removed`.

5. **Final `console.log(arr)`**:
    - The final array after all operations is: `[1, 2, 3, "a", "b", 4]`.

This solution allows you to add, remove, and manage listeners for custom events on arrays and also triggers those events when certain actions like `push` or `pop` occur.

# **Array with Event Listeners – Senior JavaScript Interview Review**

Your implementation demonstrates a useful JavaScript concept: **event-driven programming**, where an action on an array triggers registered callback functions.

For example:

- When an item is added, trigger an `add` event.
- When an item is removed, trigger a `remove` event.
- Multiple listeners can subscribe to the same event.
- A listener can unsubscribe when it is no longer needed.

However, there are some important design problems in the current implementation. In particular, **storing listeners on **`Array.prototype`** is unsafe**.

## **1. Understand how the current implementation works**

The execution flow is:

**Register listeners**

addListener("add", callback)

**Modify array**

pushWithEvent() or popWithEvent()

**Trigger event**

triggerEvent(eventName, data)

**Execute registered callbacks**

All listeners receive event data

**Remove listener when required**

removeListener(eventName, callback)

## **2. Problems in the existing implementation**

### **Problem 1: Shared listeners across all arrays**

Your code:

```javascript
Array.prototype.listeners = {};
```

Consider:

```javascript
const arr1 = [];
const arr2 = [];

arr1.addListener("add", () => {
    console.log("Array 1 listener");
});

arr2.pushWithEvent("add", [10]);
```

The listener registered through `arr1` can also be triggered through `arr2`.

**Why?**

Both arrays access the same inherited `listeners` object through `Array.prototype`.

This violates the expected behavior: each array should manage its own listeners.

### **Problem 2: Modifying Array.prototype**

Your code adds custom methods directly to the global array prototype:

```javascript
Array.prototype.addListener = function() {};
Array.prototype.pushWithEvent = function() {};
```

Potential problems:

- Every array inherits these methods.
- Other libraries may define conflicting methods.
- Prototype enumeration and debugging become less predictable.
- It changes a built-in global object.

For application code, prefer a separate class or composition.

### **Problem 3: No validation of callbacks**

Currently:

```javascript
arr.addListener("add", "not a function");
```

This registers an invalid listener and later causes an error when the event is triggered.

Validate callback types when registering.

### **Problem 4: Removing listeners leaves empty event entries**

After removing the last listener, the event name remains in the `listeners` object with an empty array.

Better to delete the event entry when no listeners remain.

### **Problem 5: Listener exceptions**

If one callback throws an error, subsequent callbacks will not execute with the current `forEach()` implementation.

Decide whether your event system should stop immediately or isolate listener errors.

## **3. Recommended approach: Use a class with encapsulated listeners**

Instead of modifying `Array.prototype`, create a separate class that manages both array data and event listeners.

This provides:

- Independent listeners for each instance.
- No global prototype modification.
- Callback validation.
- Listener removal.
- An unsubscribe function.
- Better control over event behavior.

### **Improved implementation**

```javascript

class EventedArray {
    #items = [];
    #listeners = new Map();

    constructor(initialItems = []) {
        this.#items = [...initialItems];
    }

    get length() {
        return this.#items.length;
    }

    toArray() {
        return [...this.#items];
    }

    // Register an event listener
    on(eventName, callback) {
        if (typeof callback !== "function") {
            throw new TypeError("Callback must be a function");
        }

        if (!this.#listeners.has(eventName)) {
            this.#listeners.set(eventName, new Set());
        }

        const listeners = this.#listeners.get(eventName);
        listeners.add(callback);

        // Return an unsubscribe function
        return () => this.off(eventName, callback);
    }

    // Remove a specific listener
    off(eventName, callback) {
        const listeners = this.#listeners.get(eventName);

        if (!listeners) return;

        listeners.delete(callback);

        if (listeners.size === 0) {
            this.#listeners.delete(eventName);
        }
    }

    // Trigger registered listeners
    emit(eventName, payload) {
        const listeners = this.#listeners.get(eventName);

        if (!listeners) return;

        // Snapshot avoids changes to the Set affecting
        // the current dispatch
        for (const callback of [...listeners]) {
            callback(payload, this.toArray());
        }
    }

    // Add elements
    push(...items) {
        this.#items.push(...items);

        if (items.length > 0) {
            this.emit("add", items);
        }

        return this.#items.length;
    }

    // Remove the last element
    pop() {
        if (this.#items.length === 0) {
            return undefined;
        }

        const removedItem = this.#items.pop();

        this.emit("remove", removedItem);

        return removedItem;
    }

    // Clear all items
    clear() {
        if (this.#items.length === 0) return;

        const removedItems = this.#items.splice(0);

        this.emit("clear", removedItems);
    }
}

// Usage
const arr = new EventedArray();

const onAdd = (items, currentArray) => {
    console.log("Items added:", items);
    console.log("Current array:", currentArray);
};

const onRemove = (item, currentArray) => {
    console.log("Item removed:", item);
    console.log("Current array:", currentArray);
};

const unsubscribe = arr.on("add", onAdd);

arr.on("remove", onRemove);

arr.push(1, 2, 3);

// Remove the add listener
unsubscribe();

arr.push(4, 5);

arr.pop();

console.log(arr.toArray());

```

### **Expected output**

```plaintext
Items added: [1, 2, 3]
Current array: [1, 2, 3]

Item removed: 5
Current array: [1, 2, 3, 4]

[1, 2, 3, 4]
```

### **Why use **`Map`** and **`Set`**?**

| Data structure | Responsibility                                  |
| -------------- | ----------------------------------------------- |
| `Map`          | Stores event names and their listeners          |
| `Set`          | Stores unique callback functions for each event |

Example internal structure:

```javascript
Map {
    "add" => Set([callback1, callback2]),
    "remove" => Set([callback3])
}
```

A `Set` prevents registering the exact same callback reference twice.

**Why return an unsubscribe function?**

Instead of requiring the caller to remember the event name and callback:

```javascript
arr.off("add", onAdd);
```

The caller can simply do:

```javascript
const unsubscribe = arr.on("add", onAdd);

unsubscribe();
```

This pattern is especially useful in React cleanup functions.

## **4. Alternative approaches**

There are three common designs for this problem.

| Approach                 | Description                           | Recommendation                   |
| ------------------------ | ------------------------------------- | -------------------------------- |
| Extend `Array.prototype` | Add methods globally                  | Avoid                            |
| Separate class           | Encapsulate array and listeners       | Good for this exercise           |
| Composition              | Keep array and event emitter separate | Good for production architecture |

### **Alternative A: Composition with an event emitter**

Separate responsibilities:

```javascript
class EventEmitter {
    constructor() {
        this.listeners = new Map();
    }

    on(event, callback) {
        if (!this.listeners.has(event)) {
            this.listeners.set(event, new Set());
        }

        this.listeners.get(event).add(callback);

        return () => this.off(event, callback);
    }

    off(event, callback) {
        const listeners = this.listeners.get(event);

        if (!listeners) return;

        listeners.delete(callback);

        if (listeners.size === 0) {
            this.listeners.delete(event);
        }
    }

    emit(event, data) {
        const listeners = this.listeners.get(event);

        if (!listeners) return;

        [...listeners].forEach(callback => callback(data));
    }
}

class ObservableArray {
    constructor(items = []) {
        this.items = [...items];
        this.events = new EventEmitter();
    }

    on(event, callback) {
        return this.events.on(event, callback);
    }

    push(...items) {
        this.items.push(...items);
        this.events.emit("add", items);
    }

    pop() {
        if (!this.items.length) return undefined;

        const item = this.items.pop();
        this.events.emit("remove", item);

        return item;
    }
}
```

This design follows the **single responsibility principle**:

- `ObservableArray` manages array operations.
- `EventEmitter` manages subscriptions and event dispatch.

It also makes the event emitter reusable for other objects, not just arrays.

### **Alternative B: Native **`EventTarget`

JavaScript also provides a built-in event system.

```javascript
const target = new EventTarget();

target.addEventListener("add", event => {
    console.log("Added:", event.detail);
});

target.dispatchEvent(
    new CustomEvent("add", {
        detail: [1, 2, 3]
    })
);
```

This is useful when you need standard event APIs such as `addEventListener`, `removeEventListener`, and `dispatchEvent`.

Note: `CustomEvent` is available in browser environments; in Node.js, use the supported event APIs for your Node version.

## **5. Important edge cases for senior interviews**

The improved implementation handles several issues, but there are still design decisions worth discussing.

| Scenario                                          | Expected behavior / consideration                                         |
| ------------------------------------------------- | ------------------------------------------------------------------------- |
| No listeners registered                           | Do nothing                                                                |
| Same callback registered twice                    | `Set` keeps one registration                                              |
| Remove an unknown listener                        | Do nothing                                                                |
| Remove the last listener                          | Delete the event entry                                                    |
| Listener removes another listener during dispatch | Snapshot means the current dispatch still uses its original listener list |
| Listener adds another listener during dispatch    | New listener runs on the next dispatch                                    |
| Listener throws an error                          | Current implementation stops dispatching and propagates the error         |
| Listener returns a Promise                        | Current implementation does not wait for it                               |
| `pop()` on an empty array                         | Returns `undefined`; no removal event                                     |
| Multiple elements added                           | One event with all added elements                                         |

### **Handling listener errors**

If the requirement is that one listener must not prevent other listeners from executing, isolate errors:

```javascript
emit(eventName, payload) {
    const listeners = this.#listeners.get(eventName);

    if (!listeners) return;

    for (const callback of [...listeners]) {
        try {
            callback(payload, this.toArray());
        } catch (error) {
            console.error(
                `Error in ${eventName} listener:`,
                error
            );
        }
    }
}
```

For a production application, you might use a dedicated error handler instead of `console.error`.

### **Handling asynchronous listeners**

The original event system does not await asynchronous callbacks.

For example:

```javascript
arr.on("add", async items => {
    await saveToServer(items);
});
```

If you need to wait for all listeners, you can implement an asynchronous dispatcher:

```javascript
async emitAsync(eventName, payload) {
    const listeners = this.#listeners.get(eventName);

    if (!listeners) return;

    await Promise.all(
        [...listeners].map(callback =>
            callback(payload, this.toArray())
        )
    );
}
```

This waits for all returned promises, but if one rejects, the returned promise rejects too. Other listeners are not automatically cancelled.

## **6. Real-world React use case**

Imagine a React application that maintains a shopping cart.

Whenever a product is added or removed, other parts of the application may need to respond:

- Update cart count.
- Recalculate total price.
- Update a notification.
- Persist cart data.

A subscription can be connected to a React component using `useEffect`.

```javascript
import { useEffect, useState } from "react";

function CartCount({ cartEvents }) {
    const [count, setCount] = useState(0);

    useEffect(() => {
        const unsubscribe = cartEvents.on(
            "change",
            items => {
                setCount(items.length);
            }
        );

        // Cleanup subscription
        return unsubscribe;
    }, [cartEvents]);

    return <h2>Cart Items: {count}</h2>;
}
```

When the component unmounts, React runs the cleanup function and removes the subscription.

**Senior-level point:** If multiple components need the same shared state, React Context, an external store with `useSyncExternalStore`, or a state-management library may be more appropriate than building a custom event emitter.

## **7. Interview questions and answers**

1. **Why should we avoid modifying **`Array.prototype`**?**

   Because it changes a global built-in object and can cause naming conflicts, unexpected inherited properties, and interoperability issues.
2. **Why use **`Map`** instead of a plain object?**

   `Map` supports arbitrary keys, provides convenient iteration, and avoids ordinary object prototype-key concerns.
3. **Why use **`Set`** for listeners?**

   It prevents duplicate registrations of the same callback reference and provides efficient deletion.
4. **What is the Observer pattern?**

   It is a behavioral design pattern where one object notifies multiple subscribers when its state or events change.
5. **What is the difference between Observer and Pub/Sub?**

   In a simple Observer implementation, the subject typically maintains its observers directly. Pub/Sub generally uses a separate event channel or broker to decouple publishers and subscribers.
6. **What happens if a listener throws an error?**

   In the basic implementation, dispatch stops and the error propagates. Error isolation can allow other listeners to execute.
7. **How do you prevent memory leaks?**

   Unsubscribe when listeners are no longer needed, especially when components unmount or resources are disposed.
8. **How would you support one-time listeners?**

   Add a `once()` method that automatically unregisters the callback after its first invocation.
9. **How would you support asynchronous event listeners?**

   Provide an `emitAsync()` method that awaits listener promises, with an explicitly defined rejection policy.
10. **How would you test this implementation?**

    Test registration, multiple listeners, removal, duplicate registration, independent instances, callback exceptions, and empty-array operations.

## **8. Practice tasks**

Try implementing these additional requirements using the `EventedArray` class:

**Advanced coding exercises**

0/8 completed

Implement once(eventName, callback).

Implement removeAllListeners(eventName).

Implement listenerCount(eventName).

Support wildcard listeners that receive every event.

Implement emitAsync() with error handling.

Add an event history containing the last five events.

Support prependListener() to execute a listener first.

Write unit tests using Vitest or Jest.

**My recommendation for interviews:** Explain why the original `Array.prototype` approach is problematic first, then implement the class-based solution, and finally discuss event dispatch behavior, cleanup, asynchronous listeners, and memory management. That demonstrates much stronger JavaScript design understanding than simply writing callback registration methods.

# **Advanced EventEmitter – All 7 Features**

Let's extend the previous `EventEmitter` implementation with all seven requirements.

We'll keep the same architecture using:

- `Map` to store event names.
- `Set` to store unique listeners.
- `once()` for one-time subscriptions.
- `prependListener()` for execution priority.
- `"*"` as the wildcard event.
- A bounded event history.
- `emitAsync()` for asynchronous callbacks and error handling.

One design improvement: to support listener ordering and `prependListener()` while retaining duplicate prevention, we'll use arrays for listener storage rather than `Set`.

## **1. Complete implementation**

```javascript

class EventEmitter {
    #listeners = new Map();
    #history = [];
    #maxHistory = 5;

    // Register a listener
    on(eventName, callback) {
        this.#validateCallback(callback);

        const listeners = this.#getListeners(eventName);

        // Avoid duplicate callback registration
        if (!listeners.some(item => item.callback === callback)) {
            listeners.push({
                callback,
                once: false
            });
        }

        return () => this.off(eventName, callback);
    }

    // Register a one-time listener
    once(eventName, callback) {
        this.#validateCallback(callback);

        const listeners = this.#getListeners(eventName);

        if (!listeners.some(item => item.callback === callback)) {
            listeners.push({
                callback,
                once: true
            });
        }

        return () => this.off(eventName, callback);
    }

    // Register listener at the beginning
    prependListener(eventName, callback) {
        this.#validateCallback(callback);

        const listeners = this.#getListeners(eventName);

        if (!listeners.some(item => item.callback === callback)) {
            listeners.unshift({
                callback,
                once: false
            });
        }

        return () => this.off(eventName, callback);
    }

    // Remove a specific listener
    off(eventName, callback) {
        const listeners = this.#listeners.get(eventName);

        if (!listeners) return;

        const updated = listeners.filter(
            item => item.callback !== callback
        );

        if (updated.length === 0) {
            this.#listeners.delete(eventName);
        } else {
            this.#listeners.set(eventName, updated);
        }
    }

    // Remove all listeners for an event
    removeAllListeners(eventName) {
        if (eventName === undefined) {
            this.#listeners.clear();
            return;
        }

        this.#listeners.delete(eventName);
    }

    // Get listener count
    listenerCount(eventName) {
        return this.#listeners.get(eventName)?.length ?? 0;
    }

    // Get or create listener list
    #getListeners(eventName) {
        if (!this.#listeners.has(eventName)) {
            this.#listeners.set(eventName, []);
        }

        return this.#listeners.get(eventName);
    }

    // Validate callback
    #validateCallback(callback) {
        if (typeof callback !== "function") {
            throw new TypeError("Listener must be a function");
        }
    }

    // Store last five events
    #recordEvent(eventName, payload) {
        this.#history.push({
            eventName,
            payload,
            timestamp: Date.now()
        });

        if (this.#history.length > this.#maxHistory) {
            this.#history.shift();
        }
    }

    // Return a copy of event history
    getEventHistory() {
        return this.#history.map(event => ({ ...event }));
    }

    // Get listeners for event and wildcard
    #getDispatchListeners(eventName) {
        const specific = [
            ...(this.#listeners.get(eventName) || [])
        ];

        const wildcard = eventName === "*"
            ? []
            : [...(this.#listeners.get("*") || [])];

        return [
            ...specific.map(item => ({
                ...item,
                sourceEvent: eventName
            })),
            ...wildcard.map(item => ({
                ...item,
                sourceEvent: "*"
            }))
        ];
    }

    // Remove one-time listener before invoking it
    #removeOnceListeners(entries) {
        for (const entry of entries) {
            if (entry.once) {
                this.off(
                    entry.sourceEvent,
                    entry.callback
                );
            }
        }
    }

    // Synchronous event dispatch
    emit(eventName, payload) {
        this.#recordEvent(eventName, payload);

        const entries = this.#getDispatchListeners(eventName);

        // Remove once listeners before callback execution
        this.#removeOnceListeners(entries);

        for (const entry of entries) {
            entry.callback(payload, eventName);
        }
    }

    // Asynchronous event dispatch
    async emitAsync(eventName, payload) {
        this.#recordEvent(eventName, payload);

        const entries = this.#getDispatchListeners(eventName);

        this.#removeOnceListeners(entries);

        const results = await Promise.allSettled(
            entries.map(entry =>
                Promise.resolve().then(() =>
                    entry.callback(payload, eventName)
                )
            )
        );

        const errors = results
            .filter(result => result.status === "rejected")
            .map(result => result.reason);

        return {
            eventName,
            results,
            errors
        };
    }
}

```

## **2. Test all seven features**

### **A. **`once(eventName, callback)`

Executes a listener only once, even if the same event is emitted multiple times.

```javascript
const emitter = new EventEmitter();

emitter.once("login", user => {
    console.log("User logged in:", user);
});

emitter.emit("login", "John");
emitter.emit("login", "David");
```

Output:

```plaintext
User logged in: John
```

**Important:** The implementation removes the listener before invoking it. This prevents a nested or re-entrant `emit()` from executing the same one-time listener again.

### **B. **`removeAllListeners(eventName)`

Remove all listeners associated with a particular event.

```javascript
const emitter = new EventEmitter();

const callback1 = () => console.log("Listener 1");
const callback2 = () => console.log("Listener 2");

emitter.on("add", callback1);
emitter.on("add", callback2);

emitter.removeAllListeners("add");

console.log(emitter.listenerCount("add"));
// 0
```

Remove all events at once:

```javascript
emitter.removeAllListeners();
```

### **C. **`listenerCount(eventName)`

Returns the number of listeners registered directly for an event.

```javascript
const emitter = new EventEmitter();

emitter.on("add", () => {});
emitter.on("add", () => {});
emitter.on("remove", () => {});

console.log(emitter.listenerCount("add"));    // 2
console.log(emitter.listenerCount("remove")); // 1
console.log(emitter.listenerCount("update")); // 0
```

Note: wildcard listeners are counted under `"*"`, not included in the count for individual event names.

### **D. Wildcard listeners**

A wildcard listener receives notifications for all event names.

```javascript
const emitter = new EventEmitter();

emitter.on("*", (payload, eventName) => {
    console.log("Wildcard:", eventName, payload);
});

emitter.emit("add", [10, 20]);
emitter.emit("remove", 10);
emitter.emit("update", { id: 1 });
```

Output:

```plaintext
Wildcard: add [10, 20]
Wildcard: remove 10
Wildcard: update { id: 1 }
```

The dispatch method combines:

1. Listeners registered for the specific event.
2. Listeners registered for `"*"`.

Specific listeners execute first, followed by wildcard listeners.

### **E. **`emitAsync()`** with error handling**

Consider three listeners:

```javascript
const emitter = new EventEmitter();

emitter.on("save", async data => {
    console.log("Saving:", data);
    return "Database saved";
});

emitter.on("save", async data => {
    throw new Error("API failed");
});

emitter.on("save", async data => {
    return "Cache updated";
});

const response = await emitter.emitAsync("save", {
    id: 101
});

console.log(response.errors.length); // 1
```

The returned object has this structure:

```javascript
{
    eventName: "save",
    results: [
        { status: "fulfilled", value: "Database saved" },
        { status: "rejected", reason: Error("API failed") },
        { status: "fulfilled", value: "Cache updated" }
    ],
    errors: [
        Error("API failed")
    ]
}
```

**Why **`Promise.allSettled()`** instead of **`Promise.all()`**?**

| Promise.all()                                            | Promise.allSettled()                              |
| -------------------------------------------------------- | ------------------------------------------------- |
| Rejects if one promise rejects                           | Waits for every promise to settle                 |
| Does not return the complete result list after rejection | Returns every fulfilled/rejected outcome          |
| Useful when all operations must succeed                  | Useful when individual failures must be collected |

Another important detail: `emitAsync()` starts listeners concurrently. It does not execute them one after another.

### **F. Event history – Last five events**

The implementation records each emitted event:

```javascript
const emitter = new EventEmitter();

for (let i = 1; i <= 7; i++) {
    emitter.emit("update", { id: i });
}

console.log(emitter.getEventHistory());
```

The history contains only the latest five events:

```javascript
[
    { eventName: "update", payload: { id: 3 }, timestamp: 123 },
    { eventName: "update", payload: { id: 4 }, timestamp: 124 },
    { eventName: "update", payload: { id: 5 }, timestamp: 125 },
    { eventName: "update", payload: { id: 6 }, timestamp: 126 },
    { eventName: "update", payload: { id: 7 }, timestamp: 127 }
]
```

The timestamps above are illustrative.

The implementation uses:

```javascript
this.#history.push(event);

if (this.#history.length > 5) {
    this.#history.shift();
}
```

This is a simple bounded history. For high-frequency event systems, a circular buffer can avoid repeatedly shifting array elements.

### **G. **`prependListener()`

This registers a listener at the beginning of the listener list.

```javascript
const emitter = new EventEmitter();

emitter.on("process", () => {
    console.log("Normal listener");
});

emitter.prependListener("process", () => {
    console.log("First listener");
});

emitter.on("process", () => {
    console.log("Last listener");
});

emitter.emit("process");
```

Output:

```plaintext
First listener
Normal listener
Last listener
```

## **3. Important edge cases to understand**

| Interview scenario                                | Behavior of our implementation               |
| ------------------------------------------------- | -------------------------------------------- |
| Same callback registered twice for same event     | Duplicate is ignored                         |
| Same callback registered for different events     | Allowed                                      |
| One-time listener emits its own event recursively | Executes only once                           |
| Listener added during dispatch                    | Executes on next dispatch                    |
| Listener removed during dispatch                  | Existing dispatch snapshot still contains it |
| One synchronous listener throws                   | Remaining synchronous listeners are skipped  |
| One async listener rejects                        | Other async listeners still settle           |
| No listeners exist                                | Event is recorded; dispatch does nothing     |
| More than five events emitted                     | Oldest history entry is removed              |

There are two additional design considerations:

- The event history makes a shallow copy of its records, but the payload itself is still a reference. Mutating an object payload later can change what appears in the history.
- `removeAllListeners()` without an argument removes all registrations, including wildcard listeners.

## **4. Complexity analysis**

Let:

- \\(L\\) = number of listeners for an event.
- \\(H\\) = maximum history size, here 5.

| Operation                   | Complexity                                                   |
| --------------------------- | ------------------------------------------------------------ |
| `on()`                      | O(L) due to duplicate checking                               |
| `once()`                    | O(L)                                                         |
| `prependListener()`         | O(L)                                                         |
| `off()`                     | O(L)                                                         |
| `removeAllListeners(event)` | O(1) average                                                 |
| `listenerCount()`           | O(1) average                                                 |
| `emit()`                    | O(L + W + H)                                                 |
| `emitAsync()`               | O(L + W + H) dispatch overhead, excluding callback execution |
| `getEventHistory()`         | O(H)                                                         |

Here, W is the number of wildcard listeners. With a fixed history limit of five, history maintenance is effectively constant time.

## **5. Senior-level interview follow-up questions**

Try these next:

1. How would you implement event priorities, such as high, medium, and low?
2. How would you support event namespaces, such as `user.login` and `user.logout`?
3. How would you implement `offAll()` for one specific callback across every event?
4. How would you prevent memory leaks when thousands of listeners are registered?
5. How would you implement a maximum listener warning?
6. How would you support sequential execution in `emitAsync()` instead of parallel execution?
7. How would you implement event replay using the stored event history?
8. How would you implement cancellation using `AbortController`?
9. How would you implement listener execution with a timeout?
10. How would you write unit tests for event ordering, wildcard subscriptions, and asynchronous failures?

**Interview recommendation:** Be prepared to explain the difference between `once()` and `on()`, why listeners are removed before a one-time callback executes, why `Promise.allSettled()` is useful, and how snapshots protect event dispatch from modifications during iteration. These are particularly good senior-level discussion points.

# **Advanced EventEmitter – 10 Senior JavaScript Interview Scenarios**

These questions take the previous `EventEmitter` implementation further, covering event scheduling, namespaces, memory management, asynchronous execution, cancellation, and testing.

We'll build on the previous class design and explain each feature independently before combining them.

## **1. Event priorities: High, medium, and low**

**Scenario:** A payment application emits a `payment.completed` event. Security-related listeners should execute before analytics listeners.

We can assign each listener a priority:

- High = 3
- Medium = 2
- Low = 1

### **Implementation**

```javascript
const PRIORITY = {
    HIGH: 3,
    MEDIUM: 2,
    LOW: 1
};

class PriorityEmitter {
    #listeners = new Map();

    on(eventName, callback, priority = PRIORITY.MEDIUM) {
        if (typeof callback !== "function") {
            throw new TypeError("Callback must be a function");
        }

        const listeners = this.#listeners.get(eventName) || [];

        listeners.push({
            callback,
            priority,
            order: listeners.length
        });

        // Higher priority executes first.
        // Equal priorities retain registration order.
        listeners.sort((a, b) =>
            b.priority - a.priority || a.order - b.order
        );

        this.#listeners.set(eventName, listeners);
    }

    emit(eventName, payload) {
        const listeners = [
            ...(this.#listeners.get(eventName) || [])
        ];

        for (const listener of listeners) {
            listener.callback(payload);
        }
    }
}

const emitter = new PriorityEmitter();

emitter.on("payment", () => {
    console.log("Analytics");
}, PRIORITY.LOW);

emitter.on("payment", () => {
    console.log("Security validation");
}, PRIORITY.HIGH);

emitter.on("payment", () => {
    console.log("Notification");
}, PRIORITY.MEDIUM);

emitter.emit("payment");
```

Output:

```plaintext
Security validation
Notification
Analytics
```

**Alternative approaches:**

1. Sort listeners during registration, as shown above.
2. Sort a copy during every `emit()`.
3. Use a priority queue when the system has many listeners and frequent priority changes.

For ordinary event emitters, sorting during registration is a reasonable approach.

Complexity: registration O(L log L), dispatch O(L).

## **2. Event namespaces: **`user.login`**, **`user.logout`

**Scenario:** A large application has many event categories:

```plaintext
user.login
user.logout
user.updated

payment.success
payment.failed

order.created
order.cancelled
```

Namespaces help organize events and support subscriptions to entire categories.

### **Implementation**

```javascript
class NamespaceEmitter {
    #listeners = new Map();

    on(eventName, callback) {
        if (!this.#listeners.has(eventName)) {
            this.#listeners.set(eventName, new Set());
        }

        this.#listeners.get(eventName).add(callback);
    }

    emit(eventName, payload) {
        const parts = eventName.split(".");

        const matchingEvents = [
            eventName,
            `${parts[0]}.*`,
            "*"
        ];

        for (const name of matchingEvents) {
            const listeners = this.#listeners.get(name);

            if (!listeners) continue;

            for (const callback of [...listeners]) {
                callback(payload, eventName);
            }
        }
    }
}

const emitter = new NamespaceEmitter();

emitter.on("user.login", data => {
    console.log("Login:", data);
});

emitter.on("user.*", data => {
    console.log("User event:", data);
});

emitter.on("*", (data, eventName) => {
    console.log("All events:", eventName);
});

emitter.emit("user.login", { id: 101 });
```

Output:

```plaintext
Login: { id: 101 }
User event: { id: 101 }
All events: user.login
```

### **Important design consideration**

This implementation supports one-level namespace wildcards:

- `user.*` matches `user.login`.
- `payment.*` matches `payment.success`.
- `*` matches all events.

It does not implement recursive namespace matching such as `user.profile.*` matching `user.profile.updated`. For that, build a proper namespace hierarchy or match event segments.

Complexity: O(K + L), where K is the number of matching namespace levels.

## **3. **`offAll()`** – Remove one callback across every event**

**Scenario:** A component registers the same callback for multiple events. When the component is destroyed, you want to remove all its subscriptions in one operation.

For example:

```javascript
emitter.on("user.login", handleUser);
emitter.on("user.logout", handleUser);
emitter.on("user.updated", handleUser);

// Remove handleUser from every event
emitter.offAll(handleUser);
```

### **Implementation**

Add this method to the previous `EventEmitter` class:

```javascript
offAll(callback) {
    for (const [eventName, listeners] of this.#listeners) {
        const updated = listeners.filter(
            item => item.callback !== callback
        );

        if (updated.length === 0) {
            this.#listeners.delete(eventName);
        } else {
            this.#listeners.set(eventName, updated);
        }
    }
}
```

Example:

```javascript
const emitter = new EventEmitter();

const handleUser = data => {
    console.log("User event:", data);
};

emitter.on("user.login", handleUser);
emitter.on("user.logout", handleUser);
emitter.on("payment.success", handleUser);

console.log(emitter.listenerCount("user.login")); // 1

emitter.offAll(handleUser);

console.log(emitter.listenerCount("user.login"));     // 0
console.log(emitter.listenerCount("user.logout"));    // 0
console.log(emitter.listenerCount("payment.success")); // 0
```

**Alternative:** Store unsubscribe functions in a subscription collection and invoke all of them when a component or service is disposed.

Complexity: O(E + L), where E is the number of registered event names and L is the total number of listeners.

## **4. Prevent memory leaks with thousands of listeners**

**Scenario:** A long-running dashboard registers event listeners every time a component mounts. However, listeners are never removed when components unmount.

This can cause:

- Increasing memory usage.
- Duplicate callback execution.
- Retention of objects that are no longer needed.
- Unexpected application behavior.

