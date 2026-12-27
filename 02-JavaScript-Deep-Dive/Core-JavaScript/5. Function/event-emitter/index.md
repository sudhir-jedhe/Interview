***index.md***

// In the observer pattern (also commonly known as the publish-subscribe model), we can observe/subscribe to events emitted by publishers and execute code whenever an event happens.

// Implement an EventEmitter class similar to the one in Node.js that follows such an observer pattern.

// Example usage of the EventEmitter class:

// const emitter = new EventEmitter();

// function addTwoNumbers(a, b) {
//   console.log(`The sum is ${a + b}`);
// }
// emitter.on('foo', addTwoNumbers);
// emitter.emit('foo', 2, 5);
// // > "The sum is 7"

// emitter.on('foo', (a, b) => console.log(`The product is ${a * b}`));
// emitter.emit('foo', 4, 5);
// // > "The sum is 9"
// // > "The product is 20"

// emitter.off('foo', addTwoNumbers);
// emitter.emit('foo', -3, 9);
// // > "The product is -27"
// Implement the following APIs:

// new EventEmitter()
// Creates an instance of the EventEmitter class. Events and listeners are isolated within the EventEmitter instances they're added to, aka listeners shouldn't react to events emitted by other EventEmitter instances.

// emitter.on(eventName, listener)
// Adds a callback function (listener) that will be invoked when an event with the name eventName is emitted.

// Parameter Type Description
// eventName string The name of the event.
// listener Function The callback function to be invoked when the event occurs.
// Returns the EventEmitter instance so that calls can be chained.

// emitter.off(eventName, listener)
// Removes the specified listener from the list of listeners for the event with the name eventName.

// Parameter Type Description
// eventName string The name of the event.
// listener Function Callback function to be removed from the list of listeners for the event.
// Returns the EventEmitter instance so that calls can be chained.

// emitter.emit(eventName[, ...args])
// Invokes each of the listeners listening to eventName with the supplied arguments in order.

// Parameter Type Description
// eventName string The name of the event.
// ...args any Arguments to invoke the list of listener functions with.
// Returns true if the event had listeners, false otherwise.

*******************

# **index.md – Implementing a Node.js-like EventEmitter**

This is a classic JavaScript machine-coding interview question. The goal is to implement an `EventEmitter` class that supports event registration, event removal, and event execution.

For a senior JavaScript interview, focus on more than just writing the three methods. Understand **listener identity, duplicate subscriptions, execution order, instance isolation, and listener modification during emission.**

## **1. Understand the requirements**

We need to implement four things:

| API                        | Responsibility                          | Return value |
| -------------------------- | --------------------------------------- | ------------ |
| `new EventEmitter()`       | Create an independent emitter instance  | New instance |
| `on(eventName, listener)`  | Register a listener                     | `this`       |
| `off(eventName, listener)` | Remove the specified listener           | `this`       |
| `emit(eventName, ...args)` | Execute listeners in registration order | Boolean      |

### **Example**

```javascript
const emitter = new EventEmitter();

function add(a, b) {
  console.log(a + b);
}

emitter.on("foo", add);

emitter.emit("foo", 2, 5);
// 7

emitter.off("foo", add);

emitter.emit("foo", 2, 5);
// No output
```

## **2. Recommended implementation**

For this problem, an array of listener functions stored in a `Map` is a simple and effective solution.

```javascript
class EventEmitter {
  constructor() {
    // Each instance gets its own event registry.
    this.events = new Map();
  }

  on(eventName, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }

    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    this.events.get(eventName).push(listener);

    return this;
  }

  off(eventName, listener) {
    const listeners = this.events.get(eventName);

    if (!listeners) {
      return this;
    }

    // Remove the most recently registered matching listener.
    const index = listeners.lastIndexOf(listener);

    if (index !== -1) {
      listeners.splice(index, 1);
    }

    // Clean up empty event entries.
    if (listeners.length === 0) {
      this.events.delete(eventName);
    }

    return this;
  }

  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);

    if (!listeners || listeners.length === 0) {
      return false;
    }

    // Take a snapshot to avoid iteration issues
    // when listeners modify subscriptions.
    const snapshot = [...listeners];

    for (const listener of snapshot) {
      listener(...args);
    }

    return true;
  }
}
```

**Important compatibility note:** The implementation above chooses to remove the most recently registered matching callback, which matches Node.js `EventEmitter.removeListener()` behavior for duplicate registrations. If an interview platform explicitly expects removal of the first or all matching registrations, adjust `lastIndexOf()` accordingly.

## **3. Step-by-step explanation**

### **A. Constructor – Instance isolation**

```javascript
constructor() {
  this.events = new Map();
}
```

Each EventEmitter instance gets its own `Map`.

Example:

```javascript
const emitter1 = new EventEmitter();
const emitter2 = new EventEmitter();

emitter1.on("login", () => {
  console.log("Emitter 1 login");
});

emitter2.emit("login");
```

Output:

```plaintext
```

Nothing is printed because `emitter2` has no listeners.

This satisfies the instance-isolation requirement.

**Interview question: Why not declare&#x20;**`events`**&#x20;as a static property?**

Because a static property is shared by all instances.

```javascript
class EventEmitter {
  static events = new Map();
}
```

That would cause listeners registered through one instance to be visible to another instance, violating the requirement.

### **B. on() – Register a listener**

```javascript
on(eventName, listener) {
  if (!this.events.has(eventName)) {
    this.events.set(eventName, []);
  }

  this.events.get(eventName).push(listener);

  return this;
}
```

Suppose:

```javascript
emitter.on("foo", add);
emitter.on("foo", multiply);
```

The internal `Map` looks like this:

```javascript
Map {
  "foo" => [add, multiply]
}
```

Why use an array?

- Maintains registration order.
- Allows duplicate callback registrations.
- Supports iteration.
- Allows removal by callback reference.

Why return `this`?

It supports method chaining:

```javascript
emitter
  .on("foo", add)
  .on("foo", multiply)
  .on("bar", handleBar);
```

### **C. off() – Remove a listener**

```javascript
off(eventName, listener) {
  const listeners = this.events.get(eventName);

  if (!listeners) {
    return this;
  }

  const index = listeners.lastIndexOf(listener);

  if (index !== -1) {
    listeners.splice(index, 1);
  }

  if (listeners.length === 0) {
    this.events.delete(eventName);
  }

  return this;
}
```

Important concepts:

| Method          | Explanation                                  |
| --------------- | -------------------------------------------- |
| `Map.get()`     | Retrieves listeners for an event             |
| `lastIndexOf()` | Finds the last matching callback             |
| `splice()`      | Removes the matching callback                |
| `Map.delete()`  | Removes an event with no remaining listeners |

**Why&#x20;**`lastIndexOf()`**&#x20;instead of&#x20;**`indexOf()`**?**

Consider duplicate registration:

```javascript
function greet() {
  console.log("Hello");
}

emitter.on("message", greet);
emitter.on("message", greet);
emitter.on("message", greet);

emitter.off("message", greet);
```

Before removal:

```javascript
[greet, greet, greet]
```

After removal:

```javascript
[greet, greet]
```

Only the most recently registered occurrence is removed.

This matches Node.js's behavior for removing duplicate registrations.

### **D. emit() – Execute listeners**

```javascript
emit(eventName, ...args) {
  const listeners = this.events.get(eventName);

  if (!listeners || listeners.length === 0) {
    return false;
  }

  const snapshot = [...listeners];

  for (const listener of snapshot) {
    listener(...args);
  }

  return true;
}
```

Consider:

```javascript
function add(a, b) {
  console.log(`Sum: ${a + b}`);
}

function multiply(a, b) {
  console.log(`Product: ${a * b}`);
}

emitter.on("calculate", add);
emitter.on("calculate", multiply);

emitter.emit("calculate", 4, 5);
```

Execution:

1. Retrieve the listeners associated with `calculate`.
2. Verify that listeners exist.
3. Create a copy of the listener array.
4. Execute each callback in registration order.
5. Return `true`.

Output:

```plaintext
Sum: 9
Product: 20
```

### **E. Why use a snapshot?**

```javascript
const snapshot = [...listeners];
```

This is one of the most important concepts in this interview question.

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

Why?

Because `snapshot` already contains both listeners.

Removing `listener2` from the original array does not remove it from the copied array.

This is also consistent with Node.js EventEmitter's documented behavior: listeners that were already registered when an emission began can still be called even if removed during that emission.

## **4. Complete execution walkthrough**

Let's trace the exact example from your problem.

```javascript
const emitter = new EventEmitter();

function addTwoNumbers(a, b) {
  console.log(`The sum is ${a + b}`);
}

emitter.on("foo", addTwoNumbers);

emitter.emit("foo", 2, 5);

emitter.on("foo", (a, b) => {
  console.log(`The product is ${a * b}`);
});

emitter.emit("foo", 4, 5);

emitter.off("foo", addTwoNumbers);

emitter.emit("foo", -3, 9);
```

EXECUTION TRACE

| Operation                | Listeners stored for `foo`  |
| ------------------------ | --------------------------- |
| Initial state            | `[]`                        |
| Register `addTwoNumbers` | `[addTwoNumbers]`           |
| First emit               | `[addTwoNumbers]`           |
| Register multiplication  | `[addTwoNumbers, multiply]` |
| Second emit              | `[addTwoNumbers, multiply]` |
| Remove addition          | `[multiply]`                |
| Third emit               | `[multiply]`                |

Output:

```plaintext
The sum is 7
The sum is 9
The product is 20
The product is -27
```

## **5. Important edge cases to test**

These are useful test cases for a senior-level machine-coding interview.

### **Test 1: Emitting an event without listeners**

```javascript
const emitter = new EventEmitter();

console.log(emitter.emit("unknown"));
```

Expected:

```javascript
false
```

### **Test 2: Duplicate listeners**

```javascript
const emitter = new EventEmitter();

function greet() {
  console.log("Hello");
}

emitter.on("greet", greet);
emitter.on("greet", greet);

emitter.emit("greet");
```

Expected:

```plaintext
Hello
Hello
```

### **Test 3: Remove only one duplicate**

```javascript
emitter.off("greet", greet);

emitter.emit("greet");
```

Expected:

```plaintext
Hello
```

### **Test 4: Remove an unregistered listener**

```javascript
function unknown() {}

emitter.off("greet", unknown);
```

Expected: No error. The existing registrations remain unchanged.

### **Test 5: Remove the last listener**

```javascript
emitter.off("greet", greet);

console.log(emitter.emit("greet"));
```

Expected:

```javascript
false
```

### **Test 6: Method chaining**

```javascript
emitter
  .on("test", () => console.log("First"))
  .on("test", () => console.log("Second"))
  .emit("test");
```

Expected:

```plaintext
First
Second
```

### **Test 7: Listener throws an exception**

```javascript
emitter.on("test", () => {
  console.log("First");
});

emitter.on("test", () => {
  throw new Error("Something failed");
});

emitter.on("test", () => {
  console.log("Third");
});

emitter.emit("test");
```

Expected:

```plaintext
First
```

The error propagates, so the third listener does not execute.

This matches Node.js EventEmitter's ordinary synchronous listener behavior.

## **6. A more Node.js-compatible version**

There is one additional improvement worth knowing.

In Node.js, a regular event listener is called with the EventEmitter instance as its `this` value.

The earlier implementation:

```javascript
listener(...args);
```

does not reproduce that behavior.

Use:

```javascript
listener.apply(this, args);
```

Here is the complete version with that improvement and input validation:

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(eventName, listener) {
    if (typeof eventName !== "string") {
      throw new TypeError("Event name must be a string");
    }

    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }

    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    this.events.get(eventName).push(listener);

    return this;
  }

  off(eventName, listener) {
    const listeners = this.events.get(eventName);

    if (!listeners) {
      return this;
    }

    const index = listeners.lastIndexOf(listener);

    if (index !== -1) {
      listeners.splice(index, 1);
    }

    if (listeners.length === 0) {
      this.events.delete(eventName);
    }

    return this;
  }

  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);

    if (!listeners || listeners.length === 0) {
      return false;
    }

    const snapshot = [...listeners];

    for (const listener of snapshot) {
      listener.apply(this, args);
    }

    return true;
  }
}
```

For example:

```javascript
const emitter = new EventEmitter();

emitter.on("test", function () {
  console.log(this === emitter);
});

emitter.emit("test");
```

Output:

```javascript
true
```

This version is closer to Node.js's standard listener invocation semantics.

It is still a simplified implementation: it does not implement `once()`, special `'error'` handling, listener limits, or every other Node.js EventEmitter API.

## **7. Complexity analysis**

Let `n` represent the number of listeners registered for a particular event.

| Method            | Time complexity | Explanation                |
| ----------------- | --------------- | -------------------------- |
| Constructor       | O(1)            | Creates a Map              |
| `on()`            | O(1) amortized  | Map lookup and array push  |
| `off()`           | O(n)            | Search and remove listener |
| `emit()`          | O(n)            | Execute every listener     |
| Snapshot creation | O(n)            | Copies listener array      |

Space complexity:

- Event storage: O(L), where L is the total number of registrations.
- Emission snapshot: O(n) additional space.

## **8. Senior JavaScript interview questions**

**Q1. Why use Map instead of an object?**

Map avoids inherited property collisions, supports direct event-key lookup, and provides convenient methods such as `get()`, `set()`, and `delete()`.

**Q2. Why use an array instead of a Set?**

An array supports duplicate callback registrations. A Set of callback functions would prevent registering the same function more than once.

**Q3. What is the difference between&#x20;**`indexOf()`**&#x20;and&#x20;**`lastIndexOf()`**?**

`indexOf()` finds the first occurrence. `lastIndexOf()` finds the last occurrence. Node.js removes the most recently added matching listener.

**Q4. Why use&#x20;**`splice()`**&#x20;instead of&#x20;**`filter()`**?**

`splice()` removes a specific occurrence in place. `filter()` creates a new array and can remove every matching occurrence.

**Q5. Why return&#x20;**`this`**?**

To support method chaining.

**Q6. What is the purpose of&#x20;**`...args`**?**

It collects multiple arguments into an array, allowing listeners to receive any number of arguments.

**Q7. What happens if a listener is removed while emit() is executing?**

With snapshot iteration, a listener already present in the snapshot can still execute during that emission.

**Q8. What happens if a listener registers another listener while emit() is executing?**

The newly registered listener will not execute during the current emission because it was not included in the snapshot.

**Q9. Is EventEmitter asynchronous?**

No. Normal Node.js EventEmitter listeners execute synchronously in registration order. An asynchronous callback can start asynchronous work, but `emit()` does not await its Promise.

**Q10. How would you implement once()?**

Register a wrapper that removes itself before calling the original callback. Removing it before invocation prevents repeated execution if the callback recursively emits the same event.

## **9. Comparison with your previous EventEmitter implementations**

You have now explored several variations of the same problem.

| Implementation         | Storage                           | Duplicate registrations | Removal behavior                   |
| ---------------------- | --------------------------------- | ----------------------- | ---------------------------------- |
| `eventEmmiter.md`      | Object + Array                    | Allowed                 | Removes all matches                |
| `eventEmmiter1.md`     | Null-prototype object + Array     | Allowed                 | Removes first match                |
| `EventEmitter3.md`     | Map + Set of subscription objects | Allowed                 | Independent subscription removal   |
| `index.md` recommended | Map + Array                       | Allowed                 | Removes last matching registration |

The key lesson is that different data structures create different event semantics.

- **Array of callbacks:** Easy to implement; supports duplicates.
- **Set of callbacks:** Prevents duplicate function registrations.
- **Set of subscription objects:** Allows duplicate callbacks with independent subscription identities.
- **Map of event names to arrays:** Convenient, flexible event registry.

## **10. Final interview takeaway**

For this particular coding problem, remember this implementation pattern:

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(eventName, listener) {
    if (!this.events.has(eventName)) {
      this.events.set(eventName, []);
    }

    this.events.get(eventName).push(listener);

    return this;
  }

  off(eventName, listener) {
    const listeners = this.events.get(eventName);

    if (!listeners) return this;

    const index = listeners.lastIndexOf(listener);

    if (index !== -1) {
      listeners.splice(index, 1);
    }

    if (listeners.length === 0) {
      this.events.delete(eventName);
    }

    return this;
  }

  emit(eventName, ...args) {
    const listeners = this.events.get(eventName);

    if (!listeners?.length) return false;

    [...listeners].forEach(listener => {
      listener.apply(this, args);
    });

    return true;
  }
}
```

**The five concepts interviewers are testing:**

1. Map and array data structures.
2. Callback reference equality.
3. Rest parameters and function invocation.
4. Array copying and mutation during iteration.
5. Listener registration, removal, and lifecycle management.

**Senior-level insight:** The difficult part of EventEmitter is not implementing `on()`, `off()`, and `emit()`. It is defining exactly what happens when listeners are duplicated, removed, or added while an event is being emitted.
