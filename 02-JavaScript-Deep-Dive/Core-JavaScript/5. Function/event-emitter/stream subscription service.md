***stream subscription service.md***

Okay, let's build upon the previous explanation with some code examples that address the "Improvements and Considerations" I mentioned earlier. I'll show you how to:

1. **Add Error Handling:** Catch errors within the subscriber functions.
2. **Implement Typed Events:** Distribute different types of data to different sets of subscribers.
3. **Incorporate Asynchronous Notifications:** Use promises and `async/await` to handle asynchronous actions within the `notify` method.

```javascript
class Stream {
  constructor() {
    this.subscribers = new Map(); // Using a Map to store subscribers by type
  }

  subscribe(eventType, subscriber) {
    if (!this.subscribers.has(eventType)) {
      this.subscribers.set(eventType, new Set());
    }
    this.subscribers.get(eventType).add(subscriber);
  }

  unsubscribe(eventType, subscriber) {
    if (this.subscribers.has(eventType)) {
        this.subscribers.get(eventType).delete(subscriber);
        if(this.subscribers.get(eventType).size === 0){
            this.subscribers.delete(eventType);
        }
    }
  }

  async notify(eventType, data) {
    if (!this.subscribers.has(eventType)) {
      return;
    }

    const subscribers = this.subscribers.get(eventType);
    // Create an array of promises to handle potentially asynchronous actions
    const promises = Array.from(subscribers).map(async (subscriber) => {
        try {
          await subscriber(data); // Use await for asynchronous subscriber functions
        } catch (error) {
          console.error(`Error in subscriber for event ${eventType}:`, error);
        }
    });

    await Promise.all(promises); // Wait for all subscriber functions to complete
  }
}

// Example usage:

// Subscriber functions for different event types
const onDataReceived = async (data) => {
  console.log("Received generic data:", data);
};

const onImportantDataReceived = async (data) => {
    console.log("Received IMPORTANT data:", data);
    // Simulate asynchronous action
    await new Promise((resolve) => setTimeout(resolve, 100));
    if(data === "error"){
        throw new Error("Simulated error in subscriber");
    }
    console.log("Processing IMPORTANT data");
}

const onAnotherDataReceived = async (data) =>{
    console.log("Received another data: ", data);
}
// Create a stream
const stream = new Stream();

// Subscribe to different events
stream.subscribe("data", onDataReceived);
stream.subscribe("importantData", onImportantDataReceived);
stream.subscribe("anotherData", onAnotherDataReceived);

// Notify with different event types

async function main(){
    await stream.notify("data", "Generic data 1");
    await stream.notify("importantData", "Important data 1");
    await stream.notify("anotherData", "Another data 1");
    await stream.notify("importantData", "error"); // Simulate error

    // Unsubscribe and notify again
    stream.unsubscribe("data", onDataReceived);
    await stream.notify("data", "Generic data 2");
    stream.unsubscribe("importantData", onImportantDataReceived);
    stream.unsubscribe("anotherData", onAnotherDataReceived);
    await stream.notify("anotherData", "Another data 2");
}

main();


```

**Key Improvements in this Version**

1. **Typed Events (`Map`):**
    * The `subscribers` is now a `Map`, where keys are `eventType` strings (like "data", "importantData"). Each key maps to a `Set` of subscribers for that type.
    * `subscribe(eventType, subscriber)`: Adds a subscriber to the appropriate set based on the event type.
    * `unsubscribe(eventType, subscriber)`: Removes a subscriber from the appropriate set, based on the event type. If set becomes empty, the eventType key is deleted.
    * `notify(eventType, data)`: Only notifies subscribers who are registered for the specified event type.

2. **Error Handling (`try/catch`):**
    * The `notify()` method now has a `try/catch` block inside the subscriber loop. If a subscriber throws an error, the error is logged to the console, but other subscribers still receive the notification.

3. **Asynchronous Notifications (`async/await`, `Promise.all`):**
    * Subscriber functions are expected to be `async` functions, making it possible to use asynchronous operations inside subscribers.
    * The `notify` method uses `async/await` to handle subscribers.
    * `Promise.all()` is used to ensure that all subscriber functions are finished before the `notify()` method completes.  This allows you to perform actions in a subscriber, like API calls, and make sure all of them have been resolved before the notify method continues.

**How to Run**

1. Copy and paste the code into a `.js` file (e.g., `stream.js`).
2. Run it from your terminal using Node.js: `node stream.js`

**Explanation of Execution Flow**

1. Subscribers for `"data"`, `"importantData"`, and `"anotherData"` event types are set.
2. `stream.notify()` calls for different event types. Notice how asynchronous function, like `onImportantDataReceived` can be awaited for to complete.
3. Error is simulated in `onImportantDataReceived`, but `notify()` handles it, preventing it from breaking the execution flow.
4. `onDataReceived` is unsubscribed and won't be triggered in the next `notify`.
5. `onImportantDataReceived` and `onAnotherDataReceived` are also unsubscribed and won't be triggered in the last `notify`.

**Further Considerations**

* **Specific Error Handling:** You might want to implement more specific error handling based on your application's requirements (e.g., retry mechanisms).
* **Subscriber Context:** In some cases, you might want to provide context or additional information to the subscriber functions.
* **Subject Management:** A larger application would require a mechanism to manage different `Stream` instances if you have multiple different streams of data.
* **Cleanup:** In situations where the objects that subscribe are temporary, you may want to implement a cleanup or `dispose` method in your `Stream` or in a `Subscription` object.

This enhanced example should give you a more robust and flexible approach to the Observer pattern. Remember to adapt and extend this example to fit the specific needs of your application.

*********************

# **stream subscription service.md – Stream Subscription Service**

This implementation extends the Observer / Publish-Subscribe pattern with three important capabilities:

1. **Typed events:** Different event types have different subscribers.
2. **Error isolation:** One subscriber's failure does not prevent other subscribers from running.
3. **Asynchronous notifications:** The publisher waits for subscriber operations to complete.

This is a useful senior JavaScript interview exercise because it tests `Map`, `Set`, callbacks, Promises, `async/await`, error handling, and subscription lifecycle management.

One important distinction: this is an **in-memory asynchronous event dispatcher**, not a production streaming platform such as Kafka, Redis Streams, or a Node.js readable stream.

## **1. Understand the architecture**

**Stream Publisher**

notify(eventType, data)

**Subscriber Registry – Map**

Event type → Set of subscribers

**data**

Subscriber A

**importantData**

Subscriber B

**anotherData**

Subscriber C

For example:

* `data` can notify ordinary data consumers.
* `importantData` can notify high-priority processing services.
* `anotherData` can notify a separate analytics service.

Only subscribers registered for the emitted event type receive that notification.

## **2. Understand the data structure**

```javascript
this.subscribers = new Map();
```

The Map stores event names and their subscriber Sets.

Example:

```javascript
Map {
  "data" => Set([
    onDataReceived
  ]),

  "importantData" => Set([
    onImportantDataReceived
  ]),

  "anotherData" => Set([
    onAnotherDataReceived
  ])
}
```

Why use `Map`?

* Event names become keys.
* `get()` retrieves subscribers.
* `set()` registers a new event type.
* `delete()` removes an event type.
* No inherited object properties interfere with event names.

Why use `Set`?

A Set stores unique callback references.

```javascript
const subscribers = new Set();

subscribers.add(onDataReceived);
subscribers.add(onDataReceived);

console.log(subscribers.size); // 1
```

Unlike an array, registering the same function twice for the same event does not create duplicate registrations.

## **3. Understand each method**

### **A. subscribe() – Register a subscriber**

Original implementation:

```javascript
subscribe(eventType, subscriber) {
  if (!this.subscribers.has(eventType)) {
    this.subscribers.set(eventType, new Set());
  }

  this.subscribers.get(eventType).add(subscriber);
}
```

Execution:

```javascript
stream.subscribe("data", onDataReceived);
stream.subscribe("data", onAnotherDataReceived);
```

Internal structure:

```javascript
Map {
  "data" => Set([
    onDataReceived,
    onAnotherDataReceived
  ])
}
```

Important concepts:

* `Map.has()` checks whether an event type exists.
* `Map.set()` creates the subscriber group.
* `Map.get()` retrieves the Set.
* `Set.add()` registers the callback.

### **B. unsubscribe() – Remove a subscriber**

```javascript
unsubscribe(eventType, subscriber) {
  if (this.subscribers.has(eventType)) {
    this.subscribers.get(eventType).delete(subscriber);

    if (this.subscribers.get(eventType).size === 0) {
      this.subscribers.delete(eventType);
    }
  }
}
```

Example:

```javascript
stream.subscribe("data", onDataReceived);
stream.subscribe("data", onAnotherDataReceived);

stream.unsubscribe("data", onDataReceived);
```

Before:

```javascript
"data" => Set([
  onDataReceived,
  onAnotherDataReceived
])
```

After:

```javascript
"data" => Set([
  onAnotherDataReceived
])
```

If the Set becomes empty, the event type is removed from the Map.

**Important:** Since this uses a Set, duplicate registrations of the same callback are not supported. Calling `unsubscribe()` removes that callback registration completely.

### **C. notify() – Notify subscribers asynchronously**

This is the most important method in this exercise.

```javascript
async notify(eventType, data) {
  if (!this.subscribers.has(eventType)) {
    return;
  }

  const subscribers = this.subscribers.get(eventType);

  const promises = Array.from(subscribers).map(
    async (subscriber) => {
      try {
        await subscriber(data);
      } catch (error) {
        console.error(
          `Error in subscriber for event ${eventType}:`,
          error
        );
      }
    }
  );

  await Promise.all(promises);
}
```

Let's understand the important JavaScript concepts.

**1. Array.from()**

```javascript
const subscribers = this.subscribers.get(eventType);

const subscriberArray = Array.from(subscribers);
```

Converts the Set into an array.

Why?

We want to iterate over a snapshot of subscribers. Subscribers added or removed during notification won't change the current array.

**2. map()**

```javascript
const promises = subscriberArray.map(async (subscriber) => {
  await subscriber(data);
});
```

Calls every subscriber and produces an array of Promises.

**3. async/await**

```javascript
await subscriber(data);
```

Waits for the subscriber's returned Promise to settle.

It also works with synchronous functions. If a subscriber returns a normal value, `await` simply handles that value.

**4. Promise.all()**

```javascript
await Promise.all(promises);
```

Waits for all the subscriber operations to finish.

An important detail: all subscribers start without waiting for the previous subscriber to finish.

**Concurrent execution**

Illustrative timeline – three subscribers

Subscriber A – 100 ms

Subscriber B – 300 ms

Subscriber C – 200 ms

Total approximately 300 ms, not 600 ms.

Assumes all operations start immediately and their durations are independent.

This is concurrent asynchronous execution, not sequential execution.

## **4. Important correction: Is the error handling correct?**

Yes. Your implementation correctly handles both synchronous exceptions and rejected Promises from subscribers.

Consider:

```javascript
const subscriber1 = async () => {
  console.log("Subscriber 1");
};

const subscriber2 = async () => {
  throw new Error("Subscriber 2 failed");
};

const subscriber3 = async () => {
  console.log("Subscriber 3");
};
```

Register them:

```javascript
stream.subscribe("data", subscriber1);
stream.subscribe("data", subscriber2);
stream.subscribe("data", subscriber3);

await stream.notify("data", "Hello");
```

Output:

```plaintext
Subscriber 1
Subscriber 3
Error in subscriber for event data: Error: Subscriber 2 failed
```

Why does subscriber 3 still execute?

Because each subscriber has its own `try/catch`.

Without that individual error handling, one rejected Promise could cause `Promise.all()` to reject.

### **Promise.all() vs Promise.allSettled()**

| Feature                           | Promise.all()                        | Promise.allSettled() |
| --------------------------------- | ------------------------------------ | -------------------- |
| Waits for all Promises            | Yes                                  | Yes                  |
| Rejects if one Promise rejects    | Yes                                  | No                   |
| Returns successful values         | Yes                                  | Yes                  |
| Returns rejected outcomes         | No, rejects instead                  | Yes                  |
| Useful for independent operations | Yes, with appropriate error handling | Yes                  |

In your implementation, errors are caught inside each mapped callback. Therefore, `Promise.all()` itself does not reject because of those subscriber errors.

You could also use `Promise.allSettled()` if you want to preserve the success or failure result of every subscriber.

## **5. Improved implementation – Senior interview version**

The original implementation is good, but I would improve it in five ways:

1. Validate event types and subscribers.
2. Return an unsubscribe function from `subscribe()`.
3. Snapshot the subscriber list before notification.
4. Make the error policy explicit.
5. Return a notification result so the caller knows what happened.

```javascript
class Stream {
  constructor() {
    this.subscribers = new Map();
  }

  subscribe(eventType, subscriber) {
    if (
      typeof eventType !== "string" ||
      eventType.trim() === ""
    ) {
      throw new TypeError("Invalid event type");
    }

    if (typeof subscriber !== "function") {
      throw new TypeError("Subscriber must be a function");
    }

    if (!this.subscribers.has(eventType)) {
      this.subscribers.set(eventType, new Set());
    }

    const subscribers = this.subscribers.get(eventType);

    subscribers.add(subscriber);

    // Return an unsubscribe function.
    return () => {
      this.unsubscribe(eventType, subscriber);
    };
  }

  unsubscribe(eventType, subscriber) {
    const subscribers = this.subscribers.get(eventType);

    if (!subscribers) return;

    subscribers.delete(subscriber);

    if (subscribers.size === 0) {
      this.subscribers.delete(eventType);
    }
  }

  async notify(eventType, data) {
    const subscribers = this.subscribers.get(eventType);

    if (!subscribers || subscribers.size === 0) {
      return {
        notified: false,
        results: []
      };
    }

    // Take a snapshot before invoking subscribers.
    const snapshot = [...subscribers];

    const results = await Promise.all(
      snapshot.map(async (subscriber) => {
        try {
          const value = await subscriber(data);

          return {
            status: "fulfilled",
            value
          };
        } catch (error) {
          console.error(
            `Subscriber failed for ${eventType}:`,
            error
          );

          return {
            status: "rejected",
            reason: error
          };
        }
      })
    );

    return {
      notified: true,
      results
    };
  }
}
```

### **Usage**

```javascript
const stream = new Stream();

const unsubscribe = stream.subscribe(
  "USER_CREATED",
  async (user) => {
    console.log("Sending email:", user.name);

    await new Promise(resolve =>
      setTimeout(resolve, 100)
    );

    return "Email sent";
  }
);

stream.subscribe("USER_CREATED", async (user) => {
  console.log("Updating analytics:", user.name);

  return "Analytics updated";
});

async function main() {
  const result = await stream.notify("USER_CREATED", {
    id: 101,
    name: "Sudhir"
  });

  console.log(result);

  unsubscribe();

  await stream.notify("USER_CREATED", {
    id: 102,
    name: "John"
  });
}

main();
```

The unsubscribe function makes subscription cleanup convenient.

**Note:** With a Set of callbacks, if the exact same callback is registered multiple times, one unsubscribe function removes that callback from the Set. If independent duplicate subscriptions are required, store subscription objects instead of callback functions.

## **6. Important execution behavior and edge cases**

### **Case 1: Subscriber subscribes another subscriber during notification**

```javascript
const stream = new Stream();

const subscriber2 = () => {
  console.log("Subscriber 2");
};

stream.subscribe("test", () => {
  console.log("Subscriber 1");

  stream.subscribe("test", subscriber2);
});

await stream.notify("test", "Hello");
```

First notification:

```plaintext
Subscriber 1
```

Second notification:

```plaintext
Subscriber 1
Subscriber 2
```

Why?

The current notification uses a snapshot. The newly registered subscriber is included only in the next notification.

### **Case 2: Subscriber unsubscribes another subscriber**

With the improved snapshot implementation:

```javascript
const stream = new Stream();

const subscriber2 = () => {
  console.log("Subscriber 2");
};

stream.subscribe("test", () => {
  console.log("Subscriber 1");
  stream.unsubscribe("test", subscriber2);
});

stream.subscribe("test", subscriber2);

await stream.notify("test", "Hello");
```

Output:

```plaintext
Subscriber 1
Subscriber 2
```

The second subscriber is still in the snapshot.

This is a deliberate policy: unsubscription during an active notification affects future notifications, not the current one.

### **Case 3: Synchronous subscriber**

```javascript
stream.subscribe("data", (data) => {
  console.log("Synchronous:", data);
});
```

This works even though the subscriber is not declared `async`.

`await` accepts both Promises and ordinary values.

### **Case 4: No subscribers**

```javascript
const result = await stream.notify("UNKNOWN", "Hello");

console.log(result);
```

Output:

```javascript
{
  notified: false,
  results: []
}
```

### **Case 5: Slow subscriber**

If one subscriber takes a long time, `notify()` waits for it to finish.

This means the publisher is coupled to subscriber completion time. In a high-throughput system, you may need a queue or background processing rather than awaiting every notification.

## **7. Sequential vs concurrent subscriber execution**

This is a particularly important interview topic.

### **Concurrent execution – Promise.all()**

```javascript
async notify(eventType, data) {
  const subscribers = [
    ...(this.subscribers.get(eventType) || [])
  ];

  await Promise.all(
    subscribers.map(subscriber => subscriber(data))
  );
}
```

Execution:

```plaintext
Subscriber A ──────────────┐
Subscriber B ──────────────┤
Subscriber C ──────────────┤
                           ↓
                     All completed
```

Advantages:

* Faster for independent operations.
* Multiple API calls can run together.
* Total time is approximately the duration of the slowest subscriber.

Disadvantages:

* Subscribers may compete for resources.
* Completion order is not guaranteed.
* Concurrent database writes can create race conditions.

### **Sequential execution – for...of with await**

```javascript
async notify(eventType, data) {
  const subscribers = [
    ...(this.subscribers.get(eventType) || [])
  ];

  for (const subscriber of subscribers) {
    try {
      await subscriber(data);
    } catch (error) {
      console.error("Subscriber error:", error);
    }
  }
}
```

Execution:

```plaintext
Subscriber A
     ↓
Subscriber A completed
     ↓
Subscriber B
     ↓
Subscriber B completed
     ↓
Subscriber C
```

Advantages:

* Predictable execution order.
* Useful when one subscriber depends on another.
* Easier to control resource usage.

Disadvantages:

* Slower because operations wait for each other.
* One slow subscriber delays all subsequent subscribers.

| Requirement                     | Recommended approach                           |
| ------------------------------- | ---------------------------------------------- |
| Independent API calls           | Concurrent                                     |
| Ordered processing              | Sequential                                     |
| Independent error reporting     | Promise.allSettled or per-subscriber try/catch |
| Limited concurrency             | Worker pool / concurrency limiter              |
| High-throughput background work | Queue or message broker                        |

## **8. Typed events – JavaScript vs TypeScript**

Your implementation calls event types "typed events", but technically they are just string-based event names at runtime.

For example:

```javascript
stream.subscribe("data", onDataReceived);
stream.notify("importantData", "Hello");
```

JavaScript doesn't verify that the subscriber expects the correct data shape.

TypeScript can provide compile-time safety.

```typescript
type StreamEvents = {
  data: {
    id: number;
    message: string;
  };

  importantData: {
    priority: number;
    message: string;
  };

  anotherData: string;
};

class TypedStream<Events extends Record<string, unknown>> {
  private subscribers = new Map<
    keyof Events,
    Set<(data: any) => void | Promise<void>>
  >();

  subscribe<K extends keyof Events>(
    eventType: K,
    subscriber: (data: Events[K]) => void | Promise<void>
  ) {
    if (!this.subscribers.has(eventType)) {
      this.subscribers.set(eventType, new Set());
    }

    this.subscribers.get(eventType)!.add(subscriber);

    return () => {
      this.subscribers.get(eventType)?.delete(subscriber);
    };
  }

  async notify<K extends keyof Events>(
    eventType: K,
    data: Events[K]
  ) {
    const subscribers = [
      ...(this.subscribers.get(eventType) ?? [])
    ];

    await Promise.all(
      subscribers.map(async subscriber => {
        await subscriber(data);
      })
    );
  }
}
```

Usage:

```typescript
const stream = new TypedStream<StreamEvents>();

stream.subscribe("data", data => {
  console.log(data.id);
  console.log(data.message);
});

stream.subscribe("importantData", data => {
  console.log(data.priority);
});

// TypeScript error: priority is not part of the data event.
stream.notify("data", {
  priority: 10
});
```

This is useful when building large TypeScript applications where event payload contracts must remain consistent.

## **9. Real-world use cases**

| Use case      | Event                   | Subscriber responsibility        |
| ------------- | ----------------------- | -------------------------------- |
| E-commerce    | `ORDER_CREATED`         | Inventory, email, analytics      |
| Banking       | `TRANSACTION_COMPLETED` | Ledger, notification, audit      |
| Insurance     | `CLAIM_SUBMITTED`       | Validation, document processing  |
| E-learning    | `COURSE_COMPLETED`      | Certificate, progress tracking   |
| Notifications | `NOTIFICATION_CREATED`  | Email, push, in-app notification |

Example: an order processing workflow.

```javascript
stream.subscribe("ORDER_CREATED", updateInventory);

stream.subscribe("ORDER_CREATED", sendConfirmationEmail);

stream.subscribe("ORDER_CREATED", trackAnalytics);

await stream.notify("ORDER_CREATED", {
  orderId: 101,
  customerId: 501,
  amount: 5000
});
```

All three subscribers can process the event independently.

For production systems, consider what happens if the application crashes after the order is saved but before notifications are processed. An in-memory Stream cannot recover that event. A durable queue, transactional outbox, or message broker may be needed.

## **10. Stream vs EventEmitter vs Pub/Sub**

| Feature                     | Stream class here  | Node.js EventEmitter               | Distributed Pub/Sub      |
| --------------------------- | ------------------ | ---------------------------------- | ------------------------ |
| Subscription                | Yes                | Yes                                | Yes                      |
| Event types                 | Yes                | Yes                                | Yes                      |
| Async notification          | Explicitly awaited | Not awaited by `emit()`            | Depends on broker/client |
| Error isolation             | Custom             | Listener errors normally propagate | Depends on consumer      |
| In-memory                   | Yes                | Yes                                | Not necessarily          |
| Persistence                 | No                 | No                                 | Depends on technology    |
| Cross-process communication | No                 | No                                 | Yes, when broker-backed  |
| Retry support               | No                 | No                                 | Depends on technology    |

A useful distinction:

* EventEmitter is generally a synchronous in-process event mechanism.
* This Stream adds asynchronous waiting and error isolation.
* Distributed Pub/Sub uses a broker to communicate between independent processes or services.

## **11. Senior JavaScript interview questions**

**Q1. Why use Map and Set together?**

Map groups subscribers by event type, while Set stores unique subscriber callbacks for each event.

**Q2. Why use Promise.all()?**

To execute independent asynchronous subscribers concurrently and wait for all of them to finish.

**Q3. Does Promise.all execute promises in parallel?**

It coordinates their completion. The callbacks begin when the mapped functions are invoked. Whether the underlying operations execute truly in parallel depends on the runtime and operation.

**Q4. Does Promise.all stop other subscribers when one fails?**

No. It rejects when a rejection occurs, but already-started operations continue. In this implementation, each subscriber's error is caught, so the aggregate Promise resolves.

**Q5. How do you handle one subscriber failure without affecting others?**

Catch errors independently inside each subscriber execution, or use `Promise.allSettled()`.

**Q6. What is the difference between synchronous and asynchronous subscribers?**

A synchronous subscriber returns a normal value. An asynchronous subscriber returns a Promise. `await` handles both.

**Q7. How would you implement retry logic?**

Wrap subscriber execution in a retry function with a maximum attempt count, backoff delay, and a policy for errors that should not be retried.

**Q8. How would you prevent duplicate subscriptions?**

Use a Set of callback references or a unique subscription identifier.

**Q9. How would you support cancellation?**

Return an unsubscribe function, use subscription records with active flags, or integrate `AbortSignal` for cancellable asynchronous work.

**Q10. How would you handle thousands of subscribers?**

Introduce bounded concurrency, batching, backpressure, and potentially a queue or broker instead of launching all operations at once.

## **12. Complexity analysis**

Let `n` be the number of subscribers for an event.

| Operation           | Complexity   | Reason                       |
| ------------------- | ------------ | ---------------------------- |
| `subscribe()`       | O(1) average | Map lookup and Set insertion |
| `unsubscribe()`     | O(1) average | Set deletion                 |
| `notify()`          | O(n)         | Calls every subscriber       |
| Snapshot creation   | O(n)         | Copies subscribers           |
| Empty event cleanup | O(1) average | Map deletion                 |

Additional memory for a notification is O(n), excluding memory used by subscriber operations.

## **13. Quick revision checklist**

**Stream service preparation**

0/12

Understand Observer / Pub-Sub pattern

Understand Map and Set

Implement subscribe and unsubscribe

Understand async subscriber callbacks

Understand Promise.all and Promise.allSettled

Understand concurrent vs sequential execution

Handle synchronous errors and Promise rejections

Understand snapshot iteration

Implement unsubscribe functions

Understand event payload typing with TypeScript

Understand backpressure and concurrency limits

Know when to use a durable message broker

## **Final senior-level interview answer**

> I implemented a Stream Subscription Service using the Observer pattern. It maintains a Map of event types, with each event type associated with a Set of subscribers.
>
> The `subscribe()` method registers callbacks, `unsubscribe()` removes them, and `notify()` dispatches data to the subscribers of a particular event type.
>
> I use asynchronous notification with `Promise.all()` so independent subscribers can process events concurrently. Each subscriber has its own error-handling boundary so one failure doesn't prevent other subscribers from completing.
>
> I also consider subscription cleanup, duplicate registrations, event payload typing, execution order, and concurrency limits.
>
> For a production distributed system, I would consider a durable message broker, retries, dead-letter handling, idempotency, and backpressure.

**Most important takeaway:** The main difference between this implementation and a basic EventEmitter is that `notify()` supports asynchronous subscriber work and waits for completion. That makes error handling, execution order, and concurrency policy especially important.
