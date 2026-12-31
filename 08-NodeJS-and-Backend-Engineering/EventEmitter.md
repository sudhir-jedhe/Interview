This snippet implements a custom **`EventEmitter`** class in JavaScript, covering `on`, `off`, `once`, `emit`, `listenerCount`, and `rawListeners`.

### Verbatim Code from the Image

```js
class EventEmitter {
  constructor() {
    this.listeners = {};
  }

  on(eventName, fn) {
    this.listeners[eventName] = this.listeners[eventName] || [];
    this.listeners[eventName].push(fn);
    return this;
  }

  off(eventName, fn) {
    const lis = this.listeners[eventName];
    if (!lis) return this;
    this.listeners[eventName] = this.listeners[eventName].filter(
      (cb) => cb !== fn,
    );
    return this;
  }

  once(eventName, fn) {
    const callback = (...args) => {
      fn(...args);
      this.off(eventName, callback);
    };
    return this.on(eventName, callback);
  }

  emit(eventName, ...args) {
    if (Object.hasOwn(this.listeners, eventName)) {
      this.listeners[eventName].forEach((cb) => {
        cb(...args);
      });
      return true;
    }
    return false;
  }

  listenerCount(eventName) {
    return this.listeners[eventName]?.length || 0;
  }

  rawListeners(eventName) {
    return this.listeners[eventName] || [];
  }
}

const emitter = new EventEmitter();
emitter.once("foo", () => console.log("hello"));
emitter.once("foo", (x) => console.log("hello", x));
emitter.once("foo", (x, y) => console.log("hello", x, y));

console.log(emitter.listeners);
emitter.emit("foo", 1, 2);
emtter.emit("foo");
console.log(emitter.listenerCount("foo")); //1
```

_(There is a small typo on the second-to-last line: `emtter.emit('foo')` instead of `emitter.emit('foo')`, which will throw a `ReferenceError` if run verbatim.)_

---

### What Happens When It Runs (with the typo fixed)

1. `console.log(emitter.listeners)` logs `{ foo: [ [Function: callback], [Function: callback], [Function: callback] ] }`.
2. `emitter.emit('foo', 1, 2)` executes all three `once` callbacks in order:

- `hello`
- `hello 1`
- `hello 1 2`
  Each `callback` calls `this.off('foo', callback)` right after running `fn(...args)`.

1. Because `off()` uses `.filter()`—which creates a **new array** and reassigns `this.listeners[eventName]`—the `.forEach()` loop inside `emit()` continues iterating over the original array snapshot safely, so all three listeners run and remove themselves.
2. `emitter.emit('foo')` prints nothing because `this.listeners['foo']` is now `[]`.
3. `console.log(emitter.listenerCount('foo'))` logs **`0`**, not `1` as the inline comment suggests.

---

### Subtle Edge Cases & Interview Improvements

- **Calling `off()` before `once()` fires:** Because `once()` wraps `fn` in `callback`, calling `emitter.off('foo', originalFn)` will **not** remove a `once` listener. Storing a reference (e.g., `callback.original = fn`) and checking `cb !== fn && cb.original !== fn` inside `off()` fixes that.
- **`emit()` return value after removal:** Once all listeners are removed, `this.listeners['foo']` is still an empty array `[]` (an own property), so `emit('foo')` still returns `true` instead of `false`. Checking `this.listeners[eventName]?.length > 0` fixes that.
- **Unsubscribing _before_ invoking `fn()` in `once()`:** Calling `this.off(eventName, callback)` _before_ `fn(...args)` prevents an infinite loop if `fn` itself synchronously calls `emitter.emit(eventName)` again.
- **Defensive copy in `rawListeners()`:** Returning `[...(this.listeners[eventName] || [])]` prevents callers from accidentally mutating the internal listener array.

Would you like a clean, interview-ready TypeScript version of `EventEmitter` with all of these edge cases fixed?

This snippet implements a custom **`EventEmitter`** class in JavaScript, covering `on`, `off`, `once`, `emit`, `listenerCount`, and `rawListeners`.

### Verbatim Code from the Image

```js
class EventEmitter {
  constructor() {
    this.listeners = {};
  }

  on(eventName, fn) {
    this.listeners[eventName] = this.listeners[eventName] || [];
    this.listeners[eventName].push(fn);
    return this;
  }

  off(eventName, fn) {
    const lis = this.listeners[eventName];
    if (!lis) return this;
    this.listeners[eventName] = this.listeners[eventName].filter(
      (cb) => cb !== fn,
    );
    return this;
  }

  once(eventName, fn) {
    const callback = (...args) => {
      fn(...args);
      this.off(eventName, callback);
    };
    return this.on(eventName, callback);
  }

  emit(eventName, ...args) {
    if (Object.hasOwn(this.listeners, eventName)) {
      this.listeners[eventName].forEach((cb) => {
        cb(...args);
      });
      return true;
    }
    return false;
  }

  listenerCount(eventName) {
    return this.listeners[eventName]?.length || 0;
  }

  rawListeners(eventName) {
    return this.listeners[eventName] || [];
  }
}

const emitter = new EventEmitter();
emitter.once("foo", () => console.log("hello"));
emitter.once("foo", (x) => console.log("hello", x));
emitter.once("foo", (x, y) => console.log("hello", x, y));

console.log(emitter.listeners);
emitter.emit("foo", 1, 2);
emtter.emit("foo");
console.log(emitter.listenerCount("foo")); //1
```

_(There is a small typo on the second-to-last line: `emtter.emit('foo')` instead of `emitter.emit('foo')`, which will throw a `ReferenceError` if run verbatim.)_

---

### What Happens When It Runs (with the typo fixed)

1. `console.log(emitter.listeners)` logs `{ foo: [ [Function: callback], [Function: callback], [Function: callback] ] }`.
2. `emitter.emit('foo', 1, 2)` executes all three `once` callbacks in order:

- `hello`

- `hello 1`
- `hello 1 2`
  Each `callback` calls `this.off('foo', callback)` right after running `fn(...args)`.

1. Because `off()` uses `.filter()`—which creates a **new array** and reassigns `this.listeners[eventName]`—the `.forEach()` loop inside `emit()` continues iterating over the original array snapshot safely, so all three listeners run and remove themselves.
2. `emitter.emit('foo')` prints nothing because `this.listeners['foo']` is now `[]`.
3. `console.log(emitter.listenerCount('foo'))` logs **`0`**, not `1` as the inline comment suggests.

---

### Subtle Edge Cases & Interview Improvements

- **Calling `off()` before `once()` fires:** Because `once()` wraps `fn` in `callback`, calling `emitter.off('foo', originalFn)` will **not** remove a `once` listener. Storing a reference (e.g., `callback.original = fn`) and checking `cb !== fn && cb.original !== fn` inside `off()` fixes that.
- **`emit()` return value after removal:** Once all listeners are removed, `this.listeners['foo']` is still an empty array `[]` (an own property), so `emit('foo')` still returns `true` instead of `false`. Checking `this.listeners[eventName]?.length > 0` fixes that.
- **Unsubscribing _before_ invoking `fn()` in `once()`:** Calling `this.off(eventName, callback)` _before_ `fn(...args)` prevents an infinite loop if `fn` itself synchronously calls `emitter.emit(eventName)` again.
- **Defensive copy in `rawListeners()`:** Returning `[...(this.listeners[eventName] || [])]` prevents callers from accidentally mutating the internal listener array.

Would you like a clean, interview-ready TypeScript version of `EventEmitter` with all of these edge cases fixed?

# **JavaScript EventEmitter — Senior Interview Implementation**

Your analysis is correct about the main execution flow. There are a few additional edge cases worth understanding, especially recursive `emit()`, listener removal during emission, and `once()` behavior.

## **1. Important correction to the output**

The original code registers three `once` listeners.

After:

```javascript
emitter.emit("foo", 1, 2);
```

Output:

```plaintext
hello
hello 1
hello 1 2
```

After the first emission, all three listeners are removed.

Therefore:

```javascript
emitter.emit("foo");
console.log(emitter.listenerCount("foo"));
```

Output:

```plaintext
0
```

The comment `//1` is incorrect.

## **2. Interview-ready TypeScript implementation**

This version handles:

- `on()` — register a listener.
- `off()` — remove a listener, including a `once()` listener by its original function.
- `once()` — execute only once, even with recursive emission.
- `emit()` — execute a snapshot of listeners.
- `listenerCount()` — return active listener count.
- `rawListeners()` — return a defensive copy.

```typescript
type Listener = (...args: any[]) => void;

type WrappedListener = Listener & {
  original?: Listener;
};

class EventEmitter {
  private listeners = new Map<string, WrappedListener[]>();

  on(eventName: string, fn: Listener): this {
    const listeners = this.listeners.get(eventName) ?? [];

    listeners.push(fn);
    this.listeners.set(eventName, listeners);

    return this;
  }

  off(eventName: string, fn: Listener): this {
    const listeners = this.listeners.get(eventName);

    if (!listeners) return this;

    const updated = listeners.filter(
      (listener) => listener !== fn && listener.original !== fn,
    );

    if (updated.length) {
      this.listeners.set(eventName, updated);
    } else {
      this.listeners.delete(eventName);
    }

    return this;
  }

  once(eventName: string, fn: Listener): this {
    const callback: WrappedListener = (...args) => {
      this.off(eventName, callback);
      fn(...args);
    };

    callback.original = fn;

    return this.on(eventName, callback);
  }

  emit(eventName: string, ...args: any[]): boolean {
    const listeners = this.listeners.get(eventName);

    if (!listeners?.length) return false;

    // Snapshot protects iteration from array replacement.
    for (const listener of [...listeners]) {
      // Skip listeners removed before their turn.
      if (!this.listeners.get(eventName)?.includes(listener)) {
        continue;
      }

      listener(...args);
    }

    return true;
  }

  listenerCount(eventName: string): number {
    return this.listeners.get(eventName)?.length ?? 0;
  }

  rawListeners(eventName: string): Listener[] {
    return [...(this.listeners.get(eventName) ?? [])];
  }
}
```

## **3. Test the implementation**

```typescript
const emitter = new EventEmitter();

const callback = (value: number) => {
  console.log("Received:", value);
};

emitter.once("message", callback);

console.log(emitter.listenerCount("message"));
// 1

emitter.emit("message", 100);
// Received: 100

console.log(emitter.listenerCount("message"));
// 0

emitter.emit("message", 200);
// No output
```

Test removing a `once()` listener before it fires:

```typescript
const handler = () => console.log("Hello");

emitter.once("foo", handler);

emitter.off("foo", handler);

console.log(emitter.listenerCount("foo"));
// 0
```

## **4. Important senior-level interview questions**

**Q1. Why use&#x20;**`Map`**&#x20;instead of&#x20;**`{}`**?**

`Map` avoids inherited object-property names and provides explicit methods for managing event names.

**Q2. Why use a snapshot in&#x20;**`emit()`**?**

```javascript
for (const listener of [...listeners]) {
  listener();
}
```

It prevents modifications to the original listener array from disrupting iteration.

However, a snapshot alone does not prevent a listener removed during emission from running later in that same emission. That's why the implementation checks whether the listener is still registered.

**Q3. Why remove a&#x20;**`once()`**&#x20;listener before executing its callback?**

Consider recursive emission:

```javascript
emitter.once("foo", () => {
  emitter.emit("foo");
});
```

Removing the listener first ensures the nested emission cannot invoke it again.

**Q4. Why store&#x20;**`callback.original = fn`**?**

Because `once()` registers a wrapper, not the original callback. This reference allows `off()` to remove the listener using the original function.

**Q5. What is the time complexity?**

| Method            | Complexity     |
| ----------------- | -------------- |
| `on()`            | O(1) amortized |
| `off()`           | O(n)           |
| `once()`          | O(1) amortized |
| `emit()`          | O(n)           |
| `listenerCount()` | O(1)           |
| `rawListeners()`  | O(n)           |

Here, `n` is the number of listeners registered for that event.

## **5. Additional edge cases to discuss**

1. What happens if one listener throws an exception? In this implementation, subsequent listeners will not execute unless the exception is caught.
2. Should duplicate listeners be allowed? This implementation allows them.
3. Should `emit()` return `true` when listeners exist but all are removed during emission? Here it returns `true`, because listeners existed when emission started.
4. Should listeners support asynchronous callbacks? The current implementation does not await returned promises.
5. Should the emitter support wildcard events such as `user.*`? Not currently.

**Senior interview takeaway:** The most important details are listener identity, snapshot iteration, recursive emission, removal semantics, and error handling. These demonstrate that you understand event systems beyond just implementing their methods.

# **EventEmitter — 5 Advanced Senior-Level Interview Questions**

Let's understand each edge case with practical examples, expected behavior, and implementation choices.

## **1. What happens if one listener throws an exception?**

**Default behavior:** JavaScript stops executing the current synchronous function when an uncaught exception occurs. Subsequent listeners won't execute.

```javascript
const emitter = new EventEmitter();

emitter.on("user", () => {
  console.log("Listener 1");
});

emitter.on("user", () => {
  throw new Error("Something went wrong");
});

emitter.on("user", () => {
  console.log("Listener 3");
});

emitter.emit("user");
```

Output:

```plaintext
Listener 1
Error: Something went wrong
```

Listener 3 never executes.

**Improvement:** Isolate listener errors.

```javascript
emit(eventName, ...args) {
  const listeners = this.listeners.get(eventName);

  if (!listeners?.length) return false;

  for (const listener of [...listeners]) {
    try {
      if (this.listeners.get(eventName)?.includes(listener)) {
        listener(...args);
      }
    } catch (error) {
      console.error("Listener failed:", error);
    }
  }

  return true;
}
```

Now one listener's failure won't prevent other listeners from running.

## **2. Should duplicate listeners be allowed?**

There are two possible designs.

**Option A: Allow duplicates** (Node.js EventEmitter-style behavior).

```javascript
const handler = () => console.log("Hello");

emitter.on("message", handler);
emitter.on("message", handler);

emitter.emit("message");
```

Output:

```plaintext
Hello
Hello
```

**Option B: Prevent duplicates.**

```javascript
on(eventName, fn) {
  const listeners = this.listeners.get(eventName) ?? [];

  if (!listeners.includes(fn)) {
    listeners.push(fn);
  }

  this.listeners.set(eventName, listeners);

  return this;
}
```

Use this when the application requires unique subscriptions.

**Interview point:** Duplicate registration is a design decision, not automatically a bug.

## **3. Should&#x20;**`emit()`**&#x20;return true if listeners are removed during emission?**

Consider:

```javascript
const emitter = new EventEmitter();

const second = () => console.log("Second");

emitter.on("test", () => {
  console.log("First");
  emitter.off("test", second);
});

emitter.on("test", second);

console.log(emitter.emit("test"));
```

With the snapshot-and-membership-check implementation:

```plaintext
First
true
```

Why `true`?

Because listeners existed when `emit()` started. The return value represents whether the event had listeners at the beginning of emission, not whether every listener actually ran.

**Alternative:** You could define `emit()` to return the number of listeners executed, but that changes its API contract.

## **4. Should EventEmitter support asynchronous listeners?**

The current implementation calls listeners but doesn't wait for promises.

```javascript
emitter.on("data", async () => {
  await new Promise((resolve) => setTimeout(resolve, 1000));
  console.log("Async listener");
});

emitter.on("data", () => {
  console.log("Sync listener");
});

emitter.emit("data");
```

Output:

```plaintext
Sync listener
Async listener
```

The asynchronous listener starts first, but its execution continues after the synchronous listener.

**Option A: Sequential asynchronous execution**

```javascript
async emitAsync(eventName, ...args) {
  const listeners = this.listeners.get(eventName);

  if (!listeners?.length) return false;

  for (const listener of [...listeners]) {
    if (!this.listeners.get(eventName)?.includes(listener)) {
      continue;
    }

    await listener(...args);
  }

  return true;
}
```

**Option B: Parallel asynchronous execution**

```javascript
async emitAsync(eventName, ...args) {
  const listeners = this.listeners.get(eventName);

  if (!listeners?.length) return false;

  const results = await Promise.allSettled(
    [...listeners].map(listener => listener(...args))
  );

  return results;
}
```

| Sequential                                    | Parallel                                            |
| --------------------------------------------- | --------------------------------------------------- |
| One listener completes before the next starts | All listeners start without waiting for one another |
| Preserves execution order                     | Completion order may differ                         |
| Useful for dependent operations               | Useful for independent operations                   |

Note: `Promise.allSettled()` captures individual promise rejections instead of rejecting the whole operation.

## **5. Should EventEmitter support wildcard events?**

Wildcard events allow subscribing to groups of events.

Example:

```javascript
emitter.on("user.*", () => {
  console.log("User event occurred");
});

emitter.emit("user.created");
emitter.emit("user.updated");
```

Expected output:

```plaintext
User event occurred
User event occurred
```

A simple implementation can match event names:

```javascript
emit(eventName, ...args) {
  for (const [registeredEvent, listeners] of this.listeners) {
    const matches =
      registeredEvent === eventName ||
      (
        registeredEvent.endsWith(".*") &&
        eventName.startsWith(
          registeredEvent.slice(0, -1)
        )
      );

    if (!matches) continue;

    for (const listener of [...listeners]) {
      if (this.listeners.get(registeredEvent)?.includes(listener)) {
        listener(...args);
      }
    }
  }

  return true;
}
```

This is a basic illustration, not a complete wildcard event system. Production implementations should define wildcard syntax, matching rules, listener ordering, error handling, and return semantics.

## **6. Senior interview summary**

| Question                     | Key concept                       |
| ---------------------------- | --------------------------------- |
| Listener throws              | Exception isolation               |
| Duplicate listeners          | Subscription semantics            |
| Listener removed during emit | Snapshot iteration                |
| Async listeners              | Sequential vs. parallel execution |
| Wildcard events              | Pattern matching                  |

**Important design decision:** Keep synchronous `emit()` and asynchronous `emitAsync()` separate. This avoids unexpectedly changing the execution behavior of existing event listeners.

## **7. Test your understanding**

**Knowledge check**

0/4 answered

**1. If the second listener throws an uncaught error, what happens to the third listener?**

It always executes

It does not execute

It executes asynchronously

**2. What does Promise.allSettled() provide?**

Stops all promises on first failure

Waits for all promises to settle

Runs promises sequentially

**3. Why use a snapshot when emitting events?**

To sort listeners

To protect iteration from listener-array modifications

To make listeners asynchronous

**4. Should emit() automatically await async listeners?**

Yes, always

No, keep sync and async APIs separate

Only the first listener

Check answers
