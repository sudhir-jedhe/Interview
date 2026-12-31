# Solution 4: Avoid unnecessary closures

### **Solution 4: Avoid unnecessary closures**

Consider:

```javascript
function registerListener(user) {
    emitter.on("update", () => {
        console.log(user);
    });
}
```

Every invocation creates a new callback closure that references `user`.

If the listener is never removed, that reference can keep related objects reachable.

### **Important interview distinction**

JavaScript garbage collection can reclaim unreachable objects, but an event emitter's listener collection holds strong references to its callbacks. Therefore, registered callbacks remain reachable until removed or until the emitter itself becomes unreachable.

`WeakMap` is not a direct replacement for the listener collection because it does not provide normal enumeration and does not automatically solve callback cleanup.

## **5. Maximum listener warning**

**Scenario:** Your event emitter should warn developers if more than 10 listeners subscribe to the same event.

This helps identify possible accidental subscription duplication.

### **Implementation**

Add these fields and methods to the class:

```javascript
#maxListeners = 10;
#warnedEvents = new Set();

setMaxListeners(max) {
    if (!Number.isInteger(max) || max < 0) {
        throw new RangeError(
            "Maximum listeners must be a non-negative integer"
        );
    }

    this.#maxListeners = max;
    this.#warnedEvents.clear();
}

#checkListenerLimit(eventName) {
    const count = this.listenerCount(eventName);

    if (
        this.#maxListeners > 0 &&
        count > this.#maxListeners &&
        !this.#warnedEvents.has(eventName)
    ) {
        console.warn(
            `Possible memory leak: ${count} listeners registered for "${eventName}".`
        );

        this.#warnedEvents.add(eventName);
    }
}
```

Call `#checkListenerLimit(eventName)` after registering a listener in `on()`, `once()`, and `prependListener()`.

Example:

```javascript
const emitter = new EventEmitter();

emitter.setMaxListeners(3);

emitter.on("update", () => {});
emitter.on("update", () => {});
emitter.on("update", () => {});
emitter.on("update", () => {});
```

Output:

```plaintext
Possible memory leak: 4 listeners registered for "update".
```

**Important:** A warning is not a hard limit. Listeners can still be registered. A maximum value of `0` disables the warning in this implementation.

Also, when the count falls below the limit, you may choose to clear the warning flag so a future increase can produce another warning.

## **6. Sequential **`emitAsync()`** instead of parallel execution**

**Scenario:** A payment workflow has three steps:

1. Validate payment.
2. Save payment.
3. Send confirmation.

The second step should not start before the first completes.

The previous implementation used `Promise.allSettled()`, which executes listeners concurrently.

For sequential execution, use `for...of` with `await`.

### **Implementation**

```javascript
async emitAsyncSequential(eventName, payload) {
    this.#recordEvent(eventName, payload);

    const entries = this.#getDispatchListeners(eventName);

    this.#removeOnceListeners(entries);

    const results = [];

    for (const entry of entries) {
        try {
            const value = await entry.callback(
                payload,
                eventName
            );

            results.push({
                status: "fulfilled",
                value
            });
        } catch (error) {
            results.push({
                status: "rejected",
                reason: error
            });
        }
    }

    return {
        eventName,
        results,
        errors: results
            .filter(result => result.status === "rejected")
            .map(result => result.reason)
    };
}
```

### **Example**

```javascript
const emitter = new EventEmitter();

emitter.on("payment", async () => {
    console.log("Step 1 started");

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    console.log("Step 1 completed");
});

emitter.on("payment", async () => {
    console.log("Step 2 started");

    await new Promise(resolve =>
        setTimeout(resolve, 1000)
    );

    console.log("Step 2 completed");
});

await emitter.emitAsyncSequential("payment", {});
```

Output:

```plaintext
Step 1 started
Step 1 completed
Step 2 started
Step 2 completed
```

### **Parallel vs sequential**

| Feature        | Parallel                          | Sequential                   |
| -------------- | --------------------------------- | ---------------------------- |
| Execution      | Concurrent                        | One after another            |
| Implementation | `Promise.allSettled()`            | `for...of` + `await`         |
| Total duration | Often shorter                     | Sum of callback durations    |
| Ordering       | Start order, not completion order | Completion before next start |
| Use case       | Independent operations            | Dependent operations         |

Our sequential implementation continues after a listener fails and records its error. If the business requirement is to stop on the first failure, remove the `try/catch` or rethrow the error.

## **7. Event replay using stored history**

**Scenario:** A dashboard subscribes to events after some events have already occurred. It needs to retrieve the last five events and process them.

For example:

```plaintext
user.login
user.updated
payment.success
order.created
order.cancelled
```

The emitter already stores the last five events. We can add a replay method.

### **Implementation**

```javascript
replay(eventName) {
    const history = this.#history.filter(
        event => eventName === undefined ||
                 event.eventName === eventName
    );

    for (const event of history) {
        const entries = this.#getDispatchListeners(
            event.eventName
        );

        // Replay should not consume once listeners
        // or add another entry to event history.
        for (const entry of entries) {
            entry.callback(
                event.payload,
                event.eventName
            );
        }
    }
}
```

Example:

```javascript
const emitter = new EventEmitter();

emitter.emit("user.login", { id: 1 });
emitter.emit("user.updated", { id: 1, name: "John" });
emitter.emit("payment.success", { amount: 100 });

emitter.on("user.login", data => {
    console.log("Replayed login:", data);
});

emitter.replay("user.login");
```

Output:

```plaintext
Replayed login: { id: 1 }
```

### **Important design decisions**

- Replay should not record the same event again, or it can create duplicate history.
- Decide whether replay should include wildcard listeners.
- Decide whether replay should invoke one-time listeners.
- Store event timestamps and sequence numbers when ordering matters.
- Be careful with mutable payload references; use immutable payloads or snapshots if historical accuracy matters.

For production event sourcing, an in-memory five-event history is not sufficient. You need durable event storage, ordering guarantees, and a replay strategy.

## **8. Cancellation using **`AbortController`

**Scenario:** A component subscribes to five different events. When the component unmounts, all subscriptions should be cancelled together.

JavaScript provides `AbortController` and `AbortSignal` for this purpose.

### **Update the **`on()`** method**

Replace the previous `on()` method with:

```javascript
on(eventName, callback, { signal } = {}) {
    this.#validateCallback(callback);

    if (signal?.aborted) {
        return () => {};
    }

    const listeners = this.#getListeners(eventName);

    if (listeners.some(item => item.callback === callback)) {
        return () => this.off(eventName, callback);
    }

    const entry = {
        callback,
        once: false,
        signal,
        abortHandler: null
    };

    listeners.push(entry);

    if (signal) {
        entry.abortHandler = () => {
            this.off(eventName, callback);
        };

        signal.addEventListener(
            "abort",
            entry.abortHandler,
            { once: true }
        );
    }

    return () => this.off(eventName, callback);
}
```

Also update `off()` to remove the abort listener:

```javascript
off(eventName, callback) {
    const listeners = this.#listeners.get(eventName);

    if (!listeners) return;

    const remaining = [];

    for (const entry of listeners) {
        if (entry.callback === callback) {
            if (entry.signal && entry.abortHandler) {
                entry.signal.removeEventListener(
                    "abort",
                    entry.abortHandler
                );
            }
        } else {
            remaining.push(entry);
        }
    }

    if (remaining.length === 0) {
        this.#listeners.delete(eventName);
    } else {
        this.#listeners.set(eventName, remaining);
    }
}
```

### **Usage**

```javascript
const emitter = new EventEmitter();

const controller = new AbortController();

emitter.on("user.login", data => {
    console.log("Login:", data);
}, { signal: controller.signal });

emitter.on("user.logout", data => {
    console.log("Logout:", data);
}, { signal: controller.signal });

emitter.emit("user.login", { id: 1 });

// Cancel both subscriptions
controller.abort();

emitter.emit("user.login", { id: 2 });
emitter.emit("user.logout", { id: 1 });
```

Output:

```plaintext
Login: { id: 1 }
```

The second login and logout events do not invoke the removed listeners.

**Senior-level point:** An `AbortController` is particularly useful when a component or service owns multiple subscriptions. One abort operation cleans them all up.

For full consistency, apply the same signal-handling logic to `once()` and `prependListener()` as well.

## **9. Listener execution with a timeout**

**Scenario:** An event listener calls an external service, but the service sometimes takes too long to respond.

You want to prevent the event dispatch from waiting indefinitely.

There are two different approaches:

1. Stop waiting after a timeout.
2. Actually cancel the underlying operation.

These are not the same thing.

### **Implementation: Timeout wrapper**

```javascript
function executeWithTimeout(callback, payload, timeoutMs) {
    let timer;

    const timeoutPromise = new Promise((_, reject) => {
        timer = setTimeout(() => {
            reject(new Error("Listener execution timed out"));
        }, timeoutMs);
    });

    const executionPromise = Promise.resolve().then(
        () => callback(payload)
    );

    return Promise.race([
        executionPromise,
        timeoutPromise
    ]).finally(() => {
        clearTimeout(timer);
    });
}
```

### **Usage**

```javascript
async function slowListener(data) {
    await new Promise(resolve =>
        setTimeout(resolve, 3000)
    );

    return "Completed";
}

try {
    const result = await executeWithTimeout(
        slowListener,
        { id: 1 },
        1000
    );

    console.log(result);
} catch (error) {
    console.log(error.message);
}
```

Output:

```plaintext
Listener execution timed out
```

The important limitation is that `Promise.race()` does not cancel the original listener. The original operation may continue running after the timeout.

### **Better approach: Timeout with AbortController**

When the callback supports cancellation, use an abort signal.

```javascript
async function executeWithAbortTimeout(
    callback,
    payload,
    timeoutMs
) {
    const controller = new AbortController();

    const timer = setTimeout(() => {
        controller.abort();
    }, timeoutMs);

    try {
        return await callback(
            payload,
            controller.signal
        );
    } finally {
        clearTimeout(timer);
    }
}
```

Example listener:

```javascript
async function apiListener(data, signal) {
    const response = await fetch(
        "/api/users",
        { signal }
    );

    return response.json();
}
```

Usage:

```javascript
try {
    const result = await executeWithAbortTimeout(
        apiListener,
        { id: 1 },
        2000
    );

    console.log(result);
} catch (error) {
    console.log("Operation failed:", error.name);
}
```

Now the callback receives an `AbortSignal` and can cancel supported operations.

**Interview takeaway:** A timeout controls how long you wait. Cancellation attempts to stop the underlying operation. A robust event system should distinguish these behaviors.

## **10. Unit testing with Vitest or Jest**

**Scenario:** You have developed an event emitter, and you need to ensure it works reliably before using it in a production application.

We'll use Vitest syntax. The same basic testing approach works with Jest.

### **Test 1: Listener registration and execution**

```javascript
import { describe, it, expect, vi } from "vitest";

describe("EventEmitter", () => {
    it("should execute registered listener", () => {
        const emitter = new EventEmitter();

        const callback = vi.fn();

        emitter.on("user.login", callback);

        emitter.emit("user.login", { id: 1 });

        expect(callback).toHaveBeenCalledTimes(1);

        expect(callback).toHaveBeenCalledWith(
            { id: 1 },
            "user.login"
        );
    });
});
```

### **Test 2: Listener ordering**

```javascript
it("should execute listeners in priority order", () => {
    const emitter = new PriorityEmitter();

    const results = [];

    emitter.on("process", () => {
        results.push("low");
    }, PRIORITY.LOW);

    emitter.on("process", () => {
        results.push("high");
    }, PRIORITY.HIGH);

    emitter.on("process", () => {
        results.push("medium");
    }, PRIORITY.MEDIUM);

    emitter.emit("process");

    expect(results).toEqual([
        "high",
        "medium",
        "low"
    ]);
});
```

### **Test 3: Wildcard listener**

```javascript
it("should execute wildcard listeners", () => {
    const emitter = new NamespaceEmitter();

    const callback = vi.fn();

    emitter.on("*", callback);

    emitter.emit("user.login", { id: 1 });

    expect(callback).toHaveBeenCalledTimes(1);

    expect(callback).toHaveBeenCalledWith(
        { id: 1 },
        "user.login"
    );
});
```

### **Test 4: One-time listener**

```javascript
it("should execute once listener only once", () => {
    const emitter = new EventEmitter();

    const callback = vi.fn();

    emitter.once("login", callback);

    emitter.emit("login", {});
    emitter.emit("login", {});

    expect(callback).toHaveBeenCalledTimes(1);
});
```

### **Test 5: Asynchronous listener failure**

```javascript
it("should collect asynchronous listener errors", async () => {
    const emitter = new EventEmitter();

    const successfulListener = vi.fn(
        async () => "success"
    );

    const failingListener = vi.fn(
        async () => {
            throw new Error("API failed");
        }
    );

    emitter.on("save", successfulListener);
    emitter.on("save", failingListener);

    const result = await emitter.emitAsync("save", {});

    expect(successfulListener).toHaveBeenCalledTimes(1);

    expect(result.errors).toHaveLength(1);

    expect(result.errors[0].message).toBe("API failed");
});
```

### **Test 6: Sequential execution**

```javascript
it("should execute async listeners sequentially", async () => {
    const emitter = new EventEmitter();

    const results = [];

    emitter.on("process", async () => {
        await Promise.resolve();
        results.push(1);
    });

    emitter.on("process", async () => {
        results.push(2);
    });

    await emitter.emitAsyncSequential("process", {});

    expect(results).toEqual([1, 2]);
});
```

### **Test 7: AbortController cleanup**

```javascript
it("should remove listener when signal is aborted", () => {
    const emitter = new EventEmitter();

    const controller = new AbortController();
    const callback = vi.fn();

    emitter.on("update", callback, {
        signal: controller.signal
    });

    controller.abort();

    emitter.emit("update", { id: 1 });

    expect(callback).not.toHaveBeenCalled();
});
```

### **Additional test cases worth adding**

| Test case                      | Expected result                            |
| ------------------------------ | ------------------------------------------ |
| Remove one listener            | Only that listener is removed              |
| `offAll(callback)`             | Callback removed from every event          |
| `removeAllListeners()`         | All subscriptions removed                  |
| Maximum listener warning       | Warning appears after configured threshold |
| Replay history                 | Only matching stored events replay         |
| Timeout                        | Listener reports timeout                   |
| Same callback registered twice | Duplicate policy is respected              |
| Already-aborted signal         | Listener is not registered                 |

## **11. Overall architecture: What have we built?**

## **Advanced EventEmitter**

**EventEmitter**

Central event management

**Registration**

on(), once(), prependListener()

**Removal**

off(), offAll(), removeAllListeners()

**Dispatch**

emit(), emitAsync(), sequential dispatch

**Filtering**

Priorities and namespaces

**Lifecycle**

AbortController and unsubscribe

**Monitoring**

Listener limits and event history

**Reliability**

Timeouts and error handling

**Testing**

Vitest and Jest

## **12. Complexity comparison**

Let E = number of event names, L = listeners for an event, and H = retained history entries.

| Feature                            | Typical complexity                             |
| ---------------------------------- | ---------------------------------------------- |
| Priority registration with sorting | O(L log L)                                     |
| Namespace dispatch                 | O(K + L)                                       |
| `offAll()`                         | O(E + total listeners)                         |
| `listenerCount()`                  | O(1)                                           |
| Maximum listener check             | O(1) with a stored count                       |
| Sequential dispatch                | O(L) dispatch overhead plus callback durations |
| Event history replay               | O(H + matching listeners)                      |
| Abort subscription cleanup         | O(L) with the current array implementation     |
| Timeout wrapper                    | O(1) scheduling overhead per listener          |
| Unit tests                         | Depends on test cases                          |

## **13. What to remember for senior interviews**

These are the most important distinctions to explain confidently:

| Concept                | Key interview explanation                                |
| ---------------------- | -------------------------------------------------------- |
| Observer vs Pub/Sub    | Direct subscription vs decoupled event channel           |
| Parallel vs sequential | Concurrent promises vs awaited callbacks                 |
| `Promise.race()`       | Stops waiting, not necessarily the underlying task       |
| AbortController        | Cooperative cancellation using signals                   |
| Event replay           | Re-delivers stored events without recording duplicates   |
| Event priority         | Controls listener execution order                        |
| Namespaces             | Organize and filter event categories                     |
| Memory leaks           | Often caused by subscriptions retaining callbacks        |
| Maximum listeners      | Diagnostic warning, not necessarily a hard restriction   |
| Unit testing           | Verify ordering, cleanup, errors, and lifecycle behavior |

**One important architectural note:** These examples are separate feature implementations and extensions, not yet one fully integrated, production-ready class. In a production implementation, make sure `on()`, `once()`, and `prependListener()` share the same registration and cancellation logic, and define consistent behavior for wildcard listeners, replay, priorities, and asynchronous errors.

For interview practice, I recommend implementing the complete integrated EventEmitter as the next coding exercise, then testing it with Vitest.
