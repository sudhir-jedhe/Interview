# Core Mechanics & Invariants

Here is a clean, minimal implementation of a custom `MyPromise` conforming to the core Promise/A+ mechanics: state transitions (`pending` $\to$ `fulfilled` / `rejected`), immutable settlement, microtask-deferred execution via `queueMicrotask`, and method chaining.

Implement a simplified Promise class that supports basic settlement and asynchronous then handlers
---

### Core Mechanics & Invariants

1. **State Machine (`pending` $\to$ `fulfilled` | `rejected`):** Once settled, state and value/reason are immutable. Any subsequent calls to `resolve` or `reject` are ignored.
2. **Defensive Executor Execution:** If the executor throws synchronously, the promise rejects immediately with the thrown exception.
3. **Promise Resolution Procedure:** If `resolve` receives another `MyPromise` (or thenable), it unwraps and adopts its state.
4. **Asynchronous Callbacks:** Handlers passed to `.then()` must execute asynchronously on the **Microtask Queue** via `queueMicrotask`—never synchronously in the current turn of the event loop.
5. **Chaining:** `.then()` always returns a new `MyPromise` instance, passing down transformed values or catching rejections.

---

### Implementation

```typescript
type State = 'pending' | 'fulfilled' | 'rejected';
type Resolve<T> = (value?: T | PromiseLike<T>) => void;
type Reject = (reason?: any) => void;
type Executor<T> = (resolve: Resolve<T>, reject: Reject) => void;

type OnFulfilled<T, TResult> = ((value: T) => TResult | PromiseLike<TResult>) | undefined | null;
type OnRejected<TResult> = ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null;

export class MyPromise<T = any> {
  private state: State = 'pending';
  private value: any = undefined;
  private handlers: Array<() => void> = [];

  constructor(executor: Executor<T>) {
    const resolve: Resolve<T> = (val) => {
      if (this.state !== 'pending') return;

      // Handle thenables / nested promises passed to resolve
      if (val instanceof MyPromise || (typeof val === 'object' && val !== null && 'then' in val)) {
        try {
          (val as any).then(
            (v: any) => resolve(v),
            (r: any) => reject(r)
          );
        } catch (err) {
          reject(err);
        }
        return;
      }

      this.state = 'fulfilled';
      this.value = val;
      this.flush();
    };

    const reject: Reject = (reason) => {
      if (this.state !== 'pending') return;

      this.state = 'rejected';
      this.value = reason;
      this.flush();
    };

    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }

  private flush(): void {
    if (this.state === 'pending') return;

    // Enqueue callbacks as microtasks to guarantee asynchronous execution
    queueMicrotask(() => {
      while (this.handlers.length > 0) {
        const handler = this.handlers.shift();
        handler?.();
      }
    });
  }

  then<TResult1 = T, TResult2 = never>(
    onFulfilled?: OnFulfilled<T, TResult1>,
    onRejected?: OnRejected<TResult2>
  ): MyPromise<TResult1 | TResult2> {
    return new MyPromise((resolve, reject) => {
      const handleCallback = () => {
        try {
          if (this.state === 'fulfilled') {
            if (typeof onFulfilled === 'function') {
              const result = onFulfilled(this.value);
              resolve(result as any);
            } else {
              // Value passthrough if no onFulfilled handler provided
              resolve(this.value);
            }
          } else if (this.state === 'rejected') {
            if (typeof onRejected === 'function') {
              const result = onRejected(this.value);
              resolve(result as any);
            } else {
              // Reason passthrough if no onRejected handler provided
              reject(this.value);
            }
          }
        } catch (err) {
          reject(err);
        }
      };

      if (this.state === 'pending') {
        this.handlers.push(handleCallback);
      } else {
        // If already settled, enqueue immediately onto the microtask queue
        queueMicrotask(handleCallback);
      }
    });
  }

  catch<TResult = never>(onRejected?: OnRejected<TResult>): MyPromise<T | TResult> {
    return this.then(undefined, onRejected);
  }

  static resolve<U>(value?: U | PromiseLike<U>): MyPromise<U> {
    if (value instanceof MyPromise) return value;
    return new MyPromise((resolve) => resolve(value));
  }

  static reject<U = never>(reason?: any): MyPromise<U> {
    return new MyPromise((_, reject) => reject(reason));
  }
}

```

---

### Verification & Microtask Order

```typescript
console.log('1. Script start');

const p = new MyPromise<number>((resolve) => {
  console.log('2. Inside executor (runs synchronously)');
  setTimeout(() => {
    resolve(42);
  }, 10);
});

p.then((val) => {
  console.log('4. Resolved val:', val);
  return val * 2;
}).then((doubled) => {
  console.log('5. Chained doubled val:', doubled);
});

console.log('3. Script end');

// Output order:
// 1. Script start
// 2. Inside executor (runs synchronously)
// 3. Script end
// (10ms tick passes)
// 4. Resolved val: 42
// 5. Chained doubled val: 84

```

Extend a simplified Promise class with chaining, error propagation, returned promise adoption, and catch()

### Promises/A+ Specification Invariants

To extend the baseline Promise implementation with full chaining, asynchronous adoption, and error propagation, four core rules must be strictly enforced:

1. **The Promise Resolution Procedure (`resolvePromise`):**

* If a handler returns a promise (or thenable) $x$, the newly created promise must **adopt its state** rather than resolving directly with the object instance.
* If $x$ is the promise itself, throw a `TypeError` to avoid infinite circular dependency loops (`[TypeError: Chaining cycle detected for promise]`).
* If retrieving or calling `x.then` throws an exception, reject the downstream promise immediately.
* Ensure `resolve` or `reject` can only be invoked **once** (preventing multiple calls from malicious or non-compliant custom thenables).

1. **Error Propagation & Passthrough:**

* If a promise in the chain throws an unhandled error and lacks an `onRejected` handler, the error must propagate down the graph until it encounters a `.catch()` or `.then(null, onRejected)`.
* Similarly, if an intermediate `.then()` provides no `onFulfilled` handler, the value must pass untouched down to the next step.

1. **Recovery After Error Catching:**

* If an `onRejected` handler runs and returns a regular value without re-throwing, downstream promises **recover** and resolve into a `fulfilled` state.

1. **Microtask Guarantee:**

* All resolution handlers must run via `queueMicrotask` to ensure user execution flows synchronously to the end of the current stack frame before any settlement handlers execute.

---

### Implementation

```typescript
type State = 'pending' | 'fulfilled' | 'rejected';
type Resolve<T> = (value?: T | PromiseLike<T>) => void;
type Reject = (reason?: any) => void;
type Executor<T> = (resolve: Resolve<T>, reject: Reject) => void;

type OnFulfilled<T, TResult> = ((value: T) => TResult | PromiseLike<TResult>) | undefined | null;
type OnRejected<TResult> = ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null;

export class MyPromise<T = any> {
  private state: State = 'pending';
  private value: any = undefined;
  private handlers: Array<() => void> = [];

  constructor(executor: Executor<T>) {
    const resolve: Resolve<T> = (val) => {
      this.resolvePromise(this, val, () => {}, (reason) => this.rejectInternal(reason));
    };

    const reject: Reject = (reason) => {
      this.rejectInternal(reason);
    };

    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }

  private fulfillInternal(val: any): void {
    if (this.state !== 'pending') return;
    this.state = 'fulfilled';
    this.value = val;
    this.flush();
  }

  private rejectInternal(reason: any): void {
    if (this.state !== 'pending') return;
    this.state = 'rejected';
    this.value = reason;
    this.flush();
  }

  private flush(): void {
    if (this.state === 'pending') return;

    queueMicrotask(() => {
      while (this.handlers.length > 0) {
        const handler = this.handlers.shift();
        handler?.();
      }
    });
  }

  /**
   * Core resolution procedure (§2.3 of Promises/A+):
   * Recursively unwrap and adopt returned promises/thenables.
   */
  private resolvePromise(
    targetPromise: MyPromise<any>,
    x: any,
    resolve: (val: any) => void,
    reject: (reason: any) => void
  ): void {
    // 2.3.1 Circular reference check
    if (targetPromise === x) {
      return reject(new TypeError('Chaining cycle detected for promise'));
    }

    // Fast-path: internal resolution optimization for standard fulfillment
    if (targetPromise === this && !(x instanceof MyPromise) && (typeof x !== 'object' && typeof x !== 'function' || x === null)) {
      this.fulfillInternal(x);
      return;
    }

    let called = false;

    // 2.3.2 & 2.3.3 Check if x is a Promise instance or thenable object/function
    if (x !== null && (typeof x === 'object' || typeof x === 'function')) {
      try {
        const then = x.then;

        if (typeof then === 'function') {
          // Adopt the state of the thenable
          then.call(
            x,
            (y: any) => {
              if (called) return;
              called = true;
              // Recursive resolution for nested promises
              this.resolvePromise(targetPromise, y, resolve, reject);
            },
            (r: any) => {
              if (called) return;
              called = true;
              reject(r);
            }
          );
          return;
        }
      } catch (err) {
        if (called) return;
        called = true;
        reject(err);
        return;
      }
    }

    // Base value resolution
    if (targetPromise === this) {
      this.fulfillInternal(x);
    } else {
      resolve(x);
    }
  }

  /**
   * Chain a fulfillment and/or rejection callback.
   * Returns a new MyPromise instance adopting the handler's execution.
   */
  then<TResult1 = T, TResult2 = never>(
    onFulfilled?: OnFulfilled<T, TResult1>,
    onRejected?: OnRejected<TResult2>
  ): MyPromise<TResult1 | TResult2> {
    let nextPromise: MyPromise<TResult1 | TResult2>;

    nextPromise = new MyPromise<TResult1 | TResult2>((resolve, reject) => {
      const executeHandler = () => {
        try {
          if (this.state === 'fulfilled') {
            if (typeof onFulfilled === 'function') {
              const x = onFulfilled(this.value);
              this.resolvePromise(nextPromise, x, resolve, reject);
            } else {
              // Passthrough value if no fulfillment handler provided
              resolve(this.value);
            }
          } else if (this.state === 'rejected') {
            if (typeof onRejected === 'function') {
              // Recovery: executing onRejected successfully resolves the downstream promise
              const x = onRejected(this.value);
              this.resolvePromise(nextPromise, x, resolve, reject);
            } else {
              // Passthrough rejection reason down the chain
              reject(this.value);
            }
          }
        } catch (err) {
          reject(err);
        }
      };

      if (this.state === 'pending') {
        this.handlers.push(executeHandler);
      } else {
        // Enforce asynchronous execution even if the parent promise is already settled
        queueMicrotask(executeHandler);
      }
    });

    return nextPromise;
  }

  /**
   * Sugar for .then(null, onRejected)
   */
  catch<TResult = never>(onRejected?: OnRejected<TResult>): MyPromise<T | TResult> {
    return this.then(null, onRejected);
  }

  /**
   * Static helper constructors
   */
  static resolve<U>(value?: U | PromiseLike<U>): MyPromise<U> {
    if (value instanceof MyPromise) return value;
    return new MyPromise((resolve) => resolve(value));
  }

  static reject<U = never>(reason?: any): MyPromise<U> {
    return new MyPromise((_, reject) => reject(reason));
  }
}

```

---

### Step-by-Step Scenario Validations

#### 1. Chaining & Returned Promise Adoption

```typescript
const delayedAdd = (num: number, delay: number) =>
  new MyPromise<number>((resolve) => {
    setTimeout(() => resolve(num + 10), delay);
  });

delayedAdd(5, 50)
  .then((val) => {
    console.log('First step:', val); // 15
    // Return an inner promise: the downstream promise must wait and adopt its state
    return delayedAdd(val, 50);
  })
  .then((finalVal) => {
    console.log('Second step (adopted):', finalVal); // 25
  });

```

#### 2. Deep Error Propagation & Catch Recovery

```typescript
MyPromise.resolve('Initial Data')
  .then((data) => {
    console.log('Processing:', data);
    throw new Error('Database connection failed');
  })
  .then(() => {
    console.log('This will never execute');
  })
  .catch((err) => {
    console.error('Caught error in catch block:', err.message);
    // Returning a fallback recovers the promise chain to fulfilled
    return 'Fallback default profile';
  })
  .then((recoveredData) => {
    console.log('Chain recovered:', recoveredData); // "Chain recovered: Fallback default profile"
  });

```

#### 3. Infinite Cycle Detection

```typescript
let p: MyPromise<any>;
p = MyPromise.resolve(1).then(() => p);

p.catch((err) => {
  console.log('Correctly trapped cycle:', err instanceof TypeError, err.message);
  // Prints: true "Chaining cycle detected for promise"
});

```

Extend a simplified Promise class with finally() and common static helper methods

### Behavioral Invariants for Static Helpers & `.finally()`

1. **`.finally(callback)`:**

* Executes regardless of whether the promise is fulfilled or rejected.
* Does not receive arguments (`callback()` takes no parameters).
* **Passes through the original settlement:** If the callback returns a regular value or resolves, the returned promise still resolves with the *original* fulfillment value or rejects with the *original* reason.
* **Error Override:** If the `finally` callback throws an error or returns a rejected promise, the downstream promise rejects with that *new* rejection reason.

1. **`Promise.all(iterable)`:**

* Short-circuits immediately on the first rejection.
* Resolves an array containing results matching the exact input order (writing to `results[index]`).
* Resolves synchronously-wrapped empty array if given an empty collection.

1. **`Promise.allSettled(iterable)`:**

* Never rejects early; waits for every promise in the iterable to settle.
* Emits an array of outcome objects: `{ status: 'fulfilled', value }` or `{ status: 'rejected', reason }`.

1. **`Promise.race(iterable)`:**

* Settles with the state and value/reason of the very first input promise to fulfill or reject.

1. **`Promise.any(iterable)`:**

* Resolves immediately with the value of the first promise to fulfill.
* Rejects only if *all* promises reject, failing with an `AggregateError` containing the list of rejection reasons in original order.

---

### Implementation

```typescript
type State = 'pending' | 'fulfilled' | 'rejected';
type Resolve<T> = (value?: T | PromiseLike<T>) => void;
type Reject = (reason?: any) => void;
type Executor<T> = (resolve: Resolve<T>, reject: Reject) => void;

type OnFulfilled<T, TResult> = ((value: T) => TResult | PromiseLike<TResult>) | undefined | null;
type OnRejected<TResult> = ((reason: any) => TResult | PromiseLike<TResult>) | undefined | null;

export class MyPromise<T = any> {
  private state: State = 'pending';
  private value: any = undefined;
  private handlers: Array<() => void> = [];

  constructor(executor: Executor<T>) {
    const resolve: Resolve<T> = (val) => {
      this.resolvePromise(this, val, () => {}, (reason) => this.rejectInternal(reason));
    };

    const reject: Reject = (reason) => {
      this.rejectInternal(reason);
    };

    try {
      executor(resolve, reject);
    } catch (err) {
      reject(err);
    }
  }

  private fulfillInternal(val: any): void {
    if (this.state !== 'pending') return;
    this.state = 'fulfilled';
    this.value = val;
    this.flush();
  }

  private rejectInternal(reason: any): void {
    if (this.state !== 'pending') return;
    this.state = 'rejected';
    this.value = reason;
    this.flush();
  }

  private flush(): void {
    if (this.state === 'pending') return;

    queueMicrotask(() => {
      while (this.handlers.length > 0) {
        const handler = this.handlers.shift();
        handler?.();
      }
    });
  }

  private resolvePromise(
    targetPromise: MyPromise<any>,
    x: any,
    resolve: (val: any) => void,
    reject: (reason: any) => void
  ): void {
    if (targetPromise === x) {
      return reject(new TypeError('Chaining cycle detected for promise'));
    }

    if (
      targetPromise === this &&
      !(x instanceof MyPromise) &&
      (typeof x !== 'object' && typeof x !== 'function' || x === null)
    ) {
      this.fulfillInternal(x);
      return;
    }

    let called = false;

    if (x !== null && (typeof x === 'object' || typeof x === 'function')) {
      try {
        const then = x.then;
        if (typeof then === 'function') {
          then.call(
            x,
            (y: any) => {
              if (called) return;
              called = true;
              this.resolvePromise(targetPromise, y, resolve, reject);
            },
            (r: any) => {
              if (called) return;
              called = true;
              reject(r);
            }
          );
          return;
        }
      } catch (err) {
        if (called) return;
        called = true;
        reject(err);
        return;
      }
    }

    if (targetPromise === this) {
      this.fulfillInternal(x);
    } else {
      resolve(x);
    }
  }

  then<TResult1 = T, TResult2 = never>(
    onFulfilled?: OnFulfilled<T, TResult1>,
    onRejected?: OnRejected<TResult2>
  ): MyPromise<TResult1 | TResult2> {
    let nextPromise: MyPromise<TResult1 | TResult2>;

    nextPromise = new MyPromise<TResult1 | TResult2>((resolve, reject) => {
      const executeHandler = () => {
        try {
          if (this.state === 'fulfilled') {
            if (typeof onFulfilled === 'function') {
              const x = onFulfilled(this.value);
              this.resolvePromise(nextPromise, x, resolve, reject);
            } else {
              resolve(this.value);
            }
          } else if (this.state === 'rejected') {
            if (typeof onRejected === 'function') {
              const x = onRejected(this.value);
              this.resolvePromise(nextPromise, x, resolve, reject);
            } else {
              reject(this.value);
            }
          }
        } catch (err) {
          reject(err);
        }
      };

      if (this.state === 'pending') {
        this.handlers.push(executeHandler);
      } else {
        queueMicrotask(executeHandler);
      }
    });

    return nextPromise;
  }

  catch<TResult = never>(onRejected?: OnRejected<TResult>): MyPromise<T | TResult> {
    return this.then(null, onRejected);
  }

  /**
   * Invokes a cleanup callback regardless of outcome, passing original settlement through.
   */
  finally(onFinally?: (() => void) | null): MyPromise<T> {
    if (typeof onFinally !== 'function') {
      return this.then(onFinally, onFinally);
    }

    return this.then(
      (val) => MyPromise.resolve(onFinally()).then(() => val),
      (err) =>
        MyPromise.resolve(onFinally()).then(() => {
          throw err;
        })
    );
  }

  // ==========================================================================
  // Static Helper Methods
  // ==========================================================================

  static resolve<U>(value?: U | PromiseLike<U>): MyPromise<U> {
    if (value instanceof MyPromise) return value;
    return new MyPromise((resolve) => resolve(value));
  }

  static reject<U = never>(reason?: any): MyPromise<U> {
    return new MyPromise((_, reject) => reject(reason));
  }

  /**
   * Resolves only when all inputs resolve; rejects on first failure.
   */
  static all<U>(iterable: Iterable<U | PromiseLike<U>>): MyPromise<U[]> {
    return new MyPromise((resolve, reject) => {
      const items = Array.from(iterable);
      const total = items.length;

      if (total === 0) {
        resolve([]);
        return;
      }

      const results: U[] = new Array(total);
      let completed = 0;

      items.forEach((item, index) => {
        MyPromise.resolve(item).then(
          (val) => {
            results[index] = val;
            completed++;
            if (completed === total) {
              resolve(results);
            }
          },
          (err) => reject(err)
        );
      });
    });
  }

  /**
   * Resolves once all inputs finish, summarizing outcomes with status objects.
   */
  static allSettled<U>(
    iterable: Iterable<U | PromiseLike<U>>
  ): MyPromise<Array<{ status: 'fulfilled'; value: U } | { status: 'rejected'; reason: any }>> {
    return new MyPromise((resolve) => {
      const items = Array.from(iterable);
      const total = items.length;

      if (total === 0) {
        resolve([]);
        return;
      }

      type SettledResult =
        | { status: 'fulfilled'; value: U }
        | { status: 'rejected'; reason: any };

      const results: SettledResult[] = new Array(total);
      let completed = 0;

      items.forEach((item, index) => {
        MyPromise.resolve(item).then(
          (value) => {
            results[index] = { status: 'fulfilled', value };
            completed++;
            if (completed === total) resolve(results);
          },
          (reason) => {
            results[index] = { status: 'rejected', reason };
            completed++;
            if (completed === total) resolve(results);
          }
        );
      });
    });
  }

  /**
   * Resolves or rejects as soon as the first item in the iterable settles.
   */
  static race<U>(iterable: Iterable<U | PromiseLike<U>>): MyPromise<U> {
    return new MyPromise((resolve, reject) => {
      const items = Array.from(iterable);
      for (const item of items) {
        MyPromise.resolve(item).then(resolve, reject);
      }
    });
  }

  /**
   * Resolves on first fulfillment; rejects with AggregateError if all items reject.
   */
  static any<U>(iterable: Iterable<U | PromiseLike<U>>): MyPromise<U> {
    return new MyPromise((resolve, reject) => {
      const items = Array.from(iterable);
      const total = items.length;

      if (total === 0) {
        reject(new AggregateError([], 'All promises were rejected'));
        return;
      }

      const errors: any[] = new Array(total);
      let rejectionCount = 0;

      items.forEach((item, index) => {
        MyPromise.resolve(item).then(
          (val) => resolve(val),
          (err) => {
            errors[index] = err;
            rejectionCount++;
            if (rejectionCount === total) {
              reject(new AggregateError(errors, 'All promises were rejected'));
            }
          }
        );
      });
    });
  }
}

```

---

### Verification Scenarios

#### 1. `.finally()` Passthrough vs. Error Override

```typescript
// Fulfillment passthrough: retains value 'data'
MyPromise.resolve('data')
  .finally(() => {
    console.log('Cleanup executed');
    return 'ignored override';
  })
  .then((val) => console.log('Passed through value:', val)); // "data"

// Error override: throwing in finally replaces existing rejection
MyPromise.reject(new Error('Initial error'))
  .finally(() => {
    throw new Error('Finally failed');
  })
  .catch((err) => console.log('Overriding rejection:', err.message)); // "Finally failed"

```

#### 2. Combinator Comparison

```typescript
const p1 = new MyPromise((res) => setTimeout(() => res('slow'), 100));
const p2 = new MyPromise((res) => setTimeout(() => res('fast'), 20));
const pFail = new MyPromise((_, rej) => setTimeout(() => rej('fail'), 10));

// Race: Settles on fastest rejection at 10ms
MyPromise.race([p1, p2, pFail]).catch((err) => console.log('Race won by:', err)); // "fail"

// Any: Ignores 10ms rejection; resolves on fastest fulfillment (p2 at 20ms)
MyPromise.any([p1, p2, pFail]).then((val) => console.log('Any resolved with:', val)); // "fast"

// AllSettled: Captures full breakdown
MyPromise.allSettled([p2, pFail]).then((summary) => console.log('AllSettled:', summary));
// [ { status: 'fulfilled', value: 'fast' }, { status: 'rejected', reason: 'fail' } ]

```
