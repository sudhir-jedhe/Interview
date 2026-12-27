***EventEmitter3.md***

The provided implementation effectively supports subscribing to events with listeners and emitting events that invoke those listeners. However, there are a few areas for improvement and clarification:

### Issues and Enhancements

1. **Memory Management**:
   - The `release` function could leave orphaned empty sets in `subscriptions`, which could cause memory leaks over time. Use `Map.prototype.delete` to clean up the empty set.

2. **Error Handling**:
   - Add checks to ensure that `eventName` is a valid string and `callback` is a function when subscribing.
   - Handle cases where `emit` is called for an event that doesn't exist.

3. **Naming Consistency**:
   - Replace `release` with a more conventional name like `unsubscribe` for better clarity.

4. **Scalability**:
   - If the number of listeners is large, iterating over them could be optimized with batching or prioritized callbacks.

5. **Clarification of Event IDs**:
   - Each event is already associated with an ID (its name). Clarify in the comments if the ID is something more specific or unique beyond the event name.

### Improved Implementation

```javascript
class EventEmitter {
  constructor() {
    this.subscriptions = new Map();
  }

  /**
   * Subscribes to an event with a given callback.
   * @param {string} eventName - The event to subscribe to.
   * @param {Function} callback - The callback to invoke when the event is emitted.
   * @returns {Object} An object with an `unsubscribe` method.
   */
  subscribe(eventName, callback) {
    if (typeof eventName !== "string" || typeof callback !== "function") {
      throw new Error("Invalid event name or callback.");
    }

    if (!this.subscriptions.has(eventName)) {
      this.subscriptions.set(eventName, new Set());
    }

    const subscriptions = this.subscriptions.get(eventName);
    const callbackObj = { callback };
    subscriptions.add(callbackObj);

    return {
      unsubscribe: () => {
        subscriptions.delete(callbackObj);
        if (subscriptions.size === 0) {
          this.subscriptions.delete(eventName);
        }
      },
    };
  }

  /**
   * Emits an event, calling all subscribed callbacks with the provided arguments.
   * @param {string} eventName - The event to emit.
   * @param {...any} args - Arguments to pass to the callbacks.
   */
  emit(eventName, ...args) {
    const subscriptions = this.subscriptions.get(eventName);
    if (!subscriptions) {
      console.warn(`No listeners for event: ${eventName}`);
      return;
    }

    subscriptions.forEach(({ callback }) => {
      callback(...args);
    });
  }
}

// Example Usage
const emitter = new EventEmitter();

const listener1 = emitter.subscribe("event1", (data) => console.log("Listener 1:", data));
const listener2 = emitter.subscribe("event1", (data) => console.log("Listener 2:", data));

emitter.emit("event1", { msg: "Hello, World!" });
// Output:
// Listener 1: { msg: "Hello, World!" }
// Listener 2: { msg: "Hello, World!" }

listener1.unsubscribe();
emitter.emit("event1", { msg: "Event 1 after unsubscribing Listener 1" });
// Output:
// Listener 2: { msg: "Event 1 after unsubscribing Listener 1" }

emitter.emit("event2", { msg: "This event has no listeners" });
// Output:
// No listeners for event: event2
```

### Features Added

1. **Validation**: Checks for valid input when subscribing to events.
2. **Memory Management**: Proper cleanup of empty subscriptions using `Map.prototype.delete`.
3. **Error Handling**: Warns if `emit` is called for an event without listeners.
4. **Improved Usability**: Renamed `release` to `unsubscribe` for clarity.

This class now adheres to common patterns and practices for event handling in JavaScript.

***************

# **EventEmitter3.md – Custom EventEmitter with Map and Set**

This implementation is another variation of your previous EventEmitter exercises (4.md, 5.md, and 6.md).

It focuses on **subscription management, input validation, event cleanup, and callback execution**.

The implementation is good for an interview exercise, but there are some important improvements and design decisions to understand.

## **1. Understand the internal data structure**

Your implementation uses:

```javascript
this.subscriptions = new Map();
```

Each event name maps to a `Set` containing subscription objects.

For example:

```javascript
const subscriptions = new Map([
  [
    "event1",
    new Set([
      { callback: callback1 },
      { callback: callback2 }
    ])
  ],
  [
    "event2",
    new Set([
      { callback: callback3 }
    ])
  ]
]);
```

| Data structure      | Responsibility                        |
| ------------------- | ------------------------------------- |
| `Map`               | Stores event names                    |
| `Set`               | Stores unique subscription objects    |
| Subscription object | Identifies an individual registration |
| `unsubscribe()`     | Removes an individual registration    |

### **Why use a subscription object instead of storing callbacks directly?**

Consider:

```javascript
const callback = () => console.log("Hello");

emitter.subscribe("test", callback);
emitter.subscribe("test", callback);
```

Because each call creates a different object:

```javascript
{ callback }
{ callback }
```

Both registrations are stored in the Set.

Therefore, the callback executes twice.

This is different from storing callbacks directly in a Set, where duplicate function references would be ignored.

## **2. Execution walkthrough**

Consider this example:

```javascript
const emitter = new EventEmitter();

const listener1 = emitter.subscribe(
  "event1",
  (data) => console.log("Listener 1:", data)
);

const listener2 = emitter.subscribe(
  "event1",
  (data) => console.log("Listener 2:", data)
);

emitter.emit("event1", { msg: "Hello" });

listener1.unsubscribe();

emitter.emit("event1", { msg: "Updated" });
```

Execution:

**Initial subscriptions**

Listener 1

Active

Listener 2

Active

**First emission**

```plaintext
Listener 1: Hello
Listener 2: Hello
```

**After listener1.unsubscribe()**

Listener 1

Removed

Listener 2

Active

**Second emission**

```plaintext
Listener 2: Updated
```

The key point is that each subscription has an independent identity.

## **3. Problems and improvements**

### **Problem 1: Missing callback error handling**

Currently:

```javascript
subscriptions.forEach(({ callback }) => {
  callback(...args);
});
```

If one callback throws an exception, the remaining callbacks will not execute.

Example:

```javascript
emitter.subscribe("test", () => {
  throw new Error("Something went wrong");
});

emitter.subscribe("test", () => {
  console.log("Second listener");
});

emitter.emit("test");
```

The second listener will not execute.

**Possible improvement:**

```javascript
for (const { callback } of subscriptions) {
  try {
    callback(...args);
  } catch (error) {
    console.error("Listener failed:", error);
  }
}
```

This isolates synchronous callback errors so other listeners can continue.

Note that asynchronous Promise rejections require separate handling.

### **Problem 2: Mutation during event emission**

Suppose listener 1 unsubscribes listener 2 while the event is being emitted.

```javascript
const emitter = new EventEmitter();

let listener2;

emitter.subscribe("test", () => {
  console.log("Listener 1");
  listener2.unsubscribe();
});

listener2 = emitter.subscribe("test", () => {
  console.log("Listener 2");
});

emitter.emit("test");
```

With direct Set iteration, deleting an entry that has not yet been visited can cause that entry to be skipped.

This differs from a snapshot-based implementation.

**Better approach:**

```javascript
const snapshot = [...subscriptions];

for (const { callback } of snapshot) {
  callback(...args);
}
```

This ensures that the listeners present when emission began are considered, even if the original Set changes.

However, a snapshot alone means a removed listener may still execute. If you want removed listeners to be skipped, add an `active` flag to each subscription.

### **Problem 3: Repeated unsubscribe calls**

Your current implementation works when `unsubscribe()` is called multiple times, but it can be made explicitly idempotent.

```javascript
unsubscribe: () => {
  if (!subscriptions.has(callbackObj)) return;

  subscriptions.delete(callbackObj);

  if (subscriptions.size === 0) {
    this.subscriptions.delete(eventName);
  }
}
```

This avoids unnecessary cleanup operations.

### **Problem 4: Warning for an event with no listeners**

Your implementation uses:

```javascript
console.warn(`No listeners for event: ${eventName}`);
```

This is a design choice rather than an error.

In a production event system, emitting an event without listeners can be perfectly normal. For example, an optional analytics event might have no active consumers.

Returning `false` or doing nothing is often preferable to logging a warning on every emission.

## **4. Improved implementation**

Here is a refined version that includes:

- Input validation.
- Independent duplicate subscriptions.
- Idempotent unsubscribe.
- Event cleanup.
- Snapshot-based iteration.
- Skipping listeners removed before their turn.
- Error isolation for synchronous callback failures.

```javascript
class EventEmitter {
  constructor() {
    this.subscriptions = new Map();
  }

  subscribe(eventName, callback) {
    if (
      typeof eventName !== "string" ||
      eventName.trim() === ""
    ) {
      throw new TypeError("Invalid event name");
    }

    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    if (!this.subscriptions.has(eventName)) {
      this.subscriptions.set(eventName, new Set());
    }

    const listeners = this.subscriptions.get(eventName);

    const subscription = {
      callback,
      active: true
    };

    listeners.add(subscription);

    return {
      unsubscribe: () => {
        if (!subscription.active) return;

        subscription.active = false;

        listeners.delete(subscription);

        if (listeners.size === 0) {
          this.subscriptions.delete(eventName);
        }
      }
    };
  }

  emit(eventName, ...args) {
    const listeners = this.subscriptions.get(eventName);

    if (!listeners || listeners.size === 0) {
      return false;
    }

    const snapshot = [...listeners];

    for (const subscription of snapshot) {
      if (!subscription.active) continue;

      try {
        subscription.callback(...args);
      } catch (error) {
        console.error(
          `Error in event "${eventName}":`,
          error
        );
      }
    }

    return true;
  }

  listenerCount(eventName) {
    return this.subscriptions.get(eventName)?.size ?? 0;
  }
}
```

### **Test 1: Multiple subscriptions**

```javascript
const emitter = new EventEmitter();

emitter.subscribe("order", (id) => {
  console.log("Inventory:", id);
});

emitter.subscribe("order", (id) => {
  console.log("Notification:", id);
});

emitter.emit("order", 101);
```

Output:

```plaintext
Inventory: 101
Notification: 101
```

### **Test 2: Duplicate callback**

```javascript
const emitter = new EventEmitter();

const callback = () => console.log("Executed");

const sub1 = emitter.subscribe("test", callback);
const sub2 = emitter.subscribe("test", callback);

console.log(emitter.listenerCount("test")); // 2

sub1.unsubscribe();

console.log(emitter.listenerCount("test")); // 1

emitter.emit("test");
```

Output:

```plaintext
2
1
Executed
```

### **Test 3: Listener removes another listener**

```javascript
const emitter = new EventEmitter();

let sub2;

emitter.subscribe("test", () => {
  console.log("Listener 1");
  sub2.unsubscribe();
});

sub2 = emitter.subscribe("test", () => {
  console.log("Listener 2");
});

emitter.emit("test");
```

Output:

```plaintext
Listener 1
```

The snapshot preserves iteration, while the active flag ensures removed listeners are skipped.

## **5. Time and space complexity**

Let `n` be the number of subscriptions for an event.

| Operation         | Complexity   |
| ----------------- | ------------ |
| Subscribe         | O(1) average |
| Emit              | O(n)         |
| Unsubscribe       | O(1) average |
| Listener count    | O(1) average |
| Event lookup      | O(1) average |
| Snapshot creation | O(n) space   |

The improved implementation uses a Set, so deleting a subscription by its object reference is O(1) on average.

## **6. Compare EventEmitter versions 4, 5, 6 and 3**

| Feature             | 4.md            | 5.md          | 6.md           | EventEmitter3.md         |
| ------------------- | --------------- | ------------- | -------------- | ------------------------ |
| Storage             | Map + Set       | Map + Set     | Object + Array | Map + Set                |
| Subscribe           | `subscribe()`   | `subscribe()` | `on()`         | `subscribe()`            |
| Unsubscribe         | `unsubscribe()` | `release()`   | `off()`        | `unsubscribe()`          |
| Duplicate callbacks | Prevented       | Supported     | Supported      | Supported                |
| One-time listeners  | No              | No            | Yes            | No                       |
| Multiple arguments  | Array           | Rest          | Rest           | Rest                     |
| Input validation    | No              | No            | Yes            | Yes                      |
| Empty event cleanup | Yes             | Yes           | Yes            | Yes                      |
| Listener count      | No              | No            | No             | Improved version adds it |

**Important observation:** EventEmitter3.md uses subscription objects in a Set. This provides the advantages of both a Set and independent duplicate subscriptions.

## **7. Senior-level interview questions**

**Q1. Why use&#x20;**`Map`**&#x20;instead of a normal object?**

Map avoids inherited property collisions and provides convenient event-key management.

**Q2. Why store&#x20;**`{ callback }`**&#x20;instead of the callback directly?**

Each subscription receives a unique object identity. This allows the same callback to be registered multiple times and independently unsubscribed.

**Q3. Why use a Set if duplicate callbacks are allowed?**

The Set stores unique subscription objects, not unique callback functions. Two subscription objects can reference the same callback.

**Q4. How does this implementation prevent memory leaks?**

It provides an unsubscribe function, removes subscriptions from the Set, and deletes event entries when their Sets become empty.

**Q5. What happens if one listener throws an error?**

In the original implementation, subsequent listeners are skipped because the error propagates. In the improved implementation, synchronous errors are caught individually so the remaining listeners can execute.

**Q6. How would you implement&#x20;**`once()`**?**

Wrap the callback in another function, unsubscribe before invoking the original callback, and return the unsubscribe function to the caller.

**Q7. Is this implementation production-ready?**

It is a useful in-process event bus, but a production implementation should also define asynchronous error handling, listener limits, shutdown cleanup, observability, and event delivery semantics.

## **8. Final interview takeaway**

**What EventEmitter3.md demonstrates**

- `Map` for event management.
- `Set` for unique subscription identities.
- Subscription objects for duplicate callback registrations.
- Unsubscribe closures for lifecycle management.
- Snapshot iteration for predictable event dispatch.
- Cleanup of empty event collections.
- Error isolation between listeners.

**Senior developer perspective:** The biggest concept here is the distinction between a callback and a subscription. A callback represents a function; a subscription represents one registration of that function. Understanding this distinction helps you design event systems that correctly handle duplicates, cleanup, and listener lifecycle.
