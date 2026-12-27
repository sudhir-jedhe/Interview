***eventEmmiter1.md***

Below is a **clean implementation** of the `EventEmitter` class using a modern ES6 approach and also providing a prototype-based alternative. It incorporates the considerations and clarifications you outlined.

### Modern ES6 Class Implementation

```javascript
export default class EventEmitter {
  constructor() {
    // Use Object.create(null) to avoid prototype pollution.
    this._events = Object.create(null);
  }

  /**
   * Registers a listener for the given event.
   * @param {string} eventName - The name of the event.
   * @param {Function} listener - The callback function.
   * @returns {EventEmitter} - The instance for chaining.
   */
  on(eventName, listener) {
    if (!Object.hasOwn(this._events, eventName)) {
      this._events[eventName] = [];
    }
    this._events[eventName].push(listener);
    return this;
  }

  /**
   * Removes the first occurrence of the specified listener for the given event.
   * @param {string} eventName - The name of the event.
   * @param {Function} listener - The callback function to remove.
   * @returns {EventEmitter} - The instance for chaining.
   */
  off(eventName, listener) {
    if (!Object.hasOwn(this._events, eventName)) {
      return this;
    }

    const listeners = this._events[eventName];
    const index = listeners.findIndex((item) => item === listener);

    if (index !== -1) {
      listeners.splice(index, 1);
    }
    return this;
  }

  /**
   * Emits an event, invoking all registered listeners with the provided arguments.
   * @param {string} eventName - The name of the event.
   * @param {...any} args - Arguments to pass to the listeners.
   * @returns {boolean} - True if the event had listeners, false otherwise.
   */
  emit(eventName, ...args) {
    if (
      !Object.hasOwn(this._events, eventName) ||
      this._events[eventName].length === 0
    ) {
      return false;
    }

    const listeners = this._events[eventName].slice();
    listeners.forEach((listener) => listener.apply(null, args));
    return true;
  }
}
```

---

### Prototype-Based Implementation

```javascript
export default function EventEmitter() {
  this._events = Object.create(null);
}

/**
 * Registers a listener for the given event.
 * @param {string} eventName - The name of the event.
 * @param {Function} listener - The callback function.
 * @returns {EventEmitter} - The instance for chaining.
 */
EventEmitter.prototype.on = function (eventName, listener) {
  if (!Object.hasOwn(this._events, eventName)) {
    this._events[eventName] = [];
  }
  this._events[eventName].push(listener);
  return this;
};

/**
 * Removes the first occurrence of the specified listener for the given event.
 * @param {string} eventName - The name of the event.
 * @param {Function} listener - The callback function to remove.
 * @returns {EventEmitter} - The instance for chaining.
 */
EventEmitter.prototype.off = function (eventName, listener) {
  if (!Object.hasOwn(this._events, eventName)) {
    return this;
  }

  const listeners = this._events[eventName];
  const index = listeners.findIndex((item) => item === listener);

  if (index !== -1) {
    listeners.splice(index, 1);
  }
  return this;
};

/**
 * Emits an event, invoking all registered listeners with the provided arguments.
 * @param {string} eventName - The name of the event.
 * @param {...any} args - Arguments to pass to the listeners.
 * @returns {boolean} - True if the event had listeners, false otherwise.
 */
EventEmitter.prototype.emit = function (eventName, ...args) {
  if (
    !Object.hasOwn(this._events, eventName) ||
    this._events[eventName].length === 0
  ) {
    return false;
  }

  const listeners = this._events[eventName].slice();
  listeners.forEach((listener) => listener.apply(null, args));
  return true;
};
```

---

### Example Input/Output

```javascript
const emitter = new EventEmitter();

function greet(name) {
  console.log(`Hello, ${name}!`);
}

function farewell(name) {
  console.log(`Goodbye, ${name}!`);
}

// Register events
emitter.on("greet", greet).on("greet", farewell);

// Emit event
emitter.emit("greet", "Alice");
// Output:
// Hello, Alice!
// Goodbye, Alice!

// Remove one listener
emitter.off("greet", greet);

// Emit event again
emitter.emit("greet", "Bob");
// Output:
// Goodbye, Bob!

// Emit non-existent event
console.log(emitter.emit("nonexistent")); // Output: false
```

This clean implementation and demonstration showcase a fully functional `EventEmitter` that handles all outlined use cases and edge cases effectively.

******************

# **eventEmmiter1.md – EventEmitter using ES6 Class and Prototype**

This implementation demonstrates two ways to build a custom JavaScript EventEmitter:

1. **ES6 Class:** Uses modern class syntax.
2. **Prototype-based:** Uses constructor functions and `EventEmitter.prototype`.

Both implementations provide three core methods:

- `on()` – Register an event listener.
- `off()` – Remove an event listener.
- `emit()` – Execute registered listeners.

Let's understand the implementation, execution flow, important JavaScript concepts, and senior-level interview scenarios.

## **1. Understanding the internal data structure**

```javascript
this._events = Object.create(null);
```

The `_events` object stores event names as keys and listener arrays as values.

Example:

```javascript
{
  greet: [greet, farewell],
  login: [loginHandler],
  logout: [logoutHandler]
}
```

Why use `Object.create(null)` instead of `{}`?

A normal JavaScript object inherits properties from `Object.prototype`.

For example:

```javascript
const events = {};

console.log(events.toString);   // Inherited function
console.log(events.constructor); // Object constructor
```

This can cause unexpected behavior when event names overlap with inherited property names.

Using:

```javascript
const events = Object.create(null);
```

creates an object without a prototype.

```javascript
const events = Object.create(null);

console.log(events.toString);    // undefined
console.log(events.constructor); // undefined
```

This makes it suitable as a simple event registry.

## **2. Understanding each method**

### **A. on() – Register an event listener**

```javascript
on(eventName, listener) {
  if (!Object.hasOwn(this._events, eventName)) {
    this._events[eventName] = [];
  }

  this._events[eventName].push(listener);

  return this;
}
```

Execution:

```javascript
const emitter = new EventEmitter();

function greet() {
  console.log("Hello");
}

emitter.on("greet", greet);
```

Step-by-step:

1. Check whether the `greet` event exists.
2. If it doesn't exist, create an empty array.
3. Add the callback to the array.
4. Return `this` to support method chaining.

The internal structure becomes:

```javascript
{
  greet: [greet]
}
```

**Why return&#x20;**`this`**?**

It enables method chaining:

```javascript
emitter
  .on("greet", greet)
  .on("greet", farewell)
  .on("login", loginHandler);
```

### **B. off() – Remove an event listener**

```javascript
off(eventName, listener) {
  if (!Object.hasOwn(this._events, eventName)) {
    return this;
  }

  const listeners = this._events[eventName];

  const index = listeners.findIndex(
    (item) => item === listener
  );

  if (index !== -1) {
    listeners.splice(index, 1);
  }

  return this;
}
```

Consider:

```javascript
function greet() {
  console.log("Hello");
}

function farewell() {
  console.log("Goodbye");
}

emitter.on("message", greet);
emitter.on("message", farewell);

emitter.off("message", greet);
```

Before removal:

```javascript
{
  message: [greet, farewell]
}
```

After removal:

```javascript
{
  message: [farewell]
}
```

Important JavaScript concepts:

| Method        | Purpose                                    |
| ------------- | ------------------------------------------ |
| `findIndex()` | Finds the first matching listener index    |
| `splice()`    | Removes an element from the original array |
| `===`         | Compares callback references               |
| `return this` | Enables chaining                           |

**Important:** This implementation removes only the first occurrence of a callback.

For example:

```javascript
emitter.on("test", greet);
emitter.on("test", greet);

emitter.off("test", greet);
```

One registration remains.

This is consistent with the intended behavior documented in the implementation.

### **C. emit() – Execute event listeners**

```javascript
emit(eventName, ...args) {
  if (
    !Object.hasOwn(this._events, eventName) ||
    this._events[eventName].length === 0
  ) {
    return false;
  }

  const listeners = this._events[eventName].slice();

  listeners.forEach((listener) => {
    listener.apply(null, args);
  });

  return true;
}
```

This method is responsible for executing all listeners associated with an event.

Example:

```javascript
emitter.on("greet", (name) => {
  console.log("Hello", name);
});

emitter.on("greet", (name) => {
  console.log("Welcome", name);
});

emitter.emit("greet", "Alice");
```

Output:

```plaintext
Hello Alice
Welcome Alice
```

Three important concepts are involved here.

**1. Rest parameters**

```javascript
emit(eventName, ...args)
```

Collects multiple arguments into an array.

For example:

```javascript
emitter.emit("user", 101, "Sudhir", true);
```

Inside `emit()`:

```javascript
eventName = "user";

args = [101, "Sudhir", true];
```

**2. Array.slice()**

```javascript
const listeners = this._events[eventName].slice();
```

Creates a shallow copy of the listeners array.

Why?

Because listeners may be added or removed while an event is executing.

Using a snapshot makes the current emission operate on the listeners registered when the snapshot was created.

**3. Function.apply()**

```javascript
listener.apply(null, args);
```

Invokes the callback and passes the arguments individually.

Equivalent:

```javascript
listener(...args);
```

The `null` first argument means the callback is invoked with `null` as its `this` value in strict mode. In non-strict functions, `this` is generally substituted with the global object.

## **3. Important edge cases and corrections**

The implementation is good for an interview exercise, but the claim that it handles all edge cases is too broad.

| Issue                             | Current implementation                           | Suggested improvement                                                     |
| --------------------------------- | ------------------------------------------------ | ------------------------------------------------------------------------- |
| Invalid event name                | Not validated                                    | Validate input                                                            |
| Invalid listener                  | Not validated                                    | Check `typeof listener`                                                   |
| Duplicate callbacks               | Allowed                                          | Define expected behavior                                                  |
| Empty event arrays                | Not deleted                                      | Delete event key                                                          |
| Listener throws                   | Stops remaining listeners                        | Define error policy                                                       |
| Listener removes another listener | Removed listener may still execute from snapshot | Track active subscriptions if cancellation should take effect immediately |
| Listener context                  | Uses `null`                                      | Document callback `this` behavior                                         |

### **Issue 1: Missing validation**

Currently, this is allowed:

```javascript
emitter.on("test", "hello");
```

Later, calling `emit("test")` will throw because a string is not callable.

Improve it:

```javascript
on(eventName, listener) {
  if (
    typeof eventName !== "string" ||
    eventName.trim() === ""
  ) {
    throw new TypeError("Invalid event name");
  }

  if (typeof listener !== "function") {
    throw new TypeError("Listener must be a function");
  }

  if (!Object.hasOwn(this._events, eventName)) {
    this._events[eventName] = [];
  }

  this._events[eventName].push(listener);

  return this;
}
```

### **Issue 2: Empty event cleanup**

Currently:

```javascript
emitter.off("greet", greet);
```

If `greet` was the last listener, the event remains:

```javascript
{
  greet: []
}
```

This is not necessarily a memory leak, but it creates unnecessary entries.

Improve it:

```javascript
if (listeners.length === 0) {
  delete this._events[eventName];
}
```

### **Issue 3: Listener throws an error**

Consider:

```javascript
emitter.on("test", () => {
  console.log("First");
});

emitter.on("test", () => {
  throw new Error("Something went wrong");
});

emitter.on("test", () => {
  console.log("Third");
});

emitter.emit("test");
```

The third listener will not execute because the exception propagates.

This is similar to Node.js EventEmitter's normal synchronous error behavior.

If you want independent listener execution, use:

```javascript
for (const listener of listeners) {
  try {
    listener(...args);
  } catch (error) {
    console.error("Listener error:", error);
  }
}
```

This changes the error semantics, so it should be a deliberate design decision.

### **Issue 4: Listener removal during emission**

Consider:

```javascript
const emitter = new EventEmitter();

function listener1() {
  console.log("Listener 1");
  emitter.off("test", listener2);
}

function listener2() {
  console.log("Listener 2");
}

emitter.on("test", listener1);
emitter.on("test", listener2);

emitter.emit("test");
```

Output:

```plaintext
Listener 1
Listener 2
```

Why does listener 2 still execute?

Because `emit()` creates a snapshot using `slice()` before invoking callbacks.

Removing listener 2 from the original array does not remove it from the copied array.

This is an important interview discussion: **snapshot iteration and immediate cancellation are two different requirements.**

## **4. Improved implementation**

This version adds validation, event cleanup, and an explicit active flag.

```javascript
class EventEmitter {
  constructor() {
    this._events = Object.create(null);
  }

  on(eventName, listener) {
    if (
      typeof eventName !== "string" ||
      eventName.trim() === ""
    ) {
      throw new TypeError("Invalid event name");
    }

    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }

    if (!Object.hasOwn(this._events, eventName)) {
      this._events[eventName] = [];
    }

    const subscription = {
      listener,
      active: true
    };

    this._events[eventName].push(subscription);

    return this;
  }

  off(eventName, listener) {
    const subscriptions = this._events[eventName];

    if (!subscriptions) {
      return this;
    }

    const index = subscriptions.findIndex(
      (subscription) =>
        subscription.listener === listener &&
        subscription.active
    );

    if (index !== -1) {
      subscriptions[index].active = false;
      subscriptions.splice(index, 1);
    }

    if (subscriptions.length === 0) {
      delete this._events[eventName];
    }

    return this;
  }

  emit(eventName, ...args) {
    const subscriptions = this._events[eventName];

    if (!subscriptions || subscriptions.length === 0) {
      return false;
    }

    const snapshot = [...subscriptions];

    for (const subscription of snapshot) {
      if (!subscription.active) continue;

      subscription.listener(...args);
    }

    return true;
  }
}
```

This version preserves the original behavior of propagating listener errors while ensuring that listeners removed before their turn are skipped.

## **5. ES6 Class vs Prototype-based implementation**

Both approaches use JavaScript's prototype system internally.

| Feature     | ES6 Class                   | Prototype-based             |
| ----------- | --------------------------- | --------------------------- |
| Syntax      | `class EventEmitter {}`     | Constructor function        |
| Methods     | Declared inside class       | Assigned to prototype       |
| Memory      | Methods shared on prototype | Methods shared on prototype |
| Inheritance | `extends` and `super`       | Prototype chain             |
| Constructor | `constructor()`             | Function constructor        |
| Readability | Modern, cleaner syntax      | More explicit               |

Example:

**ES6 class**

```javascript
class EventEmitter {
  constructor() {
    this.events = {};
  }

  on(eventName, callback) {
    // Implementation
  }
}
```

**Prototype-based**

```javascript
function EventEmitter() {
  this.events = {};
}

EventEmitter.prototype.on = function (
  eventName,
  callback
) {
  // Implementation
};
```

Both share the `on` method through their prototype rather than creating a separate method for every instance.

Example:

```javascript
const emitter1 = new EventEmitter();
const emitter2 = new EventEmitter();

console.log(
  emitter1.on === emitter2.on
); // true
```

## **6. Real-world React / Full Stack scenario**

Imagine an e-commerce application.

When a user completes an order, multiple modules need to react:

- Inventory module updates stock.
- Notification module sends an email.
- Analytics module records the purchase.
- UI module displays order confirmation.

```javascript
const emitter = new EventEmitter();

emitter.on("orderCreated", (order) => {
  console.log("Updating inventory:", order.id);
});

emitter.on("orderCreated", (order) => {
  console.log("Sending confirmation:", order.id);
});

emitter.on("orderCreated", (order) => {
  console.log("Tracking analytics:", order.id);
});

// Order service
function createOrder(order) {
  // Save order to database first
  emitter.emit("orderCreated", order);
}

createOrder({
  id: 101,
  amount: 5000
});
```

This demonstrates loose coupling: the order creation logic doesn't need to know the internal implementation of each listener.

**Production distinction:** This is an in-memory event emitter. It does not provide persistence, retries, or guaranteed delivery. For communication between independent backend services, use a message broker or durable event infrastructure.

## **7. Senior JavaScript interview questions**

| Interview question                           | Key concept to explain                     |
| -------------------------------------------- | ------------------------------------------ |
| Why use `Object.create(null)`?               | Avoid inherited properties                 |
| Why use `slice()` in `emit()`?               | Snapshot iteration                         |
| Why use `findIndex()`?                       | Find a specific callback reference         |
| Difference between `splice()` and `slice()`? | Mutation vs copying                        |
| Why return `this` from `on()`?               | Method chaining                            |
| What does `emit()` return?                   | Whether listeners existed                  |
| Can duplicate listeners be registered?       | Yes, array allows duplicates               |
| What happens if a listener throws?           | Execution stops unless error is caught     |
| How do you implement `once()`?               | Unsubscribe before callback invocation     |
| How do you avoid memory leaks?               | Unsubscribe and remove empty event entries |

## **8. Quick revision sheet**

**EventEmitter methods**

`on(event, callback)`

Register

`off(event, callback)`

Remove

`emit(event, ...args)`

Execute

**JavaScript concepts tested**

- `Object.create(null)`
- `Object.hasOwn()`
- `Array.push()`
- `Array.findIndex()`
- `Array.splice()`
- `Array.slice()`
- Rest parameters
- `Function.apply()`
- Prototype chain
- Method chaining

**Most important interview distinction:** `on()` registers a callback, `off()` removes a registration, and `emit()` synchronously invokes a snapshot of the registered callbacks. This implementation is a simplified custom EventEmitter, not a complete replacement for Node.js's built-in EventEmitter.
