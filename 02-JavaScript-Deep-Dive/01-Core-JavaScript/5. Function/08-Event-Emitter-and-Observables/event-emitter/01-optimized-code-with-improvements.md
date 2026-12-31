Your implementation of the `EventEmitter` class provides the essential functionalities of an event system. However, there are some improvements to ensure consistency and handle edge cases effectively:

### Optimized Code with Improvements

```javascript
class EventEmitter {
    constructor() {
        this.events = {}; // Object to hold event listeners
    }

    /**
     * Add an event listener for the specified event.
     * @param {string} eventName - The name of the event.
     * @param {Function} listener - The callback function for the event.
     */
    on(eventName, listener) {
        if (typeof eventName !== 'string' || typeof listener !== 'function') {
            throw new Error('Event name must be a string and listener must be a function');
        }

        if (!this.events[eventName]) {
            this.events[eventName] = [];
        }

        this.events[eventName].push({ listener, once: false });
    }

    /**
     * Add a one-time event listener for the specified event.
     * @param {string} eventName - The name of the event.
     * @param {Function} listener - The callback function for the event.
     */
    once(eventName, listener) {
        if (typeof eventName !== 'string' || typeof listener !== 'function') {
            throw new Error('Event name must be a string and listener must be a function');
        }

        if (!this.events[eventName]) {
            this.events[eventName] = [];
        }

        this.events[eventName].push({ listener, once: true });
    }

    /**
     * Emit an event, calling all registered listeners with the provided arguments.
     * @param {string} eventName - The name of the event.
     * @param {...any} args - Arguments to pass to the listeners.
     */
    emit(eventName, ...args) {
        if (!this.events[eventName]) return;

        // Create a copy of the listeners to prevent issues with mutation during iteration
        const listeners = [...this.events[eventName]];

        listeners.forEach(({ listener, once }, index) => {
            listener(...args);
            if (once) {
                this.off(eventName, listener);
            }
        });
    }

    /**
     * Remove an event listener for the specified event.
     * @param {string} eventName - The name of the event.
     * @param {Function} listener - The listener function to remove.
     */
    off(eventName, listener) {
        if (!this.events[eventName]) return;

        this.events[eventName] = this.events[eventName].filter(event => event.listener !== listener);

        // Clean up empty arrays to prevent memory leaks
        if (this.events[eventName].length === 0) {
            delete this.events[eventName];
        }
    }
}

// Example Usage
const emitter = new EventEmitter();

const onCallback = (msg) => console.log(`On: ${msg}`);
const onceCallback = (msg) => console.log(`Once: ${msg}`);

emitter.on("greet", onCallback);
emitter.once("greet", onceCallback);

emitter.emit("greet", "Hello"); // Logs: "On: Hello" and "Once: Hello"
emitter.emit("greet", "Hi");    // Logs: "On: Hi"

emitter.off("greet", onCallback);
emitter.emit("greet", "Hey");   // No output
```

### Key Improvements

1. **Non-Mutating Iteration in `emit`**:
   - Made a copy of the event listeners before iterating to avoid mutation issues when removing listeners during execution.

2. **Edge Case Handling in `off`**:
   - Ensured that empty arrays are cleaned up after removing listeners.

3. **Error Handling**:
   - Ensured appropriate errors are thrown for invalid input types.

4. **Readability**:
   - Added comments for better understanding of the code.

5. **Consistency**:
   - Used the `off` method in `emit` for removing one-time listeners to avoid duplicate logic.

This version is robust, efficient, and easier to maintain.

*******************

# **6.md – Custom EventEmitter with **`on()`**, **`once()`**, **`off()`**, and **`emit()`

This implementation introduces an important feature compared with your previous `4.md` and `5.md` implementations: **one-time event subscriptions using **`once()`.

It follows the familiar Node.js EventEmitter API.

However, there are a few bugs and edge cases worth fixing before considering it interview-ready.

## **1. Understand the implementation**

The event storage looks like this:

```javascript
{
  greet: [
    { listener: onCallback, once: false },
    { listener: onceCallback, once: true }
  ]
}
```

| Method   | Responsibility                         |
| -------- | -------------------------------------- |
| `on()`   | Register a persistent listener         |
| `once()` | Register a listener that executes once |
| `emit()` | Execute registered listeners           |
| `off()`  | Remove a registered listener           |

## **2. Important problems in the original implementation**

### **Problem 1: One-time listener can execute multiple times**

Consider this code:

```javascript
const emitter = new EventEmitter();

emitter.once("greet", () => {
  console.log("Hello");
});

emitter.emit("greet");
emitter.emit("greet");
```

The original implementation removes the listener after invoking it:

```javascript
listener(...args);

if (once) {
  this.off(eventName, listener);
}
```

This works in the normal case, but consider a recursive emission:

```javascript
const emitter = new EventEmitter();

emitter.once("test", () => {
  console.log("Executed");

  emitter.emit("test");
});

emitter.emit("test");
```

Because the one-time listener is removed only after its callback finishes, the recursive `emit()` can invoke it again.

**Fix:** Remove the one-time listener before executing its callback.

### **Problem 2: Removing listeners during emission**

The implementation creates a snapshot:

```javascript
const listeners = [...this.events[eventName]];
```

This is useful because it protects iteration from modifications to the original array.

However, the snapshot also means that a listener removed by another listener can still execute during the current emission.

That behavior should be explicitly defined.

### **Problem 3: Duplicate callback registrations**

```javascript
const callback = () => console.log("Hello");

emitter.on("greet", callback);
emitter.on("greet", callback);

emitter.off("greet", callback);
```

The original `off()` removes both registrations.

This may be acceptable if the API defines `off()` as removing all registrations of that function. However, Node.js-style EventEmitter behavior removes one matching registration per call.

### **Problem 4: Using a normal object for event storage**

```javascript
this.events = {};
```

A normal object has inherited properties and special property names.

For example, event names such as `"constructor"` and `"toString"` can cause unexpected behavior.

**Better:** Use `Map` for event storage.

## **3. Improved senior-level implementation**

This version supports:

- Persistent listeners.
- One-time listeners.
- Duplicate callback registrations.
- Removing one registration at a time.
- Cleanup of empty event entries.
- Safe recursive emission for one-time listeners.
- Snapshot-based iteration.

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(eventName, listener) {
    this.validate(eventName, listener);

    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    const subscription = {
      listener,
      once: false,
      active: true
    };

    this.events.get(eventName).push(subscription);

    return this;
  }

  once(eventName, listener) {
    this.validate(eventName, listener);

    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    const subscription = {
      listener,
      once: true,
      active: true
    };

    this.events.get(eventName).push(subscription);

    return this;
  }

  emit(eventName, ...args) {
    const subscriptions = this.events.get(eventName);

    if (!subscriptions || subscriptions.length === 0) {
      return false;
    }

    const snapshot = [...subscriptions];

    for (const subscription of snapshot) {
      if (!subscription.active) continue;

      // Remove one-time listener before invoking it.
      if (subscription.once) {
        this.removeSubscription(eventName, subscription);
      }

      subscription.listener(...args);
    }

    return true;
  }

  off(eventName, listener) {
    const subscriptions = this.events.get(eventName);

    if (!subscriptions) return this;

    // Remove the most recently registered matching listener.
    const subscription = [...subscriptions]
      .reverse()
      .find(item => item.listener === listener);

    if (subscription) {
      this.removeSubscription(eventName, subscription);
    }

    return this;
  }

  removeSubscription(eventName, subscription) {
    if (!subscription.active) return;

    subscription.active = false;

    const subscriptions = this.events.get(eventName);

    if (!subscriptions) return;

    const index = subscriptions.indexOf(subscription);

    if (index !== -1) {
      subscriptions.splice(index, 1);
    }

    if (subscriptions.length === 0) {
      this.events.delete(eventName);
    }
  }

  validate(eventName, listener) {
    if (typeof eventName !== "string" || !eventName) {
      throw new TypeError("Event name must be a non-empty string");
    }

    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }
  }
}
```

**Note:** This implementation uses a deliberate emission policy: listeners removed before their turn are skipped, while listeners added during emission wait until the next emission. Callback exceptions propagate and stop subsequent listener execution.

## **4. Test important scenarios**

### **Test 1: Persistent listener**

```javascript
const emitter = new EventEmitter();

emitter.on("greet", (name) => {
  console.log(`Hello ${name}`);
});

emitter.emit("greet", "John");
emitter.emit("greet", "David");
```

Output:

```plaintext
Hello John
Hello David
```

### **Test 2: One-time listener**

```javascript
const emitter = new EventEmitter();

emitter.once("greet", (name) => {
  console.log(`Hello ${name}`);
});

emitter.emit("greet", "John");
emitter.emit("greet", "David");
```

Output:

```plaintext
Hello John
```

### **Test 3: Recursive emission**

```javascript
const emitter = new EventEmitter();

emitter.once("test", () => {
  console.log("Executed");

  emitter.emit("test");
});

emitter.emit("test");
```

Output:

```plaintext
Executed
```

The listener is removed before its callback executes, preventing recursive invocation.

### **Test 4: Duplicate listeners**

```javascript
const emitter = new EventEmitter();

const callback = () => console.log("Hello");

emitter.on("greet", callback);
emitter.on("greet", callback);

emitter.emit("greet");

emitter.off("greet", callback);

emitter.emit("greet");
```

Output:

```plaintext
Hello
Hello
Hello
```

The first emission executes two registrations. The second executes one remaining registration.

### **Test 5: Event names that are object properties**

```javascript
const emitter = new EventEmitter();

emitter.on("constructor", () => {
  console.log("Constructor event");
});

emitter.emit("constructor");
```

Output:

```plaintext
Constructor event
```

Using `Map` avoids inherited object-property collisions.

## **5. Compare your EventEmitter implementations (4.md, 5.md, 6.md)**

| Feature                   | 4.md              | 5.md            | 6.md                 |
| ------------------------- | ----------------- | --------------- | -------------------- |
| Subscribe                 | `subscribe()`     | `subscribe()`   | `on()`               |
| Emit                      | Yes               | Yes             | Yes                  |
| Unsubscribe               | `unsubscribe()`   | `release()`     | `off()`              |
| Duplicate registrations   | Set prevents them | Supported       | Supported            |
| One-time listener         | No                | No              | Yes                  |
| Multiple arguments        | Array             | Rest parameters | Rest parameters      |
| Empty event cleanup       | Yes               | Yes             | Yes                  |
| Recursive once protection | N/A               | N/A             | Needs correction     |
| Uses Map                  | Yes               | Yes             | Original uses object |

## **6. Time complexity**

Let `n` represent the number of listeners for an event.

| Operation           | Complexity     |
| ------------------- | -------------- |
| `on()`              | O(1) amortized |
| `once()`            | O(1) amortized |
| `emit()`            | O(n)           |
| `off()`             | O(n)           |
| Remove subscription | O(n)           |
| Event lookup        | O(1) average   |

The snapshot created by `emit()` requires O(n) additional space.

## **7. Senior-level interview questions**

**Q1. What is the difference between **`on()`** and **`once()`**?**

`on()` registers a persistent listener. `once()` automatically removes its registration before executing its callback.

**Q2. Why should a once listener be removed before callback execution?**

To prevent recursive event emission from invoking the same one-time listener again.

**Q3. Why use Map instead of an object?**

Map avoids inherited property collisions and provides direct event-key management.

**Q4. Why create a snapshot during emission?**

To ensure that additions and removals during callbacks do not corrupt the current iteration. Additional rules, such as skipping listeners already removed, can be implemented with subscription identity and an active flag.

**Q5. How does Node.js handle listener errors?**

Normal listener exceptions propagate from `emit()`. Node.js also has special behavior for the `'error'` event: emitting it without a registered error listener throws.

**Q6. How can you prevent memory leaks?**

Remove listeners when they are no longer required, clean up empty event collections, and avoid registering listeners repeatedly without cleanup.

## **8. What you should remember from 6.md**

## **EventEmitter interview revision**

- `on()` → Persistent listener.
- `once()` → Execute once.
- `off()` → Remove listener.
- `emit()` → Trigger event.
- `Map` → Store events.
- `Array` → Preserve registration order and duplicates.
- `active` → Track subscription lifecycle.
- Snapshot → Stabilize iteration.
- Remove before execution → Prevent recursive `once()` invocation.

**Senior interview takeaway:** The most important concept in this implementation is subscription lifecycle management. A robust EventEmitter must define what happens when listeners are added, removed, duplicated, recursively invoked, or removed during event emission.
