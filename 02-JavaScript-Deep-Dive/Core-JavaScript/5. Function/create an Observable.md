***create an Observable.md***

To implement a basic `Observable` class, we'll follow the essential behavior of observables, where values are delivered to observers using the `next`, `error`, and `complete` methods. We'll also implement support for multiple subscriptions and the ability to unsubscribe.

### Requirements

1. **Observable Class**: Should accept a function (setup function) that defines how values are delivered to subscribers. It should allow subscribers to register callbacks for `next`, `error`, and `complete` events.
2. **Observer**: An observer can be a simple object with `next`, `error`, and `complete` methods, or it could be a function, in which case the function is treated as the `next` method.
3. **Unsubscription**: The observer should be able to unsubscribe, which stops further delivery of values.
4. **Only one error and complete notification**: After an `error` or `complete` notification, no further notifications should be sent.

### Basic Design

- **Subscriber**: Each subscriber object will have `next`, `error`, `complete`, and `unsubscribe` methods. These will allow managing the subscription lifecycle.
- **Observable**: The `Observable` will execute the setup function when `subscribe` is called, passing a subscriber object.
- **Multiple subscriptions**: The observable should support multiple subscribers, and each one should receive the values.

### Code Implementation

```javascript
class Observable {
  constructor(setup) {
    this._setup = setup; // Function that defines how the observable pushes values
  }

  // Subscribe a new subscriber
  subscribe(subscriber) {
    const subscriberWrapper = {
      unsubscribed: false,
      next(value) {
        if (this.unsubscribed) return;
        // If subscriber is a function, treat it as next callback
        if (subscriber instanceof Function) {
          return subscriber(value);
        }
        // Otherwise, use next if available
        return subscriber.next ? subscriber.next(value) : null;
      },
      error(error) {
        if (this.unsubscribed) return;
        this.unsubscribe(); // Once an error occurs, stop further notifications
        return subscriber.error ? subscriber.error(error) : null;
      },
      complete() {
        if (this.unsubscribed) return;
        this.unsubscribe(); // Once completed, stop further notifications
        return subscriber.complete ? subscriber.complete() : null;
      },
      unsubscribe() {
        this.unsubscribed = true;
      }
    };
    
    // Execute the setup function (producer logic)
    this._setup(subscriberWrapper);
    
    return subscriberWrapper; // Return a wrapper that allows unsubscription
  }
}

// Example Usage:

const observer = {
  next: (value) => console.log("Received value:", value),
  error: (err) => console.log("Received error:", err),
  complete: () => console.log("No more values.")
};

const observable = new Observable((subscriber) => {
  subscriber.next(1);
  subscriber.next(2);
  setTimeout(() => {
    subscriber.next(3);
    subscriber.next(4);
    subscriber.complete();
  }, 100);
});

// Subscribing to the observable
const subscription = observable.subscribe(observer);
// Expected output: 
// Received value: 1
// Received value: 2
// (after 100ms)
// Received value: 3
// Received value: 4
// No more values.
```

### Key Concepts

1. **Creating a Subscriber**: The `subscriberWrapper` object has methods `next`, `error`, `complete`, and `unsubscribe` which are used to handle values sent by the observable.

2. **Observable Setup**: The `Observable` constructor takes a `setup` function, which is called when `subscribe` is invoked. Inside this function, we invoke the appropriate subscriber methods (`next`, `error`, `complete`).

3. **Unsubscription**: The `unsubscribe()` method in the `subscriberWrapper` ensures that once an observer has received an error or complete notification, no more values will be pushed to them.

4. **Handling Errors and Completion**: The `error` and `complete` methods prevent further notifications once they've been called. After `error` or `complete`, no other notifications (`next`) should be delivered.

### Example Scenarios

#### 1. **Delivering Values**

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(1);
  subscriber.next(2);
  setTimeout(() => {
    subscriber.next(3);
    subscriber.complete(); // End the stream
  }, 100);
});

const values = [];
const observer = {
  next: (value) => values.push(value),
  complete: () => console.log("Stream completed.")
};

observable.subscribe(observer);
console.log(values);  // Expected output: [1, 2, 3] (after 100ms)
```

#### 2. **Error Notification**

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(1);
  subscriber.error("An error occurred"); // Trigger an error
});

const values = [];
const errors = [];
const observer = {
  next: (value) => values.push(value),
  error: (err) => errors.push(err),
};

observable.subscribe(observer);
console.log(values);  // Expected output: [1]
console.log(errors);  // Expected output: ["An error occurred"]
```

#### 3. **Unsubscribing**

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(1);
  subscriber.next(2);
  setTimeout(() => {
    subscriber.next(3);
    subscriber.complete();
  }, 100);
});

const values = [];
const observer = {
  next: (value) => values.push(value),
  complete: () => console.log("Stream completed.")
};

const subscription = observable.subscribe(observer);

setTimeout(() => {
  subscription.unsubscribe();  // Unsubscribe after 50ms
}, 50);

setTimeout(() => {
  console.log(values);  // Expected output: [1, 2]
}, 200);
```

#### 4. **Multiple Subscribers**

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(1);
  subscriber.next(2);
  setTimeout(() => {
    subscriber.next(3);
    subscriber.complete();
  }, 100);
});

const values1 = [];
const values2 = [];

const observer1 = {
  next: (value) => values1.push(value),
  complete: () => console.log("Subscriber 1 completed.")
};

const observer2 = {
  next: (value) => values2.push(value),
  complete: () => console.log("Subscriber 2 completed.")
};

observable.subscribe(observer1);
observable.subscribe(observer2);

setTimeout(() => {
  console.log(values1);  // Expected output: [1, 2, 3]
  console.log(values2);  // Expected output: [1, 2, 3]
}, 200);
```

### Summary

- The `Observable` class manages the subscription and delivery of values to multiple observers.
- The observer can be an object with `next`, `error`, and `complete` methods, or just a function that handles `next`.
- Unsubscribing ensures no more values are delivered after a certain point.
- The class supports error handling, completion, and multiple subscribers.

This implementation should cover most basic observable functionality.

**********************

# **Observable in JavaScript – Complete Explanation and Improved Implementation**

An **Observable** is a mechanism for handling a stream of values over time.

Unlike a normal function that typically returns one value, an Observable can emit:

- Multiple values using `next()`.
- An error using `error()`.
- A completion notification using `complete()`.

The subscriber can also unsubscribe whenever it no longer wants to receive values.

Your implementation covers the basic idea correctly. However, there are some important issues to fix before considering it interview-ready.

## **1. How does an Observable work?**

Think about a stock-price monitoring application.

The stock price changes continuously:

```plaintext
Observable
    |
    |---- next(100)
    |---- next(105)
    |---- next(110)
    |---- next(108)
    |---- complete()
    |
Subscriber
```

The Observable is the producer, and the subscriber is the consumer.

**Real-world use cases:**

- Live stock market prices.
- WebSocket messages.
- Search suggestions.
- Mouse and keyboard events.
- Real-time notifications.
- Streaming API responses.

## **2. Problems in your implementation**

Your implementation has a few limitations:

| Problem                         | Explanation                                                                                   |
| ------------------------------- | --------------------------------------------------------------------------------------------- |
| No teardown function            | Cannot clean up timers, event listeners, or network resources.                                |
| Synchronous completion issue    | The setup function may complete before `subscribe()` returns.                                 |
| No setup error handling         | If the setup function throws, the subscriber doesn't receive a controlled error notification. |
| Callback validation missing     | Invalid observer values are not handled consistently.                                         |
| Unsubscribe only changes a flag | It doesn't stop the actual producer.                                                          |
| `instanceof Function`           | `typeof subscriber === "function"` is simpler and more reliable across realms.                |

The most important issue is **teardown logic**.

Unsubscribing should stop both notification delivery and the underlying producer whenever possible.

## **3. Improved Observable implementation**

Let's implement a reusable Observable with:

1. Multiple independent subscriptions.
2. Function and object observers.
3. `next`, `error`, and `complete`.
4. Unsubscription.
5. Teardown functions.
6. Setup exception handling.
7. Protection against notifications after termination.

```javascript
class Observable {
  constructor(setup) {
    if (typeof setup !== "function") {
      throw new TypeError("Observable setup must be a function");
    }

    this._setup = setup;
  }

  subscribe(observerOrNext, error, complete) {
    const observer =
      typeof observerOrNext === "function"
        ? {
            next: observerOrNext,
            error,
            complete
          }
        : observerOrNext || {};

    let closed = false;
    let teardown;

    const subscription = {
      get closed() {
        return closed;
      },

      unsubscribe() {
        if (closed) return;

        closed = true;

        if (typeof teardown === "function") {
          teardown();
        } else if (
          teardown &&
          typeof teardown.unsubscribe === "function"
        ) {
          teardown.unsubscribe();
        }
      }
    };

    const subscriber = {
      get closed() {
        return closed;
      },

      next(value) {
        if (closed) return;

        try {
          if (typeof observer.next === "function") {
            observer.next(value);
          }
        } catch (err) {
          subscription.unsubscribe();
          throw err;
        }
      },

      error(err) {
        if (closed) return;

        closed = true;

        try {
          if (typeof observer.error === "function") {
            observer.error(err);
          } else {
            console.error("Unhandled Observable error:", err);
          }
        } finally {
          runTeardown();
        }
      },

      complete() {
        if (closed) return;

        closed = true;

        try {
          if (typeof observer.complete === "function") {
            observer.complete();
          }
        } finally {
          runTeardown();
        }
      }
    };

    function runTeardown() {
      const currentTeardown = teardown;
      teardown = undefined;

      if (typeof currentTeardown === "function") {
        currentTeardown();
      } else if (
        currentTeardown &&
        typeof currentTeardown.unsubscribe === "function"
      ) {
        currentTeardown.unsubscribe();
      }
    }

    try {
      const result = this._setup(subscriber);

      // Handle synchronous completion before setup returns.
      teardown = result;

      if (closed) {
        runTeardown();
      }
    } catch (err) {
      if (!closed) {
        subscriber.error(err);
      } else {
        throw err;
      }
    }

    return subscription;
  }
}
```

### **Understanding the implementation**

**A. Observer normalization**

```javascript
const observer =
  typeof observerOrNext === "function"
    ? { next: observerOrNext, error, complete }
    : observerOrNext || {};
```

Supports both subscription styles:

```javascript
observable.subscribe(value => console.log(value));
```

And:

```javascript
observable.subscribe({
  next: value => console.log(value),
  error: err => console.error(err),
  complete: () => console.log("Completed")
});
```

**B. Closed state**

```javascript
let closed = false;
```

Once the subscription is closed, no additional notifications are delivered.

**C. Teardown function**

```javascript
return () => {
  clearInterval(timerId);
};
```

This allows the Observable to clean up the resource created by its producer.

**D. Terminal notifications**

After either `error()` or `complete()`, the subscription becomes closed. Further notifications are ignored.

**Important:** This is an educational implementation, not a complete RxJS-compatible Observable. Observer callback exceptions and teardown exceptions need a defined error-reporting policy in production.

## **4. Practical examples**

### **Example 1: Basic value delivery**

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(10);
  subscriber.next(20);
  subscriber.next(30);

  subscriber.complete();
});

observable.subscribe({
  next: value => console.log("Value:", value),
  complete: () => console.log("Stream completed")
});
```

Output:

```plaintext
Value: 10
Value: 20
Value: 30
Stream completed
```

### **Example 2: Error handling**

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(1);
  subscriber.next(2);

  subscriber.error("Something went wrong");

  subscriber.next(3); // Ignored
});

observable.subscribe({
  next: value => console.log(value),
  error: err => console.log("Error:", err),
  complete: () => console.log("Completed")
});
```

Output:

```plaintext
1
2
Error: Something went wrong
```

The value `3` is never delivered.

### **Example 3: Unsubscription with setInterval**

```javascript
const observable = new Observable((subscriber) => {
  let count = 0;

  const timerId = setInterval(() => {
    subscriber.next(++count);
  }, 1000);

  return () => {
    clearInterval(timerId);
    console.log("Timer cleaned up");
  };
});

const subscription = observable.subscribe({
  next: value => console.log("Value:", value)
});

setTimeout(() => {
  subscription.unsubscribe();
}, 3500);
```

Expected output:

```plaintext
Value: 1
Value: 2
Value: 3
Timer cleaned up
```

This is where teardown becomes especially important.

### **Example 4: Multiple subscribers**

```javascript
const observable = new Observable((subscriber) => {
  let count = 0;

  const timerId = setInterval(() => {
    subscriber.next(++count);

    if (count === 3) {
      subscriber.complete();
    }
  }, 1000);

  return () => clearInterval(timerId);
});

observable.subscribe({
  next: value => console.log("Subscriber 1:", value),
  complete: () => console.log("Subscriber 1 completed")
});

observable.subscribe({
  next: value => console.log("Subscriber 2:", value),
  complete: () => console.log("Subscriber 2 completed")
});
```

Each subscription executes the setup function independently.

This means both subscribers receive their own sequence:

```plaintext
Subscriber 1: 1
Subscriber 2: 1
Subscriber 1: 2
Subscriber 2: 2
Subscriber 1: 3
Subscriber 1 completed
Subscriber 2: 3
Subscriber 2 completed
```

This is called a **cold Observable**.

## **5. Cold Observable vs Hot Observable**

This is an important senior-level interview topic.

**Cold Observable**

[Echyzen RxJS Tutorial](https://images.openai.com/static-rsc-4/EVa6QZV6EblAqk7RHdb7-x97Cw-oxBjQc5QHWCDHUjTeqMQV_WBBavGqtPEs-dmSTi2yKmJgVj04DhD9J9zfuAanSB3Fg1V3TeUd5xAHgGCK5zaeOgY46-xe9ZmbIVvo7mqoafXWczeR_5oSsu3zlshocAmnzYhWRUH59VfKzPk?purpose=inline)

[guillaumeunice.github.io](https://guillaumeunice.github.io/RxJSTutorial/index.html?utm_source=chatgpt.com)

- Each subscriber gets an independent execution.
- Example: HTTP request Observable.
- Subscribing twice may execute the producer twice.

  **Hot Observable**

  [The temperature of an observable: hot and cold Observable | by Engineermakarimi | Medium](https://images.openai.com/static-rsc-4/wsCNPDpyDPSlEb93TM9P4R-XAqDfx8aEUcpSRIK8keaZYZ2wNgnBWN_bsRbYMC6MUmAvkRJA7qR6fCW32bITfhB2QOYsKkHzSigQnamUhx-4BHzqGXEW0k7Kk_24F6gpOt4tf2ehHn_q3yG5yIdT1zaU9et-q44AFCMwd0qi_fo?purpose=inline)

  [medium.com](https://medium.com/%40engineermakarimi/the-temperature-of-an-observable-hot-and-cold-observable-142df2572cbc?utm_source=chatgpt.com)
- Multiple subscribers share one producer.
- Subscribers may receive only values emitted after they subscribe.
- Example: shared WebSocket connection or mouse events.

Your current implementation is cold because `_setup()` runs separately for every call to `subscribe()`.

## **6. Observable vs Promise**

| Feature              | Promise                  | Observable                                 |
| -------------------- | ------------------------ | ------------------------------------------ |
| Values               | One result               | Zero or more values                        |
| Execution            | Eager upon creation      | Usually lazy                               |
| Multiple values      | No                       | Yes                                        |
| Cancellation         | No native cancellation   | Subscription can be cancelled              |
| Operators            | `.then()`, `.catch()`    | `map`, `filter`, `switchMap`, etc. in RxJS |
| Multiple subscribers | Share the settled result | May run producer independently             |

Example:

```javascript
// Promise
const promise = fetch("/api/users");

promise.then(response => console.log(response));

// Observable (RxJS)
const subscription = interval(1000).subscribe(value => {
  console.log(value);
});

subscription.unsubscribe();
```

Note: RxJS's `interval()` is an Observable; the second example assumes RxJS is imported.

## **7. Observable lifecycle**

**Create Observable**

**Subscribe**

**next() – Emit values**

**complete()**

Successful termination

**error()**

Failed termination

**Teardown / Cleanup**

Unsubscription is another way to terminate the subscription. It does not invoke the observer's `complete()` callback.

## **8. Senior JavaScript interview questions**

These are important follow-up questions to practise:

1. What is the difference between a Promise and an Observable?
2. What is the difference between hot and cold Observables?
3. Why should an Observable return a teardown function?
4. What happens when `complete()` is called multiple times?
5. What happens if `next()` is called after `error()`?
6. Can an Observable have multiple subscribers?
7. How would you implement a shared Observable?
8. What is the difference between `unsubscribe()` and `complete()`?
9. How would you implement `map()` and `filter()` operators?
10. How would you implement `switchMap()` to cancel previous API requests?
11. How would you handle an error thrown inside an observer's `next()` callback?
12. How would you implement a Subject that acts as both an Observable and an Observer?

## **9. Quick knowledge check**

**Test your understanding**

5/5 answered

**1. What happens when complete() is called?**

Only the current value is stopped

The subscription terminates

The Observable restarts

**Correct answer: The subscription terminates**

Completion is terminal. No subsequent values or terminal notifications should be delivered.

**2. What is teardown logic used for?**

Creating new subscribers

Cleaning up timers and event listeners

Transforming emitted values

**Correct**

Teardown releases resources created by the producer.

**3. Does unsubscribe() automatically call complete()?**

Yes

No

**Correct answer: No**

Unsubscription stops delivery and cleans up. It does not send a completion notification.

**4. In the implementation above, what happens when two subscribers subscribe?**

They share one setup execution

Each executes setup independently

Only the first subscriber receives values

**Correct**

Each subscribe() call invokes the setup function, so this is a cold Observable.

**5. What is a Subject in RxJS?**

A Promise wrapper

An Observable that can also emit values

A teardown function

**Correct**

A Subject is both an Observer and an Observable, and multicasts values to its subscribers.

# **3/5 correct**

Retry quiz

**Interview takeaway:** Focus on the Observable lifecycle, independent subscriptions, terminal notifications, teardown logic, and hot vs cold streams. These concepts demonstrate a deeper understanding than simply implementing `next()`, `error()`, and `complete()`.

# **12 Senior JavaScript Interview Questions – Observable**

These questions cover Observable fundamentals, lifecycle management, operators, cancellation, and RxJS-style architecture.

I'll explain each with practical examples and interview-ready answers.

## **1. What is the difference between a Promise and an Observable?**

A **Promise** handles a single asynchronous result, whereas an **Observable** handles zero, one, or multiple values over time.

| Feature              | Promise                       | Observable                     |
| -------------------- | ----------------------------- | ------------------------------ |
| Values               | Single result                 | Multiple results               |
| Execution            | Starts when created           | Usually starts on subscription |
| Lazy execution       | No                            | Yes, typically                 |
| Cancellation         | No native cancellation        | Supports unsubscribe           |
| Multiple subscribers | Share the same settled result | Can execute independently      |
| Operators            | then, catch, finally          | map, filter, switchMap         |
| Use cases            | HTTP request                  | WebSocket, events, streams     |

**Promise example:**

```javascript
const promise = new Promise((resolve) => {
  console.log("Promise started");

  resolve(100);
});

promise.then(value => console.log(value));
```

**Observable example (using our custom Observable):**

```javascript
const observable = new Observable((subscriber) => {
  console.log("Observable started");

  subscriber.next(100);
  subscriber.next(200);
  subscriber.complete();
});

console.log("Before subscription");

observable.subscribe({
  next: value => console.log(value)
});
```

Output:

```plaintext
Before subscription
Observable started
100
200
```

**Real-world scenario:**

- Use a Promise when fetching a user's profile once.
- Use an Observable when listening to live stock prices continuously.

**Interview answer:** A Promise represents one eventual result, while an Observable represents a potentially continuous stream of values with subscription and cancellation support.

## **2. What is the difference between Hot and Cold Observables?**

This describes whether the producer is shared or independently executed for each subscriber.

### **Cold Observable**

Every subscriber gets an independent execution.

```javascript
const observable = new Observable((subscriber) => {
  console.log("Producer started");

  subscriber.next(Math.random());
  subscriber.complete();
});

observable.subscribe(value => console.log("Subscriber 1:", value));
observable.subscribe(value => console.log("Subscriber 2:", value));
```

Possible output:

```plaintext
Producer started
Subscriber 1: 0.25
Producer started
Subscriber 2: 0.81
```

Each subscriber gets a different value because the producer executes twice.

### **Hot Observable**

Multiple subscribers share the same producer.

For example, imagine a shared event source:

```javascript
function createHotObservable() {
  const observers = new Set();

  return {
    subscribe(observer) {
      observers.add(observer);

      return {
        unsubscribe() {
          observers.delete(observer);
        }
      };
    },

    emit(value) {
      observers.forEach(observer => observer.next(value));
    }
  };
}

const hot = createHotObservable();

hot.subscribe({
  next: value => console.log("Subscriber 1:", value)
});

hot.subscribe({
  next: value => console.log("Subscriber 2:", value)
});

hot.emit(100);
```

Output:

```plaintext
Subscriber 1: 100
Subscriber 2: 100
```

Both subscribers receive the same emission.

**Real-world examples:**

| Cold                     | Hot                      |
| ------------------------ | ------------------------ |
| Independent HTTP request | Shared WebSocket         |
| Independent timer        | Mouse click events       |
| File read per subscriber | Live notification stream |

**Interview point:** Hot and cold describe producer execution and sharing, not simply whether values are asynchronous or synchronous.

## **3. Why should an Observable return a teardown function?**

A teardown function releases resources created by the Observable.

Examples include:

- Clearing timers.
- Removing event listeners.
- Closing WebSocket connections.
- Aborting HTTP requests.
- Releasing subscriptions.

**Example:**

```javascript
const observable = new Observable((subscriber) => {
  let count = 0;

  const timerId = setInterval(() => {
    subscriber.next(++count);
  }, 1000);

  return () => {
    clearInterval(timerId);
    console.log("Timer cleaned up");
  };
});

const subscription = observable.subscribe({
  next: value => console.log(value)
});

setTimeout(() => {
  subscription.unsubscribe();
}, 3000);
```

Output:

```plaintext
1
2
Timer cleaned up
```

The exact number of emissions depends on timer scheduling.

**What happens without teardown?**

The timer continues running even after the subscriber stops receiving values. This can cause unnecessary resource consumption and memory leaks.

**Interview answer:** Teardown ensures resource cleanup when a subscription completes, errors, or is explicitly cancelled.

## **4. What happens when&#x20;**`complete()`**&#x20;is called multiple times?**

Only the first completion notification should be delivered.

An Observable follows a terminal-state rule:

- `complete()` terminates the subscription.
- `error()` terminates the subscription.
- After termination, no more notifications are delivered.

Example:

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(1);

  subscriber.complete();
  subscriber.complete();

  subscriber.next(2);
});

observable.subscribe({
  next: value => console.log("Value:", value),
  complete: () => console.log("Completed")
});
```

Output:

```plaintext
Value: 1
Completed
```

Why?

Our subscriber checks:

```javascript
if (closed) return;
```

Once the first `complete()` executes, `closed` becomes `true`.

The second completion and subsequent value are ignored.

## **5. What happens if&#x20;**`next()`**&#x20;is called after&#x20;**`error()`**?**

No value should be delivered.

An error is a terminal notification.

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(1);

  subscriber.error("API failed");

  subscriber.next(2);
  subscriber.complete();
});

observable.subscribe({
  next: value => console.log("Value:", value),
  error: err => console.log("Error:", err),
  complete: () => console.log("Completed")
});
```

Output:

```plaintext
Value: 1
Error: API failed
```

The value `2` and completion notification are ignored.

**Senior interview point:** Both `error()` and `complete()` close the subscription. The Observable cannot resume that subscription after a terminal notification.

## **6. Can an Observable have multiple subscribers?**

Yes.

Every call to `subscribe()` creates a subscription.

For a cold Observable, each subscription normally executes the producer independently.

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next("Hello");
  subscriber.next("World");
  subscriber.complete();
});

observable.subscribe(value => {
  console.log("Subscriber 1:", value);
});

observable.subscribe(value => {
  console.log("Subscriber 2:", value);
});
```

Output:

```plaintext
Subscriber 1: Hello
Subscriber 1: World

Subscriber 2: Hello
Subscriber 2: World
```

For a hot Observable, subscribers can share one producer.

**Important:** Each subscription has its own lifecycle. Unsubscribing one subscriber should not automatically unsubscribe other subscribers unless the producer's sharing policy explicitly requires it.

## **7. How would you implement a shared Observable?**

A shared Observable allows multiple subscribers to consume the same producer execution.

This is useful when multiple components need the same API response or WebSocket connection.

Here is a simplified multicast implementation:

```javascript
class Subject {
  constructor() {
    this.observers = new Set();
    this.closed = false;
  }

  subscribe(observerOrNext) {
    if (this.closed) {
      if (
        typeof observerOrNext === "object" &&
        typeof observerOrNext.complete === "function"
      ) {
        observerOrNext.complete();
      }

      return { unsubscribe() {} };
    }

    const observer =
      typeof observerOrNext === "function"
        ? { next: observerOrNext }
        : observerOrNext;

    this.observers.add(observer);

    return {
      unsubscribe: () => {
        this.observers.delete(observer);
      }
    };
  }

  next(value) {
    if (this.closed) return;

    this.observers.forEach(observer => {
      observer.next?.(value);
    });
  }

  complete() {
    if (this.closed) return;

    this.closed = true;

    this.observers.forEach(observer => {
      observer.complete?.();
    });

    this.observers.clear();
  }
}

const shared = new Subject();

shared.subscribe(value => console.log("Component A:", value));
shared.subscribe(value => console.log("Component B:", value));

shared.next(100);
shared.next(200);
shared.complete();
```

Output:

```plaintext
Component A: 100
Component B: 100
Component A: 200
Component B: 200
```

Both subscribers receive the same values.

In RxJS, you can share a cold Observable using:

```javascript
import { interval, share } from "rxjs";

const sharedObservable = interval(1000).pipe(
  share()
);

const sub1 = sharedObservable.subscribe(console.log);
const sub2 = sharedObservable.subscribe(console.log);
```

`share()` multicasts the source and manages subscriber reference counts.

**Senior interview point:** A shared Observable requires decisions about subscriber lifecycle, replay, error handling, completion, and when to disconnect the underlying producer.

## **8. What is the difference between&#x20;**`unsubscribe()`**&#x20;and&#x20;**`complete()`**?**

This is a very important interview question.

| unsubscribe()                              | complete()                           |
| ------------------------------------------ | ------------------------------------ |
| Called by subscriber                       | Called by producer                   |
| Stops receiving values                     | Signals successful stream completion |
| Executes teardown                          | Executes teardown                    |
| Does not call observer's complete callback | Calls observer's complete callback   |
| Can happen at any time                     | Normally occurs when stream finishes |

Example:

```javascript
const observable = new Observable((subscriber) => {
  subscriber.next(1);
  subscriber.complete();

  return () => console.log("Cleanup");
});

const subscription = observable.subscribe({
  next: value => console.log(value),
  complete: () => console.log("Completed")
});

subscription.unsubscribe();
```

Output:

```plaintext
1
Completed
Cleanup
```

Notice that `unsubscribe()` after completion does nothing because the subscription is already closed.

**Interview answer:** `complete()` is a producer notification indicating successful termination. `unsubscribe()` is a consumer action that cancels its subscription without sending a completion notification.

## **9. How would you implement&#x20;**`map()`**&#x20;and&#x20;**`filter()`**&#x20;operators?**

These operators transform and select values emitted by an Observable.

- `map()` transforms each emitted value.
- `filter()` emits only values that satisfy a condition.

### **Implement map()**

```javascript
function map(transform) {
  return source =>
    new Observable(subscriber => {
      const subscription = source.subscribe({
        next(value) {
          try {
            subscriber.next(transform(value));
          } catch (error) {
            subscriber.error(error);
          }
        },

        error(error) {
          subscriber.error(error);
        },

        complete() {
          subscriber.complete();
        }
      });

      return () => subscription.unsubscribe();
    });
}
```

### **Implement filter()**

```javascript
function filter(predicate) {
  return source =>
    new Observable(subscriber => {
      const subscription = source.subscribe({
        next(value) {
          try {
            if (predicate(value)) {
              subscriber.next(value);
            }
          } catch (error) {
            subscriber.error(error);
          }
        },

        error(error) {
          subscriber.error(error);
        },

        complete() {
          subscriber.complete();
        }
      });

      return () => subscription.unsubscribe();
    });
}
```

### **Usage**

```javascript
const numbers = new Observable(subscriber => {
  [1, 2, 3, 4, 5].forEach(value => {
    subscriber.next(value);
  });

  subscriber.complete();
});

numbers
  .pipe(
    filter(value => value % 2 === 0),
    map(value => value * 10)
  )
  .subscribe({
    next: value => console.log(value),
    complete: () => console.log("Completed")
  });
```

Output:

```plaintext
20
40
Completed
```

The execution sequence is:

**Source Observable**

1, 2, 3, 4, 5

**filter()**

Keep even values: 2, 4

**map()**

Multiply by 10: 20, 40

**Subscriber**

**20, 40**

The `.pipe()` method is not part of the basic Observable implementation shown earlier. You can add it:

```javascript
class Observable {
  // Keep the constructor and subscribe implementation.

  pipe(...operators) {
    return operators.reduce(
      (source, operator) => operator(source),
      this
    );
  }
}
```

In a real implementation, preserve the existing class methods when adding `pipe()`.

**Complexity:** Both operators process each emitted value once, so their time complexity is O(n), excluding the cost of the transform or predicate.

## **10. How would you implement&#x20;**`switchMap()`**&#x20;to cancel previous API requests?**

This is one of the most important RxJS interview questions.

**Scenario:** A user types in a search box.

```plaintext
User types: A
Request A starts

User types: AB
Request A cancelled
Request AB starts

User types: ABC
Request AB cancelled
Request ABC starts
```

Only the latest request should produce results.

### **Implementation**

```javascript
function switchMap(project) {
  return source =>
    new Observable(subscriber => {
      let innerSubscription = null;
      let sourceCompleted = false;

      const sourceSubscription = source.subscribe({
        next(value) {
          innerSubscription?.unsubscribe();

          let innerObservable;

          try {
            innerObservable = project(value);
          } catch (error) {
            subscriber.error(error);
            return;
          }

          innerSubscription = innerObservable.subscribe({
            next: result => subscriber.next(result),

            error: error => subscriber.error(error),

            complete() {
              innerSubscription = null;

              if (sourceCompleted) {
                subscriber.complete();
              }
            }
          });
        },

        error(error) {
          subscriber.error(error);
        },

        complete() {
          sourceCompleted = true;

          if (!innerSubscription) {
            subscriber.complete();
          }
        }
      });

      return () => {
        sourceSubscription.unsubscribe();
        innerSubscription?.unsubscribe();
      };
    });
}
```

### **Practical API cancellation with AbortController**

Unsubscribing only prevents delivery unless the producer implements actual cancellation.

For a fetch-based Observable:

```javascript
function fetchObservable(url) {
  return new Observable(subscriber => {
    const controller = new AbortController();

    fetch(url, {
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP error: ${response.status}`);
        }

        return response.json();
      })
      .then(data => {
        subscriber.next(data);
        subscriber.complete();
      })
      .catch(error => {
        if (error.name !== "AbortError") {
          subscriber.error(error);
        }
      });

    return () => {
      controller.abort();
    };
  });
}
```

Now when `switchMap()` unsubscribes the previous inner Observable, its teardown aborts the previous HTTP request.

**Real-world use cases:**

- Search autocomplete.
- Product filtering.
- User lookup.
- Live form validation.
- Route-based API requests.

**Important interview distinction:**

| Operator     | Behavior                                                        |
| ------------ | --------------------------------------------------------------- |
| `switchMap`  | Cancels previous inner subscription                             |
| `mergeMap`   | Allows concurrent inner subscriptions                           |
| `concatMap`  | Executes inner subscriptions sequentially                       |
| `exhaustMap` | Ignores new source values while an inner subscription is active |

## **11. How would you handle an error thrown inside an observer's&#x20;**`next()`**&#x20;callback?**

Example:

```javascript
const observable = new Observable(subscriber => {
  subscriber.next(10);
  subscriber.next(20);
  subscriber.complete();
});

observable.subscribe({
  next(value) {
    if (value === 20) {
      throw new Error("Something went wrong");
    }

    console.log(value);
  },

  error(error) {
    console.log("Error:", error.message);
  }
});
```

There is an important distinction:

**An exception thrown inside the consumer's observer callback is not automatically the same as an error emitted by the producer.**

A robust implementation should have an explicit policy for observer callback exceptions.

For a simple custom implementation, you can catch the exception and report it through an error-reporting mechanism:

```javascript
function safeNext(observer, value) {
  try {
    observer.next?.(value);
  } catch (error) {
    reportUnhandledObserverError(error);
  }
}
```

For example:

```javascript
function reportUnhandledObserverError(error) {
  setTimeout(() => {
    throw error;
  }, 0);
}
```

This reports the exception without incorrectly sending it back into the producer's `error()` channel.

**RxJS interview point:** RxJS handles exceptions thrown by consumer callbacks separately from source errors. Do not assume every exception in `next()` automatically triggers the observer's `error()` callback.

## **12. How would you implement a Subject that acts as both an Observable and an Observer?**

A Subject is both:

- An **Observer**: It can receive values through `next()`, `error()`, and `complete()`.
- An **Observable**: Other consumers can subscribe to it.

It is commonly used for multicasting.

### **Basic Subject implementation**

```javascript
class Subject {
  constructor() {
    this.observers = new Set();
    this.closed = false;
    this.hasError = false;
    this.thrownError = null;
  }

  subscribe(observerOrNext) {
    const observer =
      typeof observerOrNext === "function"
        ? { next: observerOrNext }
        : observerOrNext || {};

    if (this.hasError) {
      observer.error?.(this.thrownError);
      return { unsubscribe() {} };
    }

    if (this.closed) {
      observer.complete?.();
      return { unsubscribe() {} };
    }

    this.observers.add(observer);

    return {
      unsubscribe: () => {
        this.observers.delete(observer);
      }
    };
  }

  next(value) {
    if (this.closed) return;

    [...this.observers].forEach(observer => {
      observer.next?.(value);
    });
  }

  error(error) {
    if (this.closed) return;

    this.closed = true;
    this.hasError = true;
    this.thrownError = error;

    [...this.observers].forEach(observer => {
      observer.error?.(error);
    });

    this.observers.clear();
  }

  complete() {
    if (this.closed) return;

    this.closed = true;

    [...this.observers].forEach(observer => {
      observer.complete?.();
    });

    this.observers.clear();
  }
}
```

### **Usage**

```javascript
const subject = new Subject();

// Subscriber 1
subject.subscribe({
  next: value => console.log("Component A:", value)
});

// Subscriber 2
subject.subscribe({
  next: value => console.log("Component B:", value)
});

// Subject emits values
subject.next(100);
subject.next(200);

subject.complete();
```

Output:

```plaintext
Component A: 100
Component B: 100

Component A: 200
Component B: 200
```

### **Subject vs BehaviorSubject vs ReplaySubject**

| Type            | Behavior                                                            |
| --------------- | ------------------------------------------------------------------- |
| Subject         | Receives future values only                                         |
| BehaviorSubject | Stores the latest value and sends it immediately to new subscribers |
| ReplaySubject   | Replays a configured number of previous values                      |

These are RxJS concepts. The implementation above is a simplified Subject, not a complete RxJS replacement.

# **Senior interview revision sheet**

Here are the 12 topics condensed for quick revision.

| Topic                   | Key point                                      |
| ----------------------- | ---------------------------------------------- |
| Promise vs Observable   | Single result vs stream                        |
| Hot vs Cold             | Shared vs independent producer                 |
| Teardown                | Resource cleanup                               |
| Multiple complete       | Only first terminal event matters              |
| next after error        | Ignored                                        |
| Multiple subscribers    | Supported                                      |
| Shared Observable       | Multicasting                                   |
| unsubscribe vs complete | Consumer cancellation vs producer notification |
| map                     | Transform values                               |
| filter                  | Select values                                  |
| switchMap               | Cancel previous inner subscription             |
| Subject                 | Both Observer and Observable                   |

## **Important production-level considerations**

The implementations above are educational. Before using a custom Observable implementation in a production application, address:

1. Safe observer callback exception handling.
2. Teardown errors and nested teardown resources.
3. Synchronous subscription and completion edge cases.
4. Re-entrant emissions and subscriber removal.
5. Cancellation of actual underlying operations.
6. Terminal state and late-subscriber behavior.
7. TypeScript generics and operator typing.

For real applications, prefer RxJS rather than maintaining your own implementation.

## **Practice: Senior-level scenario questions**

Try these five additional questions:

1. You have a search API that takes 3 seconds to respond. The user types five different search terms within 2 seconds. How would you ensure only the latest result is displayed?
2. Three React components need the same WebSocket data. How would you share one connection and close it when no component needs it?
3. An Observable emits 10,000 values per second. How would you prevent the UI from becoming unresponsive?
4. A component subscribes to an Observable but unmounts before the API responds. How would you prevent memory leaks and stale updates?
5. You need to retry a failed HTTP request three times with a delay. How would you implement this using Observable operators?

These scenarios are particularly useful for senior React and JavaScript interviews because they test practical understanding of streams, cancellation, performance, and lifecycle management.

# **5 Senior React / JavaScript Observable Scenario Questions – Answers**

These scenarios test practical knowledge of RxJS, API cancellation, WebSocket management, React lifecycle, performance optimization, and error handling.

I'll explain each with a real-world situation, implementation, and senior-level interview points.

## **1. Search API takes 3 seconds. User types five different search terms within 2 seconds. How do you ensure only the latest result is displayed?**

Recommended: debounceTime + switchMap

### **Real-world scenario**

Imagine an e-commerce application where users search for products.

```plaintext
User types: L
Request L starts

User types: La
Request La starts

User types: Lap
Request Lap starts

User types: Lapt
Request Lapt starts

User types: Laptop
Request Laptop starts
```

We don't want all five requests to continue unnecessarily.

### **Solution using RxJS**

```javascript
import {
  Subject,
  debounceTime,
  distinctUntilChanged,
  switchMap,
  catchError,
  of,
  from
} from "rxjs";

const searchSubject = new Subject();

const searchSubscription = searchSubject
  .pipe(
    debounceTime(300),
    distinctUntilChanged(),

    switchMap(searchText =>
      from(
        fetch(`/api/products?search=${encodeURIComponent(searchText)}`)
          .then(response => {
            if (!response.ok) {
              throw new Error("Search request failed");
            }

            return response.json();
          })
      ).pipe(
        catchError(error => {
          console.error(error);
          return of([]);
        })
      )
    )
  )
  .subscribe(results => {
    console.log("Latest results:", results);
  });

// Simulate user typing
searchSubject.next("L");
searchSubject.next("La");
searchSubject.next("Lap");
searchSubject.next("Lapt");
searchSubject.next("Laptop");
```

### **How it works**

| Operator                 | Purpose                               |
| ------------------------ | ------------------------------------- |
| `debounceTime(300)`      | Wait for 300 ms of inactivity         |
| `distinctUntilChanged()` | Ignore duplicate search terms         |
| `switchMap()`            | Unsubscribe from the previous request |
| `catchError()`           | Handle request failures               |

**Important:** `switchMap()` cancels the previous inner subscription. However, wrapping a normal `fetch()` Promise using `from()` does not cancel the underlying HTTP request.

For actual HTTP cancellation, use `AbortController`:

```javascript
import { Observable, Subject } from "rxjs";
import {
  debounceTime,
  distinctUntilChanged,
  switchMap
} from "rxjs";

function searchProducts(searchText) {
  return new Observable(subscriber => {
    const controller = new AbortController();

    fetch(`/api/products?search=${encodeURIComponent(searchText)}`, {
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Request failed");
        }

        return response.json();
      })
      .then(data => {
        subscriber.next(data);
        subscriber.complete();
      })
      .catch(error => {
        if (error.name !== "AbortError") {
          subscriber.error(error);
        }
      });

    return () => controller.abort();
  });
}

const search$ = new Subject();

const subscription = search$
  .pipe(
    debounceTime(300),
    distinctUntilChanged(),
    switchMap(searchProducts)
  )
  .subscribe({
    next: results => console.log(results),
    error: error => console.error(error)
  });
```

Senior interview takeaway

Use `switchMap()` when only the latest request matters.

Other useful operators:

- `mergeMap()` – when all requests should execute concurrently.
- `concatMap()` – when requests must execute sequentially.
- `exhaustMap()` – when new requests should be ignored while one is running.

## **2. Three React components need the same WebSocket data. How would you share one connection and close it when no component needs it?**

### **Real-world scenario**

Imagine a banking dashboard:

- Header displays account balance.
- Transaction component displays recent transactions.
- Notification component displays account alerts.

All three components need the same WebSocket connection.

We should avoid creating three separate WebSocket connections.

### **Solution using RxJS**

Use `webSocket()` and `share()`.

```javascript
import { webSocket } from "rxjs/webSocket";
import { share } from "rxjs";

const socket$ = webSocket("wss://example.com/updates");

const sharedSocket$ = socket$.pipe(
  share()
);
```

Now multiple components subscribe to the same shared stream.

### **React component example**

```javascript
import { useEffect, useState } from "react";

function useWebSocketData() {
  const [data, setData] = useState(null);

  useEffect(() => {
    const subscription = sharedSocket$.subscribe({
      next: value => setData(value),
      error: error => console.error(error)
    });

    return () => {
      subscription.unsubscribe();
    };
  }, []);

  return data;
}

function AccountBalance() {
  const data = useWebSocketData();

  return <div>Balance: {data?.balance ?? "Loading..."}</div>;
}

function Transactions() {
  const data = useWebSocketData();

  return <div>Transactions: {data?.transactions?.length ?? 0}</div>;
}

function Notifications() {
  const data = useWebSocketData();

  return <div>Alerts: {data?.alerts?.length ?? 0}</div>;
}
```

### **How connection management works**

**Shared WebSocket**

One connection

**Header**

**Transactions**

**Alerts**

Each component owns its subscription.

Last subscriber leaves → shared source disconnects

`share()` multicasts the source and normally uses reference-counted subscription management. When the subscriber count reaches zero, it disconnects from the source.

**Important:** For this behavior, the WebSocket source must be managed correctly. RxJS `webSocket()` supports connection management and closing when its subscription is disposed, but reconnect, authentication, and message serialization policies still need to be designed.

### **Senior-level considerations**

- Avoid opening a new socket in every component.
- Handle reconnects and network interruptions.
- Handle authentication token expiration.
- Decide whether new subscribers need the latest message.
- Use `shareReplay(1)` only when replaying the latest value is appropriate.
- Avoid sharing user-specific streams across different authenticated sessions.

## **3. An Observable emits 10,000 values per second. How would you prevent the UI from becoming unresponsive?**

### **Real-world scenario**

A stock trading dashboard receives thousands of market updates every second.

Updating React state for every event can cause excessive rendering.

### **Solution 1: Use&#x20;**`auditTime()`

```javascript
import { auditTime } from "rxjs";

const subscription = stockPrice$
  .pipe(
    auditTime(100)
  )
  .subscribe(price => {
    setStockPrice(price);
  });
```

This emits the latest value from each 100 ms window.

Instead of updating React approximately 10,000 times per second, the UI updates at most approximately 10 times per second.

### **Solution 2: Use&#x20;**`sampleTime()`

```javascript
import { sampleTime } from "rxjs";

const subscription = stockPrice$
  .pipe(
    sampleTime(100)
  )
  .subscribe(price => {
    setStockPrice(price);
  });
```

This samples the latest available value at regular intervals.

### **Solution 3: Batch values**

Sometimes we need all events, not just the latest one.

```javascript
import { bufferTime, filter } from "rxjs";

const subscription = stockPrice$
  .pipe(
    bufferTime(100),
    filter(batch => batch.length > 0)
  )
  .subscribe(batch => {
    setStockPrices(previous => [
      ...previous,
      ...batch
    ]);
  });
```

This collects values into batches before updating React.

For a production dashboard, you would generally aggregate or retain only the necessary data instead of indefinitely appending every update.

### **Comparison**

| Operator       | Behavior                            | Suitable for      |
| -------------- | ----------------------------------- | ----------------- |
| `debounceTime` | Emits after inactivity              | Search input      |
| `throttleTime` | Limits emission frequency           | Button clicks     |
| `auditTime`    | Emits latest value at end of window | Live prices       |
| `sampleTime`   | Samples periodically                | Dashboard metrics |
| `bufferTime`   | Collects batches                    | Event processing  |

### **Senior-level consideration**

`useMemo()` does not solve excessive incoming events because it does not reduce how frequently state updates occur.

For CPU-heavy calculations, consider Web Workers.

For financial applications, don't discard important transaction events just to improve rendering performance. Preserve the authoritative data stream and optimize only the UI representation.

## **4. A React component subscribes to an Observable but unmounts before the API responds. How would you prevent memory leaks and stale updates?**

### **Real-world scenario**

A user opens a customer profile page.

The component subscribes to an API request.

Before the response arrives, the user navigates to another page.

We must prevent the old component from processing the result.

### **Solution using useEffect cleanup**

```javascript
import { useEffect, useState } from "react";

function UserProfile({ userId }) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    const subscription = fetchUser(userId).subscribe({
      next: data => {
        setUser(data);
      },

      error: error => {
        console.error(error);
      }
    });

    return () => {
      subscription.unsubscribe();
    };
  }, [userId]);

  return (
    <div>
      {user ? user.name : "Loading..."}
    </div>
  );
}
```

Here, `fetchUser()` returns an Observable with an `AbortController` teardown:

```javascript
import { Observable } from "rxjs";

function fetchUser(userId) {
  return new Observable(subscriber => {
    const controller = new AbortController();

    fetch(`/api/users/${userId}`, {
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch user");
        }

        return response.json();
      })
      .then(user => {
        subscriber.next(user);
        subscriber.complete();
      })
      .catch(error => {
        if (error.name !== "AbortError") {
          subscriber.error(error);
        }
      });

    return () => controller.abort();
  });
}
```

### **What happens during unmount?**

1. React component mounts.
2. Observable subscription starts and HTTP request begins.
3. User navigates to another page.
4. `useEffect` cleanup runs.
5. `unsubscribe()` invokes teardown.
6. `AbortController` cancels the pending HTTP request.

### **What about changing userId without unmounting?**

React runs the previous effect's cleanup before starting the effect for the new `userId`.

This prevents an older request from continuing to update the UI.

**Senior interview takeaway:** Always clean up subscriptions inside `useEffect`. If the underlying operation supports cancellation, connect unsubscription to that cancellation mechanism.

## **5. You need to retry a failed HTTP request three times with a delay. How would you implement this using Observable operators?**

### **Real-world scenario**

A banking dashboard requests account transaction data.

Sometimes the API fails because of temporary network issues.

We want to retry the request three times before showing an error.

### **Solution using retry and delay**

```javascript
import { Observable, timer } from "rxjs";
import {
  retry,
  catchError
} from "rxjs";

function fetchTransactions() {
  return new Observable(subscriber => {
    const controller = new AbortController();

    fetch("/api/transactions", {
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) {
          throw new Error(`HTTP ${response.status}`);
        }

        return response.json();
      })
      .then(data => {
        subscriber.next(data);
        subscriber.complete();
      })
      .catch(error => {
        if (error.name !== "AbortError") {
          subscriber.error(error);
        }
      });

    return () => controller.abort();
  });
}

const subscription = fetchTransactions()
  .pipe(
    retry({
      count: 3,
      delay: (error, retryCount) => {
        console.log(`Retry attempt: ${retryCount}`);

        return timer(1000);
      }
    }),

    catchError(error => {
      console.error("All retry attempts failed:", error);

      throw error;
    })
  )
  .subscribe({
    next: transactions => {
      console.log("Transactions:", transactions);
    },

    error: error => {
      console.error("Final API error:", error);
    }
  });
```

### **Retry execution**

**Initial API request**

**Request failed**

**Wait 1 second → Retry 1**

**Wait 1 second → Retry 2**

**Wait 1 second → Retry 3**

**Success**

Return data

**Failure**

Return final error

**Important:** `count: 3` means three additional retries after the initial attempt, so there can be up to four total requests.

### **Advanced: Exponential backoff**

Instead of retrying every second, increase the delay after each failure.

```javascript
import { retry, timer } from "rxjs";

const retryConfig = {
  count: 3,

  delay: (error, retryCount) => {
    const delayMs = Math.min(
      1000 * 2 ** (retryCount - 1),
      10000
    );

    return timer(delayMs);
  }
};
```

| Attempt | Delay before retry |
| ------- | ------------------ |
| Retry 1 | 1 second           |
| Retry 2 | 2 seconds          |
| Retry 3 | 4 seconds          |

**Senior-level consideration:**

Do not blindly retry every error.

- Retry temporary network errors.
- Consider retrying HTTP 429 and selected 5xx responses.
- Avoid automatically retrying most 4xx errors.
- Respect `Retry-After` headers.
- Use idempotency keys for retryable financial write operations.
- Apply a maximum retry count and total timeout.

For financial transactions, retrying a POST request without idempotency protection can create duplicate transactions.

# **Final senior interview revision**

| Question               | Main concept            | Important API                  |
| ---------------------- | ----------------------- | ------------------------------ |
| Search autocomplete    | Latest request wins     | `debounceTime`, `switchMap`    |
| Shared WebSocket       | Multicasting            | `share`, `webSocket`           |
| High-frequency updates | Rate control / batching | `auditTime`, `bufferTime`      |
| React unmount          | Subscription cleanup    | `useEffect`, `unsubscribe`     |
| API retry              | Retry policy            | `retry`, `timer`, `catchError` |

## **Additional challenge questions**

These are the next level of questions an interviewer may ask:

1. What is the difference between `share()` and `shareReplay()`?
2. How would you prevent duplicate API calls when multiple React components request the same data?
3. How would you implement a timeout for an Observable API request?
4. How would you handle WebSocket reconnection with exponential backoff?
5. How would you prevent an older API response from overwriting newer React state?
6. How would you implement a custom `retryWhen()` operator?
7. What happens if `switchMap()` receives a new value while the previous inner Observable is completing?

**My recommendation:** Practise implementing `switchMap`, `share`, `retry`, and `takeUntil` from scratch. These are particularly valuable for senior JavaScript and React interviews.

# **7 Advanced RxJS Interview Questions – Senior React Developer**

These questions go deeper into API optimization, Observable sharing, cancellation, retry strategies, WebSocket lifecycle, and concurrency.

For each question, let's cover the concept, real-world scenario, implementation, and important interview points.

## **1. What is the difference between&#x20;**`share()`**&#x20;and&#x20;**`shareReplay()`**?**

Both operators allow multiple subscribers to share one source Observable, but they differ in how they handle previously emitted values.

### `share()`

- Shares one source subscription between multiple active subscribers.
- Does not replay previous values to new subscribers.
- A new subscriber generally receives only future emissions.
- By default, it resets after errors, completion, or when the subscriber count reaches zero.

```javascript
import { interval } from "rxjs";
import { share, take } from "rxjs";

const shared$ = interval(1000).pipe(
  take(5),
  share()
);

const sub1 = shared$.subscribe(value => {
  console.log("A:", value);
});

setTimeout(() => {
  const sub2 = shared$.subscribe(value => {
    console.log("B:", value);
  });
}, 2500);
```

Conceptually, subscriber B joins the existing execution and does not receive earlier values.

### `shareReplay()`

- Shares one source subscription.
- Caches a configured number of previous values.
- New subscribers can receive cached values immediately.
- Useful when multiple components need the latest API response.

```javascript
import { interval } from "rxjs";
import { shareReplay, take } from "rxjs";

const shared$ = interval(1000).pipe(
  take(5),
  shareReplay({
    bufferSize: 1,
    refCount: true
  })
);

shared$.subscribe(value => {
  console.log("A:", value);
});

setTimeout(() => {
  shared$.subscribe(value => {
    console.log("B:", value);
  });
}, 2500);
```

Subscriber B receives the latest cached value and then future values.

### **Comparison**

| Feature                               | share()       | shareReplay()                        |
| ------------------------------------- | ------------- | ------------------------------------ |
| Multicasting                          | Yes           | Yes                                  |
| Replays old values                    | No            | Yes                                  |
| Stores previous values                | No            | Yes                                  |
| Late subscriber receives latest value | No            | Yes, if cached                       |
| API response caching                  | Not by itself | Useful                               |
| WebSocket sharing                     | Yes           | Useful when latest message is needed |

**Important:** `shareReplay({ bufferSize: 1, refCount: true })` is not a complete application-level cache. When the source completes, its cached result can remain available to later subscribers. When designing caches, consider expiration, invalidation, user identity, and memory usage.

**Interview answer:** `share()` shares an active execution, whereas `shareReplay()` also replays previously emitted values to late subscribers.

## **2. How would you prevent duplicate API calls when multiple React components request the same data?**

Recommended: shareReplay(1)

### **Real-world scenario**

A banking dashboard has three components:

- Account balance.
- Transaction summary.
- Account overview.

All three need the same account details.

Without sharing, each component might trigger a separate HTTP request.

### **Solution using RxJS**

```javascript
import { Observable } from "rxjs";
import { shareReplay } from "rxjs";

function getAccountDetails(accountId) {
  return new Observable(subscriber => {
    const controller = new AbortController();

    fetch(`/api/accounts/${accountId}`, {
      signal: controller.signal
    })
      .then(response => {
        if (!response.ok) {
          throw new Error("Failed to fetch account");
        }

        return response.json();
      })
      .then(data => {
        subscriber.next(data);
        subscriber.complete();
      })
      .catch(error => {
        if (error.name !== "AbortError") {
          subscriber.error(error);
        }
      });

    return () => controller.abort();
  }).pipe(
    shareReplay({
      bufferSize: 1,
      refCount: true
    })
  );
}
```

However, there is one important detail: calling `getAccountDetails(accountId)` separately in three components creates three separate shared Observable instances.

We need to cache the Observable instance.

### **Improved solution using Map**

```javascript
const accountCache = new Map();

function getAccountDetails(accountId) {
  if (!accountCache.has(accountId)) {
    const request$ = createAccountRequest(accountId).pipe(
      shareReplay({
        bufferSize: 1,
        refCount: false
      })
    );

    accountCache.set(accountId, request$);
  }

  return accountCache.get(accountId);
}
```

Here, `createAccountRequest()` contains the HTTP Observable implementation.

Now all components requesting the same account ID receive the same shared Observable.

### **React usage**

```javascript
import { useEffect, useState } from "react";

function useAccountDetails(accountId) {
  const [account, setAccount] = useState(null);

  useEffect(() => {
    const subscription = getAccountDetails(accountId).subscribe({
      next: data => setAccount(data),
      error: error => console.error(error)
    });

    return () => subscription.unsubscribe();
  }, [accountId]);

  return account;
}
```

### **Senior-level considerations**

- Cache by a unique request key.
- Invalidate cache after account updates.
- Avoid sharing user-specific data across authentication sessions.
- Consider cache expiration.
- Handle failed requests and cache eviction.
- Decide whether an in-flight request should be cancelled when all consumers leave.

For financial dashboards, cache invalidation is particularly important after balance or transaction updates.

## **3. How would you implement a timeout for an Observable API request?**

Use RxJS `timeout()`.

### **Real-world scenario**

An API should return within five seconds.

If it doesn't, the application should stop waiting and display a timeout message.

### **Implementation**

```javascript
import { timeout, catchError, throwError } from "rxjs";

const subscription = getAccountDetails("123")
  .pipe(
    timeout({
      first: 5000
    }),

    catchError(error => {
      console.error("Request timed out or failed:", error);

      return throwError(() => error);
    })
  )
  .subscribe({
    next: data => console.log(data),
    error: error => console.log("API error:", error)
  });
```

### **Custom timeout implementation**

Let's understand how to implement a simplified timeout operator.

```javascript
import { Observable } from "rxjs";

function myTimeout(delayMs) {
  return source =>
    new Observable(subscriber => {
      const timerId = setTimeout(() => {
        subscriber.error(
          new Error("Observable timed out")
        );
      }, delayMs);

      const subscription = source.subscribe({
        next(value) {
          subscriber.next(value);
        },

        error(error) {
          subscriber.error(error);
        },

        complete() {
          subscriber.complete();
        }
      });

      return () => {
        clearTimeout(timerId);
        subscription.unsubscribe();
      };
    });
}
```

This version implements a timeout from subscription start. A production-grade timeout operator must also handle synchronous emissions, timer reset policies, and precise teardown ordering.

**Important distinction:** The timeout operator terminates the Observable subscription. It does not necessarily cancel the underlying HTTP request unless the HTTP producer connects teardown to `AbortController`.

For an API request, combine timeout with proper cancellation logic.

## **4. How would you handle WebSocket reconnection with exponential backoff?**

### **Real-world scenario**

A banking dashboard receives live transaction notifications through a WebSocket.

Sometimes:

- Internet connection is lost.
- The server restarts.
- The WebSocket connection closes unexpectedly.
- The authentication session expires.

We need to reconnect automatically without sending too many requests to the server.

### **Solution using RxJS**

```javascript
import { webSocket } from "rxjs/webSocket";
import { retry, timer, share } from "rxjs";

const socket$ = webSocket("wss://example.com/notifications");

const sharedSocket$ = socket$.pipe(
  retry({
    count: Infinity,

    delay: (error, retryCount) => {
      const delayMs = Math.min(
        1000 * 2 ** (retryCount - 1),
        30000
      );

      console.log(`Reconnecting in ${delayMs} ms`);

      return timer(delayMs);
    }
  }),

  share()
);
```

### **Exponential backoff calculation**

**Reconnection schedule**

**Retry 1**

1 second

**Retry 2**

2 seconds

**Retry 3**

4 seconds

**Retry 4**

8 seconds

**Retry 5**

16 seconds

Maximum delay is capped at 30 seconds in the implementation.

### **Production considerations**

The example is a starting point, not a complete WebSocket reconnection manager.

1. Retry only unexpected disconnections.
2. Don't retry indefinitely for authentication failures.
3. Add random jitter to avoid many clients reconnecting simultaneously.
4. Re-authenticate when credentials expire.
5. Resubscribe to required channels after reconnecting.
6. Avoid duplicate subscriptions and duplicate message processing.
7. Stop retrying when the application no longer needs the connection.

**Important RxJS detail:** `retry()` retries when its source errors. A normal WebSocket close may complete rather than error, depending on the close event. If unexpected normal closures must reconnect, explicitly convert those closures into errors or implement reconnection around the WebSocket lifecycle.

For example, a backoff with jitter:

```javascript
function getReconnectDelay(retryCount) {
  const exponentialDelay = Math.min(
    1000 * 2 ** (retryCount - 1),
    30000
  );

  const jitter = Math.random() * 500;

  return exponentialDelay + jitter;
}
```

**Interview answer:** Use exponential backoff with a maximum delay and jitter. Handle authentication and intentional disconnects separately from temporary network failures.

## **5. How would you prevent an older API response from overwriting newer React state?**

### **Real-world scenario**

A user selects different accounts quickly:

```plaintext
Request A starts
Request B starts
Request B completes
Request A completes
```

If we blindly update state, the older response A could overwrite the newer response B.

This is called a **race condition**.

### **Solution 1: Use&#x20;**`switchMap()`

This is usually the cleanest solution when using RxJS.

```javascript
import { Subject, switchMap } from "rxjs";

const accountSelection$ = new Subject();

const subscription = accountSelection$
  .pipe(
    switchMap(accountId =>
      fetchAccount(accountId)
    )
  )
  .subscribe({
    next: account => {
      setAccount(account);
    },

    error: error => {
      console.error(error);
    }
  });

// User selections
accountSelection$.next("A");
accountSelection$.next("B");
```

When B arrives, `switchMap()` unsubscribes from A's inner subscription.

For actual network cancellation, `fetchAccount()` must return an Observable whose teardown aborts the request.

### **Solution 2: Use AbortController in React**

```javascript
import { useEffect, useState } from "react";

function AccountDetails({ accountId }) {
  const [account, setAccount] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadAccount() {
      try {
        const response = await fetch(
          `/api/accounts/${accountId}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to load account");
        }

        const data = await response.json();

        if (!controller.signal.aborted) {
          setAccount(data);
        }
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    loadAccount();

    return () => {
      controller.abort();
    };
  }, [accountId]);

  return <div>{account?.name ?? "Loading..."}</div>;
}
```

When `accountId` changes, React runs the previous effect's cleanup before starting the next effect. The previous request is aborted.

### **Solution 3: Use a request ID**

Useful when requests cannot be cancelled.

```javascript
let latestRequestId = 0;

async function loadAccount(accountId) {
  const requestId = ++latestRequestId;

  const response = await fetch(`/api/accounts/${accountId}`);
  const data = await response.json();

  if (requestId === latestRequestId) {
    setAccount(data);
  }
}
```

In a React component, store the request ID in a `useRef` rather than a module-level variable:

```javascript
const requestIdRef = useRef(0);

async function loadAccount(accountId) {
  const requestId = ++requestIdRef.current;

  const response = await fetch(`/api/accounts/${accountId}`);
  const data = await response.json();

  if (requestId === requestIdRef.current) {
    setAccount(data);
  }
}
```

### **Comparison**

| Approach          | Benefit                                             |
| ----------------- | --------------------------------------------------- |
| `switchMap()`     | Automatically switches to latest inner subscription |
| `AbortController` | Cancels supported network requests                  |
| Request ID        | Prevents stale results from updating state          |

**Senior interview answer:** Prefer cancellation with `switchMap()` or `AbortController`. Use request IDs when the underlying operation cannot be cancelled. These techniques prevent stale responses from overwriting newer state.

## **6. How would you implement a custom&#x20;**`retryWhen()`**&#x20;operator?**

### **What does&#x20;**`retryWhen()`**&#x20;do?**

`retryWhen()` allows us to decide when a failed Observable should be retried.

For example:

- First failure: wait 1 second.
- Second failure: wait 2 seconds.
- Third failure: wait 4 seconds.
- After the retry limit: send the final error.

### **RxJS implementation**

```javascript
import {
  retryWhen,
  scan,
  mergeMap,
  timer,
  throwError
} from "rxjs";

const retryStrategy = retryWhen(errors =>
  errors.pipe(
    scan((retryCount, error) => {
      if (retryCount >= 3) {
        throw error;
      }

      return retryCount + 1;
    }, 0),

    mergeMap(retryCount =>
      timer(1000 * 2 ** (retryCount - 1))
    )
  )
);
```

Usage:

```javascript
fetchTransactions()
  .pipe(retryStrategy)
  .subscribe({
    next: data => console.log(data),
    error: error => console.error("Final error:", error)
  });
```

### **Implement a simplified retry operator from scratch**

The following implementation retries after a fixed delay and supports cancellation.

```javascript
import { Observable } from "rxjs";

function myRetry(maxRetries, delayMs) {
  return source =>
    new Observable(subscriber => {
      let attempts = 0;
      let innerSubscription = null;
      let retryTimer = null;
      let stopped = false;

      function subscribeToSource() {
        if (stopped || subscriber.closed) return;

        innerSubscription = source.subscribe({
          next(value) {
            subscriber.next(value);
          },

          error(error) {
            if (attempts >= maxRetries) {
              subscriber.error(error);
              return;
            }

            attempts++;

            retryTimer = setTimeout(() => {
              retryTimer = null;
              subscribeToSource();
            }, delayMs);
          },

          complete() {
            subscriber.complete();
          }
        });
      }

      subscribeToSource();

      return () => {
        stopped = true;

        innerSubscription?.unsubscribe();

        if (retryTimer !== null) {
          clearTimeout(retryTimer);
        }
      };
    });
}
```

Usage:

```javascript
fetchTransactions()
  .pipe(
    myRetry(3, 1000)
  )
  .subscribe({
    next: data => console.log(data),
    error: error => console.error(error)
  });
```

Here, `myRetry(3, 1000)` means three additional attempts after the initial attempt.

**Important:** This is a simplified implementation. Production retry operators should carefully handle synchronous source errors, retry timing, teardown exceptions, and cancellation during an in-progress retry.

### **Senior-level follow-up**

What is the difference between `retry()` and `retryWhen()`?

| retry()                            | retryWhen()                            |
| ---------------------------------- | -------------------------------------- |
| Retries automatically              | Allows custom retry notification logic |
| Supports retry count               | Supports custom retry policies         |
| Can configure delay in modern RxJS | Can use notifier streams               |
| Simpler                            | More flexible                          |

Note: In modern RxJS, `retry({ count, delay })` handles many use cases that previously required `retryWhen()`. `retryWhen()` is deprecated in newer RxJS versions, so understand it for interviews but prefer `retry()` for new code.

## **7. What happens if&#x20;**`switchMap()`**&#x20;receives a new value while the previous inner Observable is completing?**

This question tests your understanding of asynchronous execution and subscription lifecycle.

### **Scenario A: Previous Observable is still running**

```javascript
source$.pipe(
  switchMap(value => fetchData(value))
);
```

If a new value arrives while the previous inner Observable is still active:

1. The previous inner subscription is unsubscribed.
2. Its teardown executes.
3. A new inner Observable is created.
4. The new subscription starts.

### **Scenario B: Previous Observable has already completed**

If the previous inner Observable has already completed, its subscription is closed.

When a new source value arrives, `switchMap()` simply subscribes to the new inner Observable.

There is nothing left to cancel.

### **Visual explanation**

**Previous request is still active**

Request A – Running

New value B arrives

Request A – Unsubscribed

Request B – Started

**Previous request has already completed**

Request A – Completed

New value B arrives

Request B – Started normally

### **Important edge case: source completion**

The outer source completing does not immediately complete the result if an inner Observable is still active.

`switchMap()` waits for the active inner Observable to complete.

For example:

```javascript
import { of, interval } from "rxjs";
import { switchMap, take } from "rxjs";

of("A").pipe(
  switchMap(() => interval(1000).pipe(take(3)))
).subscribe({
  next: value => console.log(value),
  complete: () => console.log("Completed")
});
```

Output:

```plaintext
0
1
2
Completed
```

The outer Observable completes immediately after emitting `"A"`, but the inner Observable continues until it completes.

**Interview answer:** A new source emission causes `switchMap()` to unsubscribe from the previous inner subscription before subscribing to the new one. If the previous inner has already completed, no cancellation is needed. If the outer source completes, the active inner is allowed to finish before the result completes.

# **Bonus: Implement four important RxJS operators from scratch**

For a senior JavaScript interview, don't just memorize operator definitions. Be prepared to implement their basic behavior.

We'll use RxJS's `Observable` and `Subject` as building blocks, while implementing the operator logic ourselves.

## **1. Implement&#x20;**`switchMap()`

**Requirement:** Cancel the previous inner subscription whenever a new source value arrives.

```javascript
import { Observable } from "rxjs";

function mySwitchMap(project) {
  return source =>
    new Observable(subscriber => {
      let innerSubscription = null;
      let sourceCompleted = false;
      let innerId = 0;

      const sourceSubscription = source.subscribe({
        next(value) {
          innerSubscription?.unsubscribe();
          innerSubscription = null;

          const currentId = ++innerId;
          let completedSynchronously = false;

          let inner;

          try {
            inner = project(value);
          } catch (error) {
            subscriber.error(error);
            return;
          }

          const candidate = inner.subscribe({
            next(result) {
              if (currentId === innerId) {
                subscriber.next(result);
              }
            },

            error(error) {
              if (currentId === innerId) {
                subscriber.error(error);
              }
            },

            complete() {
              if (currentId !== innerId) return;

              completedSynchronously = true;
              innerSubscription = null;

              if (sourceCompleted) {
                subscriber.complete();
              }
            }
          });

          if (!completedSynchronously) {
            innerSubscription = candidate;
          }
        },

        error(error) {
          subscriber.error(error);
        },

        complete() {
          sourceCompleted = true;

          if (!innerSubscription) {
            subscriber.complete();
          }
        }
      });

      return () => {
        innerId++;
        sourceSubscription.unsubscribe();
        innerSubscription?.unsubscribe();
      };
    });
}
```

Usage:

```javascript
import { of } from "rxjs";

of(1, 2, 3)
  .pipe(
    mySwitchMap(value => of(value * 10))
  )
  .subscribe(console.log);
```

Output:

```plaintext
10
20
30
```

**Interview points:**

- Previous inner subscription is cancelled.
- Only the latest inner subscription can emit.
- Outer completion waits for the active inner subscription.
- Synchronous inner completion must be handled correctly.

This is a simplified implementation for Observable inputs, not a complete replacement for RxJS `switchMap()`.

## **2. Implement&#x20;**`share()`

**Requirement:** Multiple subscribers should share one source execution.

We can use a Subject to multicast values.

```javascript
import { Observable, Subject } from "rxjs";

function myShare() {
  return source => {
    let subject = null;
    let sourceSubscription = null;
    let refCount = 0;

    return new Observable(subscriber => {
      if (!subject) {
        subject = new Subject();
      }

      const currentSubject = subject;

      refCount++;

      const innerSubscription =
        currentSubject.subscribe(subscriber);

      if (!sourceSubscription) {
        sourceSubscription = source.subscribe({
          next: value => currentSubject.next(value),

          error: error => {
            currentSubject.error(error);
            sourceSubscription = null;
            subject = null;
          },

          complete: () => {
            currentSubject.complete();
            sourceSubscription = null;
            subject = null;
          }
        });
      }

      return () => {
        innerSubscription.unsubscribe();
        refCount--;

        if (refCount === 0) {
          sourceSubscription?.unsubscribe();
          sourceSubscription = null;
          subject = null;
        }
      };
    });
  };
}
```

Usage:

```javascript
import { interval } from "rxjs";
import { take } from "rxjs";

const shared$ = interval(1000).pipe(
  take(5),
  myShare()
);

const sub1 = shared$.subscribe(value => {
  console.log("A:", value);
});

const sub2 = shared$.subscribe(value => {
  console.log("B:", value);
});
```

Both subscribers share one timer execution.

**Important:** This is an educational implementation. A production implementation must handle synchronous source completion, re-entrant subscriptions, connection setup, and reference-count races. RxJS's built-in `share()` already handles these cases.

## **3. Implement&#x20;**`retry()`

**Requirement:** Retry the source when it fails, up to a specified number of times.

```javascript
import { Observable } from "rxjs";

function myRetry(maxRetries, delayMs = 1000) {
  return source =>
    new Observable(subscriber => {
      let attempts = 0;
      let innerSubscription = null;
      let retryTimer = null;
      let stopped = false;

      function subscribeAgain() {
        if (stopped || subscriber.closed) return;

        innerSubscription = source.subscribe({
          next(value) {
            subscriber.next(value);
          },

          error(error) {
            if (attempts >= maxRetries) {
              subscriber.error(error);
              return;
            }

            attempts++;

            retryTimer = setTimeout(() => {
              retryTimer = null;
              subscribeAgain();
            }, delayMs);
          },

          complete() {
            subscriber.complete();
          }
        });
      }

      subscribeAgain();

      return () => {
        stopped = true;

        innerSubscription?.unsubscribe();

        if (retryTimer !== null) {
          clearTimeout(retryTimer);
        }
      };
    });
}
```

Usage:

```javascript
fetchTransactions()
  .pipe(
    myRetry(3, 2000)
  )
  .subscribe({
    next: data => console.log(data),
    error: error => console.error(error)
  });
```

**Interview points:**

- Retry only after errors.
- Do not retry after successful completion.
- Track the number of retry attempts.
- Clear pending retry timers during unsubscription.
- Make retry delay configurable.

## **4. Implement&#x20;**`takeUntil()`

**Requirement:** Continue receiving values until another Observable emits a value.

This is particularly useful for React component cleanup and event subscriptions.

```javascript
import { Observable } from "rxjs";

function myTakeUntil(notifier) {
  return source =>
    new Observable(subscriber => {
      let sourceSubscription = null;

      // Subscribe to notifier first.
      const notifierSubscription = notifier.subscribe({
        next() {
          subscriber.complete();
        },

        error(error) {
          subscriber.error(error);
        }
      });

      if (!subscriber.closed) {
        sourceSubscription = source.subscribe({
          next(value) {
            subscriber.next(value);
          },

          error(error) {
            subscriber.error(error);
          },

          complete() {
            subscriber.complete();
          }
        });
      }

      return () => {
        notifierSubscription.unsubscribe();
        sourceSubscription?.unsubscribe();
      };
    });
}
```

Usage:

```javascript
import { interval, Subject } from "rxjs";

const destroy$ = new Subject();

const subscription = interval(1000)
  .pipe(
    myTakeUntil(destroy$)
  )
  .subscribe(value => {
    console.log(value);
  });

setTimeout(() => {
  destroy$.next();
  destroy$.complete();
}, 5000);
```

The interval stops when `destroy$` emits.

### **Using&#x20;**`takeUntil()`**&#x20;in React**

```javascript
import { useEffect, useState } from "react";
import { Subject } from "rxjs";
import { takeUntil } from "rxjs";

function Notifications() {
  const [notifications, setNotifications] = useState([]);

  useEffect(() => {
    const destroy$ = new Subject();

    notification$
      .pipe(takeUntil(destroy$))
      .subscribe(notification => {
        setNotifications(previous => [
          ...previous,
          notification
        ]);
      });

    return () => {
      destroy$.next();
      destroy$.complete();
    };
  }, []);

  return (
    <div>
      {notifications.map((item, index) => (
        <p key={item.id ?? index}>{item.message}</p>
      ))}
    </div>
  );
}
```

For a single subscription in React, direct `subscription.unsubscribe()` in the effect cleanup is also perfectly valid. `takeUntil()` becomes especially useful when several subscriptions share the same lifecycle notifier.

## **Final comparison: Four operators**

| Operator    | Main responsibility           | Important concept    |
| ----------- | ----------------------------- | -------------------- |
| `switchMap` | Replace previous inner stream | Cancellation         |
| `share`     | Share one source execution    | Multicasting         |
| `retry`     | Resubscribe after failure     | Error recovery       |
| `takeUntil` | Stop when notifier emits      | Lifecycle management |

## **Test yourself: Senior interview challenge**

**Five interview questions**

5/5 answered

**1. When does switchMap unsubscribe from the previous inner Observable?**

When the source completes

When a new source value arrives

Only when the component unmounts

**Correct**

A new source emission replaces the previous inner subscription.

**2. What does shareReplay(1) provide that share() does not?**

Automatic retries

Replay of the latest emitted value

Automatic API cancellation

**Answer: Replay of the latest emitted value**

shareReplay(1) caches and replays the latest value to later subscribers.

**3. Does retry() retry after complete()?**

Yes

No

**Answer: No**

Retry responds to errors, not successful completion.

**4. When does takeUntil() complete its output?**

When the source emits an error only

When the notifier emits its first value

When the notifier is created

**Correct**

The first notifier emission completes the output and unsubscribes from the source.

**5. Why is teardown important in a custom share() operator?**

To format values

To disconnect the source when no subscribers remain

To replay previous values

**Answer: To disconnect the source when no subscribers remain**

Reference counting and teardown prevent unnecessary producer activity.

# **2/5 correct**

Retry quiz

**My suggested interview preparation order:**

1. Master `switchMap()` and cancellation.
2. Understand `share()` and `shareReplay()`.
3. Implement `retry()` with exponential backoff.
4. Understand `takeUntil()` and React cleanup.
5. Practise combining all four in a real-time dashboard scenario.
