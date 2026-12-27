***eventEmmiter.md***

Here's a complete implementation of the `EventEmitter` class in JavaScript based on the requirements and features outlined above.

### Implementation

```javascript
class EventEmitter {
  constructor() {
    // Store events and their associated listeners
    this.events = {};
  }

  /**
   * Adds a listener for the specified event.
   * @param {string} eventName - The name of the event.
   * @param {Function} listener - The callback function to be invoked when the event is emitted.
   * @returns {EventEmitter} The EventEmitter instance (for chaining).
   */
  on(eventName, listener) {
    if (typeof eventName !== "string" || typeof listener !== "function") {
      throw new Error("Invalid event name or listener.");
    }

    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }
    this.events[eventName].push(listener);
    return this;
  }

  /**
   * Removes a specific listener for the specified event.
   * @param {string} eventName - The name of the event.
   * @param {Function} listener - The callback function to be removed.
   * @returns {EventEmitter} The EventEmitter instance (for chaining).
   */
  off(eventName, listener) {
    if (this.events[eventName]) {
      this.events[eventName] = this.events[eventName].filter(
        (registeredListener) => registeredListener !== listener
      );
    }
    return this;
  }

  /**
   * Emits the specified event, invoking all its listeners with the provided arguments.
   * @param {string} eventName - The name of the event.
   * @param {...any} args - Arguments to pass to the listeners.
   * @returns {boolean} True if the event had listeners, false otherwise.
   */
  emit(eventName, ...args) {
    if (this.events[eventName]) {
      this.events[eventName].forEach((listener) => listener(...args));
      return true;
    }
    return false;
  }
}

// Example Usage

const emitter = new EventEmitter();

// Define a listener for addition
function addTwoNumbers(a, b) {
  console.log(`The sum is ${a + b}`);
}

// Subscribe to "foo" event
emitter.on("foo", addTwoNumbers);
emitter.emit("foo", 2, 5);
// Output: The sum is 7

// Add another listener for multiplication
emitter.on("foo", (a, b) => console.log(`The product is ${a * b}`));
emitter.emit("foo", 4, 5);
// Output:
// The sum is 9
// The product is 20

// Remove the addition listener
emitter.off("foo", addTwoNumbers);
emitter.emit("foo", -3, 9);
// Output: The product is -27

// Chained calls
emitter
  .on("bar", (msg) => console.log(`Listener 1: ${msg}`))
  .on("bar", (msg) => console.log(`Listener 2: ${msg}`));
emitter.emit("bar", "Chaining works!");
// Output:
// Listener 1: Chaining works!
// Listener 2: Chaining works!
```

### Features Implemented

1. **Isolation**: Each `EventEmitter` instance has isolated event storage.
2. **Chaining**: `on` and `off` methods return the instance for method chaining.
3. **Validation**: Input validation for `eventName` and `listener`.
4. **Emit Confirmation**: The `emit` method returns `true` if listeners exist, otherwise `false`.
5. **Event Removal**: Specific listeners can be removed using the `off` method.

This implementation adheres to common patterns used in event-driven programming and mimics the behavior of the Node.js `EventEmitter` class.

# Event Emitter in React

**Event Emitter** is a pattern used for communication between unrelated components without direct parent-child relationships.

Think of it as:

```text
Publisher
    ↓
Event

Subscriber
```

Similar to:

```text
WhatsApp Group

One user sends message
       ↓
All subscribers receive it
```

***

# Why Use Event Emitter?

React normally uses:

```text
Parent → Child (Props)
Child → Parent (Callbacks)
```

Problem:

```text
Component A
        ↔
Component Z

No direct connection
```

Event Emitter solves this.

***

# Custom Event Emitter Implementation

## eventEmitter.js

```javascript
class EventEmitter {

  constructor() {
    this.events = {};
  }

  on(eventName, listener) {

    if (!this.events[eventName]) {
      this.events[eventName] = [];
    }

    this.events[eventName].push(listener);
  }

  emit(eventName, data) {

    const listeners =
      this.events[eventName];

    if (!listeners) return;

    listeners.forEach(listener =>
      listener(data)
    );
  }

  off(eventName, listener) {

    if (!this.events[eventName])
      return;

    this.events[eventName] =
      this.events[eventName].filter(
        l => l !== listener
      );
  }
}

export default new EventEmitter();
```

***

# Component A (Publisher)

```jsx
import emitter from "./eventEmitter";

function Header() {

  const handleLogin = () => {

    emitter.emit(
      "USER_LOGIN",
      {
        id: 101,
        name: "Sudhir"
      }
    );

  };

  return (
    <button
      onClick={handleLogin}
    >
      Login
    </button>
  );
}
```

***

# Component B (Subscriber)

```jsx
import {
  useEffect,
  useState
} from "react";

import emitter
  from "./eventEmitter";

function Profile() {

  const [user, setUser] =
    useState(null);

  useEffect(() => {

    const handleLogin =
      data => {

        setUser(data);

      };

    emitter.on(
      "USER_LOGIN",
      handleLogin
    );

    return () => {

      emitter.off(
        "USER_LOGIN",
        handleLogin
      );

    };

  }, []);

  return (
    <div>
      {user?.name}
    </div>
  );
}
```

***

# Flow

```text
Header Component
      ↓

emit(
 "USER_LOGIN"
)

      ↓

EventEmitter

      ↓

Profile Component

      ↓

Update State
```

***

# Real World React Use Cases

## Notification System

```javascript
emitter.emit(
  "SHOW_TOAST",
  {
    type: "success",
    message: "Saved"
  }
);
```

Subscriber:

```javascript
emitter.on(
  "SHOW_TOAST",
  showToast
);
```

***

## Global Modal

```javascript
emitter.emit(
  "OPEN_MODAL",
  {
    title:
      "Delete User"
  }
);
```

***

## Analytics

```javascript
emitter.emit(
  "TRACK_EVENT",
  {
    page: "Dashboard"
  }
);
```

***

## Cross Component Refresh

```javascript
emitter.emit(
  "REFRESH_USERS"
);
```

Users component:

```javascript
emitter.on(
  "REFRESH_USERS",
  fetchUsers
);
```

***

# Using Node.js EventEmitter

```bash
npm install events
```

```javascript
import EventEmitter
from "events";

export default
new EventEmitter();
```

***

# Event Emitter vs Context API

| Feature                 | Event Emitter | Context API |
| ----------------------- | ------------- | ----------- |
| Component Communication | ✅             | ✅           |
| Shared State            | ❌             | ✅           |
| Re-render Consumers     | ❌             | ✅           |
| Fire-and-Forget Events  | ✅             | ❌           |
| Notifications           | ✅             | ✅           |
| Authentication State    | ❌             | ✅           |

***

# Event Emitter vs Redux

| Feature            | Event Emitter | Redux |
| ------------------ | ------------- | ----- |
| State Storage      | ❌             | ✅     |
| Event Broadcasting | ✅             | ✅     |
| Debuggable         | ❌             | ✅     |
| Time Travel        | ❌             | ✅     |
| Complex Apps       | ❌             | ✅     |

***

# React Interview Questions

### What is Event Emitter?

> A publish-subscribe pattern where components can emit events and other components can listen to them.

***

### When would you use it?

```text
✅ Toast Notifications
✅ Analytics Events
✅ Global Modals
✅ Cross Component Communication
✅ Refresh Events
```

***

### Why not use Event Emitters for everything?

```text
❌ Hard to debug
❌ No state history
❌ Can create hidden dependencies
❌ Difficult to scale
```

For application state prefer:

```text
Context API
Redux Toolkit
Zustand
React Query
```

***

# Senior React Interview Answer

> Event Emitter follows the Publish-Subscribe pattern. A component emits an event and any subscribed component receives it. It is useful for loosely coupled communication such as notifications, analytics tracking, modal management, and refresh triggers. However, it is not a state management solution. For shared application state, React Context, Redux Toolkit, Zustand, or React Query are generally preferred.

**********************

# **eventEmmiter.md – EventEmitter in JavaScript and React**

This note covers two related concepts:

1. Building a custom JavaScript EventEmitter.
2. Using an EventEmitter to communicate between unrelated React components.

The overall approach is correct, but there are some important implementation bugs, React lifecycle considerations, and interview-level distinctions to understand.

## **1. JavaScript EventEmitter – How it works**

An EventEmitter implements an event-based communication pattern:

**Publisher**

Emits an event

**EventEmitter**

Maintains registered listeners

**Subscriber A**

Handles event

**Subscriber B**

Handles event

For example, a login event can be emitted by a Header component and received by a Profile component without passing props between them.

## **2. Review of the original JavaScript implementation**

Your implementation uses three methods:

| Method   | Responsibility               |
| -------- | ---------------------------- |
| `on()`   | Register a listener          |
| `off()`  | Remove a listener            |
| `emit()` | Execute registered listeners |

### **A. on() – Register listeners**

```javascript
on(eventName, listener) {
  if (typeof eventName !== "string" || typeof listener !== "function") {
    throw new Error("Invalid event name or listener.");
  }

  if (!this.events[eventName]) {
    this.events[eventName] = [];
  }

  this.events[eventName].push(listener);
  return this;
}
```

Example:

```javascript
emitter.on("login", handleLogin);
emitter.on("logout", handleLogout);
```

The internal data structure becomes:

```javascript
{
  login: [handleLogin],
  logout: [handleLogout]
}
```

Important concepts:

- Object-based event storage.
- Callback references.
- Array operations.
- Method chaining.

### **B. off() – Remove listeners**

```javascript
off(eventName, listener) {
  if (this.events[eventName]) {
    this.events[eventName] = this.events[eventName].filter(
      registeredListener => registeredListener !== listener
    );
  }

  return this;
}
```

The important difference from your previous implementation is that `filter()` removes **all matching registrations**, not just the first.

Example:

```javascript
function handleLogin() {
  console.log("Login");
}

emitter.on("login", handleLogin);
emitter.on("login", handleLogin);

emitter.off("login", handleLogin);
```

Both registrations are removed.

### **C. emit() – Execute listeners**

```javascript
emit(eventName, ...args) {
  if (this.events[eventName]) {
    this.events[eventName].forEach(
      listener => listener(...args)
    );

    return true;
  }

  return false;
}
```

Example:

```javascript
emitter.on("sum", (a, b) => {
  console.log(a + b);
});

emitter.emit("sum", 10, 20);
```

Output:

```plaintext
30
```

`...args` is a rest parameter. It allows the event to pass any number of arguments.

## **3. Problems and improvements in the JavaScript implementation**

The implementation works for basic examples, but it has several issues worth discussing in a senior interview.

### **Issue 1: Using&#x20;**`{}`**&#x20;for event storage**

```javascript
this.events = {};
```

A normal object inherits properties such as `constructor`, `toString`, and `__proto__`.

This can break event names that overlap with inherited properties:

```javascript
const emitter = new EventEmitter();

emitter.on("toString", () => {
  console.log("Hello");
});
```

The condition:

```javascript
if (!this.events[eventName])
```

may not create an array because `this.events.toString` already exists through the prototype chain.

**Better approach:**

```javascript
this.events = Object.create(null);
```

Alternatively, use a `Map`, which is particularly convenient for event registries.

### **Issue 2: Empty event arrays are not removed**

After removing all listeners, the event key remains:

```javascript
{
  foo: []
}
```

Clean it up:

```javascript
if (this.events[eventName].length === 0) {
  delete this.events[eventName];
}
```

### **Issue 3: emit() can return true when no listeners exist**

Suppose an event exists but its listeners have all been removed:

```javascript
this.events.foo = [];
```

Your implementation checks only whether the event key exists. It returns `true` even though no callback will execute.

Check the listener count:

```javascript
const listeners = this.events[eventName];

if (!listeners || listeners.length === 0) {
  return false;
}
```

### **Issue 4: Listener modifications during emission**

Your original code uses:

```javascript
this.events[eventName].forEach(listener => listener(...args));
```

If a listener removes or adds another listener while `forEach()` is running, the iteration can be affected.

A snapshot gives predictable behavior:

```javascript
const listeners = [...this.events[eventName]];

listeners.forEach(listener => listener(...args));
```

This means:

- Listeners added during emission wait until the next emission.
- Listeners removed during emission can still execute if they were already in the snapshot.

That last behavior is a deliberate policy, not an automatic guarantee of every event emitter.

### **Issue 5: Callback errors**

If one listener throws an error, subsequent listeners won't execute.

```javascript
emitter.on("test", () => {
  console.log("First");
});

emitter.on("test", () => {
  throw new Error("Failed");
});

emitter.on("test", () => {
  console.log("Third");
});

emitter.emit("test");
```

Output:

```plaintext
First
```

The exception propagates and stops the remaining synchronous execution.

This is similar to Node.js EventEmitter's normal synchronous behavior. If you want error isolation, catch errors around each listener deliberately.

## **4. Corrected JavaScript EventEmitter**

This version keeps your original API and method-chaining behavior while addressing the main issues.

```javascript
class EventEmitter {
  constructor() {
    this.events = Object.create(null);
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

    if (!Object.hasOwn(this.events, eventName)) {
      this.events[eventName] = [];
    }

    this.events[eventName].push(listener);

    return this;
  }

  off(eventName, listener) {
    const listeners = this.events[eventName];

    if (!listeners) {
      return this;
    }

    this.events[eventName] = listeners.filter(
      registeredListener => registeredListener !== listener
    );

    if (this.events[eventName].length === 0) {
      delete this.events[eventName];
    }

    return this;
  }

  emit(eventName, ...args) {
    const listeners = this.events[eventName];

    if (!listeners || listeners.length === 0) {
      return false;
    }

    const snapshot = [...listeners];

    for (const listener of snapshot) {
      listener(...args);
    }

    return true;
  }

  listenerCount(eventName) {
    return this.events[eventName]?.length ?? 0;
  }
}

export default EventEmitter;
```

### **Example execution**

```javascript
const emitter = new EventEmitter();

function add(a, b) {
  console.log("Sum:", a + b);
}

function multiply(a, b) {
  console.log("Product:", a * b);
}

emitter
  .on("calculate", add)
  .on("calculate", multiply);

console.log(emitter.listenerCount("calculate"));

emitter.emit("calculate", 4, 5);

emitter.off("calculate", add);

emitter.emit("calculate", 4, 5);

console.log(emitter.emit("unknown"));
```

Output:

```plaintext
2
Sum: 9
Product: 20
Product: 20
false
```

**Complexity analysis**

Let `n` be the number of listeners for an event.

| Operation         | Time complexity | Reason                     |
| ----------------- | --------------- | -------------------------- |
| `on()`            | O(1) amortized  | Array push                 |
| `off()`           | O(n)            | Filter traverses listeners |
| `emit()`          | O(n)            | Executes each listener     |
| `listenerCount()` | O(1)            | Reads array length         |

`emit()` also uses O(n) additional space for its snapshot.

## **5. EventEmitter in React – Complete explanation**

React provides parent-to-child communication through props and child-to-parent communication through callback props.

But consider this architecture:

[React Context API vs Redux: Comparison of Tools to Manage Data Flow](https://images.openai.com/static-rsc-4/iar7oQP10XNeM_PVQIx659x9UzYDTBV9mKq4wlK2gWsFhAC7pqumqWAWaeggRSqHLSdiExOTFfsX4DdSEu3aNgUHaHUrnZQBmb09RF8sIhAkywLZ6fDpbZSvgVe7JzZSYWXfUV3SglNBR-1phyw8MVR11661xe8Q4UAdjdHpvtk?purpose=inline)

[scalablepath.com](https://www.scalablepath.com/react/context-api-vs-redux?utm_source=chatgpt.com)

```plaintext
App
 |
 +-- Header
 |
 +-- Dashboard
       |
       +-- Sidebar
       |
       +-- Profile
```

Suppose Header handles login, but Profile needs to display the logged-in user's information.

Passing the information through multiple intermediate components may become inconvenient.

An EventEmitter provides another communication mechanism:

```plaintext
Header
   |
   | emit("USER_LOGIN", user)
   |
   v
EventEmitter
   |
   | notify subscribers
   |
   v
Profile
   |
   v
setUser(user)
   |
   v
React re-render
```

Important: the EventEmitter itself does not cause a React render. The subscriber updates React state, and that state update causes the render.

## **6. React implementation – step by step**

### **Step 1: Create eventEmitter.js**

```javascript
class EventEmitter {
  constructor() {
    this.events = new Map();
  }

  on(eventName, listener) {
    if (typeof listener !== "function") {
      throw new TypeError("Listener must be a function");
    }

    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }

    const listeners = this.events.get(eventName);

    listeners.add(listener);

    return () => {
      this.off(eventName, listener);
    };
  }

  off(eventName, listener) {
    const listeners = this.events.get(eventName);

    if (!listeners) return;

    listeners.delete(listener);

    if (listeners.size === 0) {
      this.events.delete(eventName);
    }
  }

  emit(eventName, data) {
    const listeners = this.events.get(eventName);

    if (!listeners || listeners.size === 0) {
      return false;
    }

    [...listeners].forEach(listener => listener(data));

    return true;
  }
}

const emitter = new EventEmitter();

export default emitter;
```

Here, `on()` returns an unsubscribe function. This is convenient for React's `useEffect` cleanup.

Note that this version uses a `Set` of callback functions, so registering the same function twice for one event creates only one registration. That is different from the array-based implementation, which allows duplicates.

### **Step 2: Publisher – Header.jsx**

```javascript
import emitter from "./eventEmitter";

function Header() {
  const handleLogin = () => {
    const user = {
      id: 101,
      name: "Sudhir"
    };

    emitter.emit("USER_LOGIN", user);
  };

  return (
    <button onClick={handleLogin}>
      Login
    </button>
  );
}

export default Header;
```

When the user clicks Login, the Header emits the `USER_LOGIN` event with user data.

### **Step 3: Subscriber – Profile.jsx**

```javascript
import { useEffect, useState } from "react";
import emitter from "./eventEmitter";

function Profile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const unsubscribe = emitter.on(
      "USER_LOGIN",
      (data) => {
        setUser(data);
      }
    );

    return unsubscribe;
  }, []);

  return (
    <div>
      <h2>Profile</h2>

      {user ? (
        <p>Welcome, {user.name}</p>
      ) : (
        <p>Please log in</p>
      )}
    </div>
  );
}

export default Profile;
```

### **Step 4: Understand the useEffect lifecycle**

This is especially important for React interviews.

```javascript
useEffect(() => {
  const unsubscribe = emitter.on(
    "USER_LOGIN",
    handleLogin
  );

  return unsubscribe;
}, []);
```

| Lifecycle                  | What happens                 |
| -------------------------- | ---------------------------- |
| Component mounts           | Register the listener        |
| Event is emitted           | Callback executes            |
| Callback calls `setUser()` | React schedules an update    |
| Component unmounts         | Cleanup removes the listener |

**Why is cleanup important?**

Without cleanup, the emitter retains a reference to the listener even after the component unmounts.

This can cause:

- Memory retention.
- Duplicate event handling after remounting.
- Updates being attempted from obsolete subscriptions.
- Unexpected behavior in navigation-heavy applications.

React Strict Mode in development can also run an extra effect setup-and-cleanup cycle. Correct cleanup makes this pattern safe.

## **7. Real-world React use cases**

### **A. Global toast notifications**

A component can request a notification without knowing which component displays it.

Publisher:

```javascript
emitter.emit("SHOW_TOAST", {
  type: "success",
  message: "Profile updated successfully"
});
```

Subscriber:

```javascript
useEffect(() => {
  const unsubscribe = emitter.on("SHOW_TOAST", (toast) => {
    setToast(toast);
  });

  return unsubscribe;
}, []);
```

### **B. Global modal**

Publisher:

```javascript
emitter.emit("OPEN_MODAL", {
  title: "Delete User",
  userId: 101
});
```

Modal component listens for the event and updates its state.

### **C. Refresh a component**

Publisher:

```javascript
emitter.emit("REFRESH_USERS");
```

Subscriber:

```javascript
useEffect(() => {
  const unsubscribe = emitter.on(
    "REFRESH_USERS",
    fetchUsers
  );

  return unsubscribe;
}, []);
```

### **D. Analytics tracking**

```javascript
emitter.emit("TRACK_EVENT", {
  eventName: "PAGE_VIEW",
  page: "Dashboard"
});
```

An analytics subscriber can process the event independently.

**Production consideration:** For analytics, consider whether events must be queued, persisted, retried, or sent to a remote service. A simple in-memory emitter provides none of those guarantees.

## **8. EventEmitter vs Context API vs Redux**

These approaches solve related but different problems.

| Feature                               | EventEmitter                        | Context API                     | Redux                            |
| ------------------------------------- | ----------------------------------- | ------------------------------- | -------------------------------- |
| Communication                         | Event-based                         | Shared values                   | Centralized state                |
| Stores application state              | No                                  | Yes                             | Yes                              |
| Automatically updates React consumers | No                                  | Yes, when context value changes | Yes, when selected state changes |
| Event broadcasting                    | Yes                                 | Not its primary purpose         | Actions and middleware           |
| State history                         | No                                  | No built-in history             | Possible with tooling            |
| Debugging                             | Requires custom logging             | React DevTools                  | Redux DevTools                   |
| Best suited for                       | Notifications and transient signals | Shared UI/application state     | Complex state workflows          |

A few important qualifications:

- Context consumers can re-render when the provided context value changes.
- Redux does not automatically make every component re-render; subscribed components update based on their selected state.
- EventEmitter subscribers only re-render when their callbacks cause a React update, such as `setState`.
- React Query (now commonly called TanStack Query) is primarily for server-state fetching, caching, synchronization, and mutations. It is not simply a replacement for an event emitter.

### **Which should you choose?**

| Requirement                       | Suitable approach               |
| --------------------------------- | ------------------------------- |
| User authentication state         | Context or Redux                |
| Global notification event         | EventEmitter                    |
| Complex application state         | Redux Toolkit or Zustand        |
| API data and caching              | TanStack Query                  |
| Theme and language preferences    | Context                         |
| Analytics event notification      | EventEmitter                    |
| Cross-component transient signals | EventEmitter, where appropriate |

## **9. Important React pitfalls**

These are particularly useful in senior React interviews.

**1. What if an event is emitted before the component subscribes?**

The event is lost.

A basic EventEmitter does not store past events or replay them to future subscribers.

If the subscriber needs the latest value, use a state store or a replay-capable mechanism.

**2. What happens if you don't unsubscribe?**

The emitter retains the listener reference. This can cause memory leaks and duplicate event handling.

Always clean up in `useEffect`.

**3. What happens when the callback uses changing state?**

Consider:

```javascript
useEffect(() => {
  const unsubscribe = emitter.on("UPDATE", () => {
    console.log(count);
  });

  return unsubscribe;
}, []);
```

The callback captures the initial `count` value. It can become stale when `count` changes.

One solution is to include the changing value in the effect dependencies:

```javascript
useEffect(() => {
  const unsubscribe = emitter.on("UPDATE", () => {
    console.log(count);
  });

  return unsubscribe;
}, [count]);
```

This re-registers the listener whenever `count` changes.

For high-frequency subscriptions, another approach is to maintain the latest callback in a ref to avoid repeatedly subscribing and unsubscribing.

**4. Is a module-level EventEmitter safe in server-side rendering?**

Be careful.

A singleton emitter at module scope can be shared across requests in a long-running server process. If it stores request-specific information, one user's event could accidentally affect another user's request.

Use request-scoped instances or a suitable server-side architecture instead.

**5. Does EventEmitter replace Redux or Context?**

No. An EventEmitter communicates events; Context and Redux provide state-management mechanisms.

If a component needs to know the current value even when it mounts after an event was emitted, an event-only solution is insufficient.

## **10. EventEmitter vs Node.js EventEmitter**

Your custom implementation resembles Node.js EventEmitter, but it is not fully equivalent.

| Feature                        | Custom implementation | Node.js EventEmitter                  |
| ------------------------------ | --------------------- | ------------------------------------- |
| `on()`                         | Yes                   | Yes                                   |
| `off()`                        | Yes                   | Yes                                   |
| `emit()`                       | Yes                   | Yes                                   |
| `once()`                       | Not implemented       | Yes                                   |
| Listener count                 | Custom addition       | Yes                                   |
| Max listener warning           | Not implemented       | Yes                                   |
| Special `error` event behavior | Not implemented       | Yes                                   |
| Listener context               | Depends on invocation | Emitter is generally `this`           |
| Error handling                 | Custom policy         | Synchronous listener errors propagate |

A subtle interview point: your implementation uses:

```javascript
listener(...args);
```

Node.js EventEmitter invokes regular listeners with the emitter as their `this` value.

Also, Node.js `removeListener()` removes the most recently added matching registration, whereas your `filter()` implementation removes all matching registrations.

For Node.js, the built-in module can be imported using:

```javascript
import { EventEmitter } from "node:events";

const emitter = new EventEmitter();
```

For browser React applications, whether `events` can be imported directly depends on your bundler and whether a compatible package/polyfill is configured.

## **11. Senior React interview questions and answers**

**Q1. What is an EventEmitter?**

An EventEmitter is an event-based communication mechanism where publishers emit named events and subscribers register callbacks to receive them.

**Q2. How can unrelated React components communicate using EventEmitter?**

They import the same emitter instance. One component emits an event, and another subscribes to that event and updates its React state.

**Q3. Does EventEmitter trigger a React re-render?**

No. The emitter only invokes callbacks. A React state update inside the callback, such as `setState`, triggers the render.

**Q4. Why do we use useEffect for subscribing?**

To register the listener after the component mounts and clean it up when the component unmounts or the effect is re-executed.

**Q5. What happens if we forget cleanup?**

The listener remains registered, potentially causing memory leaks, duplicate callbacks, and obsolete subscriptions.

**Q6. Can EventEmitter replace Context API?**

Not completely. EventEmitter is useful for transient events, whereas Context is suitable for distributing shared values through the component tree.

**Q7. What is the difference between EventEmitter and Pub/Sub?**

An EventEmitter is commonly a local event mechanism in which an object manages its own listeners. Pub/Sub usually introduces a publisher-subscriber channel or intermediary broker. The terms overlap, and neither necessarily implies distributed communication.

**Q8. Is EventEmitter synchronous or asynchronous?**

A typical JavaScript EventEmitter invokes listeners synchronously in registration order. A listener can start asynchronous work, but the emitter does not automatically wait for its Promise.

**Q9. How would you prevent duplicate subscriptions?**

Use proper effect cleanup, stable callback references, and a clearly defined registration policy. A `Set` of callbacks can prevent duplicate function registrations.

**Q10. When would you avoid using EventEmitter in React?**

When the application needs persistent shared state, state history, predictable state transitions, or reliable server-state synchronization. Context, Redux Toolkit, Zustand, or TanStack Query may be more suitable.

## **12. Quick revision checklist**

**Interview preparation**

0/10 completed

Understand Publisher and Subscriber pattern

Implement on(), off(), and emit()

Understand Map vs Object.create(null)

Understand duplicate listener behavior

Understand snapshot iteration

Handle listener errors

Clean up listeners using useEffect

Understand stale closures in subscriptions

Compare EventEmitter with Context and Redux

Understand Node.js EventEmitter differences

## **13. Final senior-level interview answer**

> EventEmitter is a publish-subscribe communication pattern that allows unrelated components to communicate without directly passing props.
>
> In React, I can create a shared EventEmitter instance. One component publishes an event using `emit()`, while another component subscribes using `on()`. The subscriber can update its local state using `useState`, which triggers React to re-render.
>
> I use `useEffect` to register the listener and its cleanup function to unsubscribe when the component unmounts.
>
> Typical use cases include toast notifications, analytics events, modal triggers, and transient cross-component communication.
>
> However, EventEmitter is not a state-management solution. For persistent shared state, I prefer Context API, Redux Toolkit, or Zustand, and for server-state management, TanStack Query.

**Key takeaway:** Understand the difference between event communication and state management. That distinction is often what separates a basic answer from a senior React developer's answer.
