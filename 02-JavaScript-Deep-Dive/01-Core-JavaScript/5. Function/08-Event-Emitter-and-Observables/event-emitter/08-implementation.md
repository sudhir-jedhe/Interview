Here's the JavaScript implementation of the `EventEmitter` class with the requested functionality, including methods for subscribing, emitting, and unsubscribing events. This implementation supports the `subscribe` and `emit` methods, returning an array of results, and ensures unsubscribing works as described.

### Implementation

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map(); // Stores event listeners for each event name
  }

  /**
   * Subscribes to an event with a callback.
   * @param {string} eventName - The name of the event.
   * @param {Function} callback - The function to call when the event is emitted.
   * @returns {Object} - Subscription object with an `unsubscribe` method.
   */
  subscribe(eventName, callback) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }

    const callbacks = this.events.get(eventName);
    callbacks.add(callback);

    return {
      unsubscribe: () => {
        callbacks.delete(callback);
        if (callbacks.size === 0) {
          this.events.delete(eventName); // Clean up if no callbacks remain
        }
      },
    };
  }

  /**
   * Emits an event with optional arguments.
   * @param {string} eventName - The name of the event.
   * @param {Array} args - Arguments to pass to the callbacks.
   * @returns {Array} - Results of all the callbacks for the emitted event.
   */
  emit(eventName, args = []) {
    const callbacks = this.events.get(eventName);
    if (!callbacks) {
      return []; // No listeners for this event
    }
    return Array.from(callbacks).map((callback) => callback(...args));
  }
}

// Example Usage

const emitter = new EventEmitter();

// Subscribe to the 'firstEvent' with a callback
const subscription1 = emitter.subscribe("firstEvent", (x) => x + 1);
const subscription2 = emitter.subscribe("firstEvent", (x) => x + 2);

// Emit 'firstEvent' with an argument of [5]
console.log(emitter.emit("firstEvent", [5])); // [6, 7]

// Unsubscribe the first subscription
subscription1.unsubscribe();

// Emit 'firstEvent' again
console.log(emitter.emit("firstEvent", [5])); // [7]

// Subscribe to a new event 'secondEvent'
const subscription3 = emitter.subscribe("secondEvent", (...args) => args.join(","));
console.log(emitter.emit("secondEvent", [1, 2, 3])); // ["1,2,3"]

// Emit 'nonExistentEvent'
console.log(emitter.emit("nonExistentEvent")); // []
```

### Explanation

1. **Subscribe Method**:
   - Adds a callback to a `Set` associated with an event name.
   - Returns an object with an `unsubscribe` method to remove the callback from the `Set`.

2. **Emit Method**:
   - Retrieves all callbacks for the event name and calls each callback with the provided arguments.
   - Returns an array of results from the callbacks.

3. **Unsubscribe**:
   - Removes a callback from the `Set`. If the `Set` is empty, it removes the event entry from the `Map`.

### Example Input/Output

#### Example 1

```javascript
const emitter = new EventEmitter();
emitter.subscribe("firstEvent", () => 5);
emitter.subscribe("firstEvent", () => 6);
console.log(emitter.emit("firstEvent")); // [5, 6]
```

#### Example 2

```javascript
const emitter = new EventEmitter();
const sub = emitter.subscribe("firstEvent", (...args) => args.join(","));
console.log(emitter.emit("firstEvent", [1, 2, 3])); // ["1,2,3"]
sub.unsubscribe();
console.log(emitter.emit("firstEvent", [4, 5, 6])); // []
```

*************

# **JavaScript EventEmitter implementation – Interview explanation and improvements**

This is a good implementation of a custom EventEmitter using `Map` and `Set`. It supports subscribing, emitting events, collecting callback results, and unsubscribing.

For a senior JavaScript interview, the important part is understanding not only how it works, but also its behavior with duplicate callbacks, multiple arguments, listener removal during emission, invalid inputs, and callback errors.

## **1. Understand the implementation**

The data structure is:

```javascript
this.events = new Map();
```

Each event name maps to a `Set` of callback functions.

For example:

```javascript
{
  "firstEvent": Set([callback1, callback2]),
  "secondEvent": Set([callback3])
}
```

Why use these structures?

| Structure      | Purpose                                       |
| -------------- | --------------------------------------------- |
| `Map`          | Stores event names and their listeners        |
| `Set`          | Stores unique callback references             |
| `Array.from()` | Creates an array from the listeners           |
| `map()`        | Executes listeners and collects return values |
| `delete()`     | Removes listeners or empty event entries      |

## **2. Execution walkthrough**

Consider:

```javascript
const emitter = new EventEmitter();

emitter.subscribe("firstEvent", (x) => x + 1);
emitter.subscribe("firstEvent", (x) => x + 2);

console.log(emitter.emit("firstEvent", [5]));
```

Execution:

1. First `subscribe()` creates a `Set` for `firstEvent`.
2. The first callback is added.
3. The second callback is added to the same `Set`.
4. `emit()` retrieves the `Set`.
5. `Array.from()` creates a snapshot array of listeners.
6. `map()` invokes each listener with argument `5`.
7. The results are collected.

**Execution result**

Callback 1

# **6**

Callback 2

# **7**

**Final result**

# **[6, 7]**

## **3. Important edge cases and problems in the original code**

The implementation works for the examples, but there are some interview-level edge cases.

### **Issue 1: Duplicate callback subscriptions**

Your implementation uses a `Set`.

```javascript
const emitter = new EventEmitter();

const callback = (x) => x * 2;

emitter.subscribe("calculate", callback);
emitter.subscribe("calculate", callback);

console.log(emitter.emit("calculate", [5]));
```

Output:

```javascript
[10]
```

The callback executes only once because `Set` stores unique references.

But suppose the requirement is that every subscription represents an independent registration. The expected output would be:

```javascript
[10, 10]
```

Unsubscribing one subscription should also leave the other subscription active.

**Solution:** Use an array instead of a Set.

### **Issue 2: Unsubscribing during emission**

Consider:

```javascript
const emitter = new EventEmitter();

let subscription2;

emitter.subscribe("update", () => {
  console.log("Listener 1");
  subscription2.unsubscribe();
});

subscription2 = emitter.subscribe("update", () => {
  console.log("Listener 2");
});

emitter.emit("update");
```

With your current implementation, `Array.from(callbacks)` creates a snapshot before execution.

Therefore, both listeners execute during this emission, even though listener 1 unsubscribes listener 2.

This is a valid design choice, but it should be understood and documented.

### **Issue 3: One callback throws an error**

```javascript
emitter.subscribe("test", () => {
  console.log("First");
  throw new Error("Something went wrong");
});

emitter.subscribe("test", () => {
  console.log("Second");
});

emitter.emit("test");
```

The second listener will not execute because the first callback throws an exception during `map()`.

This is also a design decision. A custom emitter can either:

- Propagate the first error and stop.
- Catch errors individually and continue executing other listeners.

Neither behavior should be accidental.

### **Issue 4: Invalid arguments**

Your implementation doesn't validate:

- Whether `eventName` is valid.
- Whether `callback` is a function.
- Whether `args` is an array.

For example:

```javascript
emitter.subscribe("test", "not-a-function");
```

The error will occur later during emission rather than at subscription time.

## **4. Improved implementation for senior interviews**

This version supports duplicate subscriptions and allows each subscription to be independently removed.

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  subscribe(eventName, callback) {
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    const listeners = this.events.get(eventName);

    const subscription = {
      callback,
      active: true
    };

    listeners.push(subscription);

    return {
      unsubscribe: () => {
        if (!subscription.active) return;

        subscription.active = false;

        const index = listeners.indexOf(subscription);

        if (index !== -1) {
          listeners.splice(index, 1);
        }

        if (listeners.length === 0) {
          this.events.delete(eventName);
        }
      }
    };
  }

  emit(eventName, args = []) {
    if (!Array.isArray(args)) {
      throw new TypeError("Arguments must be an array");
    }

    const listeners = this.events.get(eventName);

    if (!listeners) {
      return [];
    }

    // Snapshot to protect iteration from subscription changes.
    const snapshot = [...listeners];

    const results = [];

    for (const subscription of snapshot) {
      // Skip listeners unsubscribed before their turn.
      if (!subscription.active) continue;

      results.push(subscription.callback(...args));
    }

    return results;
  }
}
```

### **Test 1: Multiple callbacks**

```javascript
const emitter = new EventEmitter();

emitter.subscribe("calculate", (x) => x + 1);
emitter.subscribe("calculate", (x) => x + 2);

console.log(emitter.emit("calculate", [5]));
```

Output:

```javascript
[6, 7]
```

### **Test 2: Duplicate callback subscriptions**

```javascript
const emitter = new EventEmitter();

const callback = (x) => x * 2;

const sub1 = emitter.subscribe("calculate", callback);
const sub2 = emitter.subscribe("calculate", callback);

console.log(emitter.emit("calculate", [5]));

sub1.unsubscribe();

console.log(emitter.emit("calculate", [5]));
```

Output:

```javascript
[10, 10]
[10]
```

### **Test 3: Unsubscribe during emission**

```javascript
const emitter = new EventEmitter();

let sub2;

emitter.subscribe("update", () => {
  console.log("Listener 1");
  sub2.unsubscribe();
});

sub2 = emitter.subscribe("update", () => {
  console.log("Listener 2");
});

emitter.emit("update");
```

Output:

```plaintext
Listener 1
```

The `active` flag allows the emitter to skip a listener that was unsubscribed before its turn.

### **Test 4: Unsubscribe multiple times**

```javascript
const emitter = new EventEmitter();

const sub = emitter.subscribe("test", () => 100);

sub.unsubscribe();
sub.unsubscribe();

console.log(emitter.emit("test"));
```

Output:

```javascript
[]
```

Unsubscription is idempotent: calling it repeatedly has the same effect as calling it once.

## **5. Time and space complexity**

Let `n` represent the number of listeners registered for an event.

| Operation   | Complexity     | Explanation                  |
| ----------- | -------------- | ---------------------------- |
| Subscribe   | O(1) amortized | Add entry to array           |
| Emit        | O(n)           | Iterate through listeners    |
| Unsubscribe | O(n)           | Find and remove subscription |
| Check event | O(1) average   | Map lookup                   |
| Storage     | O(n)           | Store listener registrations |

The snapshot in `emit()` also requires O(n) additional space.

## **6. Senior React / Node.js interview follow-up questions**

| Interview question                            | Expected answer                                                                                                         |
| --------------------------------------------- | ----------------------------------------------------------------------------------------------------------------------- |
| Why use Map instead of an object?             | Map supports arbitrary keys and avoids object-prototype key collisions.                                                 |
| Why use Set?                                  | Prevent duplicate callback references, if that is the desired contract.                                                 |
| Why use an array?                             | Preserve registration order and allow duplicate subscriptions.                                                          |
| Why return an unsubscribe function?           | Gives the subscriber control over its own lifecycle.                                                                    |
| What is a closure in this implementation?     | The unsubscribe function retains access to the event name, listener collection, and subscription record.                |
| Why create a snapshot during emit?            | Prevent changes to the original collection from unexpectedly affecting iteration.                                       |
| What happens if a callback throws?            | In this implementation, the error propagates and later callbacks are skipped.                                           |
| How do you prevent memory leaks?              | Unsubscribe listeners when their lifecycle ends and remove empty event entries.                                         |
| How would you support asynchronous callbacks? | Add an `emitAsync()` method using `Promise.all()` or sequential `await`, depending on the required execution semantics. |

## **7. Important distinction: Custom EventEmitter vs Node.js EventEmitter**

Your implementation is a simplified custom event emitter, not a complete replacement for Node.js's built-in `EventEmitter`.

| Feature                 | Custom implementation | Node.js EventEmitter             |
| ----------------------- | --------------------- | -------------------------------- |
| Subscribe               | `subscribe()`         | `on()`                           |
| Emit                    | `emit()`              | `emit()`                         |
| Unsubscribe             | `unsubscribe()`       | `off()`                          |
| One-time listener       | Not implemented       | `once()`                         |
| Listener count          | Not implemented       | `listenerCount()`                |
| Multiple arguments      | Via an array          | Passed directly                  |
| Error event conventions | Not implemented       | Special `'error'` event behavior |

**Final interview takeaway:** The original implementation demonstrates Observer Pattern fundamentals. The improved version demonstrates subscription identity, independent cleanup, duplicate registration handling, predictable emission behavior, and lifecycle management—the details that distinguish a basic implementation from a senior-level one.

This statement means that **a senior JavaScript developer should understand not only how to implement an EventEmitter, but also how to make it reliable in real-world applications.**

Let's break down the five concepts.

### **1. Subscription identity**

Every subscription should have its own identity, even if the same callback is registered multiple times.

```javascript
const callback = () => console.log("Hello");

const sub1 = emitter.subscribe("event", callback);
const sub2 = emitter.subscribe("event", callback);
```

There are two independent subscriptions, even though both use the same function.

### **2. Independent cleanup**

Unsubscribing one subscription should not accidentally remove another.

```javascript
sub1.unsubscribe();

emitter.emit("event"); // sub2 still executes
```

This is why returning an unsubscribe function from `subscribe()` is useful.

### **3. Duplicate registration handling**

A `Set` prevents duplicate function references.

An array allows duplicate registrations.

| Requirement                                     | Suitable structure |
| ----------------------------------------------- | ------------------ |
| Same callback should execute only once          | Set                |
| Every subscription should execute independently | Array              |

The correct choice depends on the problem requirements.

### **4. Predictable emission behavior**

Consider a listener removing another listener while an event is being emitted.

A good implementation should explicitly define whether the removed listener executes during the current emission.

The improved implementation uses:

- A snapshot to preserve the original iteration order.
- An `active` flag to skip listeners unsubscribed before their turn.

### **5. Lifecycle management**

Listeners should not remain registered after the work that requires them has completed.

For example:

```javascript
function setupService(emitter) {
  const handleOrder = (order) => {
    console.log(order);
  };

  const subscription = emitter.subscribe(
    "order.created",
    handleOrder
  );

  return () => {
    subscription.unsubscribe();
  };
}

const cleanup = setupService(emitter);

// When service shuts down:
cleanup();
```

This prevents unnecessary listener retention and potential memory leaks.

## **Senior-level understanding**

**Basic developer**

Can implement subscribe, emit, and unsubscribe.

**Senior developer**

Also considers duplicate registrations, listener lifecycle, callback errors, mutation during emission, asynchronous execution, memory management, and API contracts.

**Interview-ready answer:**

"When implementing an EventEmitter, I would ensure each subscription has an independent identity and cleanup mechanism. I would define how duplicate callbacks are handled, use a snapshot during event emission to avoid unpredictable iteration behavior, and ensure listeners are removed when their lifecycle ends. I would also consider error handling, asynchronous callbacks, and memory leak prevention before using the implementation in production."
