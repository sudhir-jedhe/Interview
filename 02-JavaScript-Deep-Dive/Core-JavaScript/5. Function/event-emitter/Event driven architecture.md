***Event driven architecture.md***

**Event-Driven Architecture (EDA)** in JavaScript is a design pattern where the flow of execution is determined by **events**—actions, state changes, messages, or user interactions—which are emitted by **producers** and reacted to by **consumers (listeners/handlers)** without the components being tightly coupled.

---

### Core Concepts

* **Event:** A signal indicating that something happened (e.g., `'user_registered'`, `'click'`, `'data_received'`).
* **Emitter / Producer:** The component that detects an action and triggers an event with an optional data payload.
* **Listener / Consumer / Subscriber:** The component that registers a callback function to handle an event when triggered.
* **Event Channel / Broker:** The intermediary registry that routes events from emitters to interested listeners.

---

### The Three Levels of EDA in JavaScript

#### 1. In the Browser (DOM Events)

The browser uses an event-driven model for UI and lifecycle events using `EventTarget` (`addEventListener` / `dispatchEvent`).

```javascript
const button = document.querySelector("#checkout-btn");

// Consumer/Subscriber
button.addEventListener("click", (event) => {
  console.log("Processing payment for click at coordinate:", event.clientX);
});

// Custom Event Producer
const orderEvent = new CustomEvent("orderPlaced", { detail: { orderId: 4521 } });
window.dispatchEvent(orderEvent);

```

---

#### 2. In Node.js (`EventEmitter`)

Node.js core is built around the `EventEmitter` module. Streams, HTTP servers, sockets, and file system watchers all inherit from `EventEmitter`.

```javascript
import EventEmitter from "node:events";

class OrderService extends EventEmitter {
  placeOrder(orderData) {
    console.log("Order saved to database:", orderData.id);
    
    // Emit event asynchronously or synchronously
    this.emit("order:created", orderData);
  }
}

const orderService = new OrderService();

// Subscribed Service 1: Email
orderService.on("order:created", (order) => {
  console.log(`[Email Service] Sending receipt to ${order.customerEmail}`);
});

// Subscribed Service 2: Inventory
orderService.on("order:created", (order) => {
  console.log(`[Inventory Service] Reserving stock for item: ${order.itemId}`);
});

// Trigger the workflow
orderService.placeOrder({ id: "ORD-99", itemId: "SKU-102", customerEmail: "dev@example.com" });

```

---

#### 3. Distributed / Microservices (Message Brokers)

In backend architectures, distributed services produce and consume events over message brokers (e.g., Redis Pub/Sub, RabbitMQ, Apache Kafka, AWS EventBridge).

```
[ Frontend API ] ──(HTTP POST)──> [ Order Service ]
                                         │
                                   (Publishes Event)
                                         ▼
                             [ Kafka / RabbitMQ Topic ]
                                 │                │
                      ┌──────────┴────────┐       └───────────┐
                      ▼                                       ▼
            [ Notification Service ]                 [ Analytics Service ]

```

---

### Implementing a Custom Event Bus (Pub/Sub)

Building a lightweight Pub/Sub system is a frequent coding interview question:

```javascript
class EventBus {
  constructor() {
    this.events = new Map();
  }

  // Subscribe to an event
  subscribe(event, callback) {
    if (!this.events.has(event)) {
      this.events.set(event, new Set());
    }
    this.events.get(event).add(callback);

    // Return an unsubscribe cleanup function
    return () => {
      this.events.get(event).delete(callback);
      if (this.events.get(event).size === 0) {
        this.events.delete(event);
      }
    };
  }

  // Publish / Emit an event
  publish(event, data) {
    if (!this.events.has(event)) return;
    this.events.get(event).forEach((callback) => {
      try {
        callback(data);
      } catch (err) {
        console.error(`Error in listener for ${event}:`, err);
      }
    });
  }

  // One-time subscription
  once(event, callback) {
    const unsubscribe = this.subscribe(event, (data) => {
      unsubscribe();
      callback(data);
    });
  }
}

// Usage
const bus = new EventBus();
const unsubscribeEmail = bus.subscribe("user:signup", (user) => {
  console.log(`Welcome email sent to ${user.name}`);
});

bus.publish("user:signup", { name: "Kiara" });
unsubscribeEmail(); // Detaches the listener

```

---

### Pros & Cons

| Advantages                                                                                                              | Challenges & Trade-offs                                                                                                           |
| ----------------------------------------------------------------------------------------------------------------------- | --------------------------------------------------------------------------------------------------------------------------------- |
| **Loose Coupling:** Producers have zero awareness of who is listening or how many listeners exist.                      | **Harder Traceability:** Following the control flow across multiple emitted events can be tricky during debugging.                |
| **Extensibility:** Add new features (e.g., analytics, push notifications) without modifying the original producer code. | **Memory Leaks:** Forgetting to remove listeners (`removeListener` / `unsubscribe`) prevents garbage collection.                  |
| **Asynchronous Non-Blocking:** Supports resilient architectures where long-running processes run independently.         | **Event Ordering & Failures:** Ensuring delivery guarantees (at-least-once, exactly-once) in distributed brokers adds complexity. |

**********

# **Event-Driven Architecture (EDA) in JavaScript – Senior Developer Interview Notes**

Your notes cover the three major levels of event-driven architecture:

1. Browser events using DOM `EventTarget`.
2. Application-level events using Node.js `EventEmitter`.
3. Distributed events using message brokers such as Kafka, RabbitMQ, and Redis.

The concepts are correct. However, there are a few important technical distinctions and improvements to make this interview-ready.

## **1. What is Event-Driven Architecture?**

Event-Driven Architecture is a software architecture in which components communicate by producing and consuming events.

Instead of one component directly calling another component's methods, it announces that something has happened.

**Real-world example: E-commerce order processing**

When a customer places an order:

* Order Service creates an order.
* Inventory Service reserves stock.
* Notification Service sends an email.
* Analytics Service records the transaction.
* Shipping Service prepares delivery.

The Order Service does not need to know the internal implementation of all these services.

**Order Service**

Producer: order.created

**Event Bus / Message Broker**

Routes the event

**Inventory Service**

Reserve stock

**Notification Service**

Send confirmation

**Shipping Service**

Prepare delivery

**Analytics Service**

Track order

## **2. Core concepts**

| Concept        | Meaning                             | Example               |
| -------------- | ----------------------------------- | --------------------- |
| Event          | Something that happened             | `order.created`       |
| Producer       | Generates an event                  | Order Service         |
| Consumer       | Handles an event                    | Inventory Service     |
| Event Handler  | Function executed for an event      | `reserveStock()`      |
| Event Bus      | Routes events to listeners          | Custom EventBus       |
| Message Broker | Distributes messages across systems | Kafka, Redis          |
| Payload        | Data attached to an event           | Order ID, customer ID |

### **Important distinction: Event vs Command**

These two terms are often confused in senior interviews.

| Event                             | Command                          |
| --------------------------------- | -------------------------------- |
| Describes something that happened | Requests something to happen     |
| Usually past tense                | Usually imperative               |
| Can have multiple consumers       | Usually has one intended handler |
| `order.created`                   | `create.order`                   |

Example:

```javascript
// Command
{
  type: "CREATE_ORDER",
  orderId: "ORD-101"
}

// Event
{
  type: "ORDER_CREATED",
  orderId: "ORD-101"
}
```

An event announces a fact. A command requests an action.

## **3. Three levels of Event-Driven Architecture**

### **Level 1: Browser – DOM Events**

Browsers use the `EventTarget` API to implement event-driven interactions.

Example: Checkout button.

```javascript
const button = document.querySelector("#checkout-btn");

button.addEventListener("click", (event) => {
  console.log("Checkout button clicked");

  console.log("Mouse position:", event.clientX);
});
```

Here:

* `button` is the event target.
* `addEventListener()` registers the consumer.
* `click` is the event.
* The callback is the event handler.
* The browser dispatches the event.

**Custom DOM events**

```javascript
const orderEvent = new CustomEvent("orderPlaced", {
  detail: {
    orderId: 4521
  }
});

window.addEventListener("orderPlaced", (event) => {
  console.log("Order ID:", event.detail.orderId);
});

window.dispatchEvent(orderEvent);
```

Output:

```plaintext
Order ID: 4521
```

**Real-world React use case:**

* User clicks Add to Cart.
* Product component dispatches or triggers an action.
* Cart state updates.
* Cart icon and order summary react to the state change.

In React applications, state management and props are usually preferred for component communication. DOM custom events are more useful for communication across independent DOM integrations or third-party widgets.

### **Level 2: Node.js – EventEmitter**

Node.js provides the built-in `EventEmitter` class.

```javascript
import { EventEmitter } from "node:events";

class OrderService extends EventEmitter {
  placeOrder(orderData) {
    console.log("Order saved:", orderData.id);

    this.emit("order:created", orderData);
  }
}

const orderService = new OrderService();

// Consumer 1
orderService.on("order:created", (order) => {
  console.log("Sending email:", order.customerEmail);
});

// Consumer 2
orderService.on("order:created", (order) => {
  console.log("Reserving stock:", order.itemId);
});

// Producer
orderService.placeOrder({
  id: "ORD-99",
  itemId: "SKU-102",
  customerEmail: "dev@example.com"
});
```

Output:

```plaintext
Order saved: ORD-99
Sending email: dev@example.com
Reserving stock: SKU-102
```

**Important interview concept: Is EventEmitter synchronous or asynchronous?**

Node.js EventEmitter invokes listeners synchronously by default.

```javascript
import { EventEmitter } from "node:events";

const emitter = new EventEmitter();

emitter.on("test", () => {
  console.log("Listener executed");
});

console.log("Before emit");

emitter.emit("test");

console.log("After emit");
```

Output:

```plaintext
Before emit
Listener executed
After emit
```

Even if the listener is an `async` function, `emit()` does not wait for its Promise to resolve.

```javascript
emitter.on("order", async () => {
  await saveOrder();
  console.log("Order saved");
});

emitter.emit("order");

console.log("Execution continues");
```

The asynchronous listener begins executing, but `emit()` returns without waiting for `saveOrder()`.

This is an important distinction: event-driven does not automatically mean asynchronous or non-blocking.

### **Level 3: Distributed systems – Message Brokers**

When services run in different processes or machines, an in-memory EventEmitter cannot directly communicate between them.

A message broker provides that communication layer.

Common technologies:

* Apache Kafka
* RabbitMQ
* Redis
* Amazon EventBridge

Example:

```plaintext
Frontend
   |
   | HTTP POST /orders
   |
   v
Order Service
   |
   | Publish order.created
   |
   v
Message Broker
   |
   +------> Notification Service
   |
   +------> Inventory Service
   |
   +------> Analytics Service
```

Unlike a local EventEmitter, a distributed broker can support message persistence, retries, independent consumers, and delivery guarantees, depending on its configuration.

## **4. Implementing a Custom EventBus**

Your implementation is a good starting point. However, it has two important problems.

**Problem 1:&#x20;**`once()`**&#x20;does not return the unsubscribe function.**

Your implementation:

```javascript
once(event, callback) {
  const unsubscribe = this.subscribe(event, (data) => {
    unsubscribe();
    callback(data);
  });
}
```

The cleanup function is created, but never returned to the caller.

**Problem 2: Recursive emission can invoke a one-time listener incorrectly if cleanup is delayed or not handled carefully.**

Let's implement a more robust version.

### **Improved implementation**

```javascript
class EventBus {
  constructor() {
    this.events = new Map();
  }

  subscribe(eventName, callback) {
    if (typeof callback !== "function") {
      throw new TypeError("Callback must be a function");
    }

    if (!this.events.has(eventName)) {
      this.events.set(eventName, new Set());
    }

    const subscription = {
      callback,
      active: true
    };

    const listeners = this.events.get(eventName);

    listeners.add(subscription);

    return () => {
      if (!subscription.active) return;

      subscription.active = false;
      listeners.delete(subscription);

      if (listeners.size === 0) {
        this.events.delete(eventName);
      }
    };
  }

  once(eventName, callback) {
    let unsubscribe;

    unsubscribe = this.subscribe(eventName, (...args) => {
      unsubscribe();
      callback(...args);
    });

    return unsubscribe;
  }

  publish(eventName, ...args) {
    const listeners = this.events.get(eventName);

    if (!listeners) return;

    const snapshot = [...listeners];

    for (const subscription of snapshot) {
      if (!subscription.active) continue;

      try {
        subscription.callback(...args);
      } catch (error) {
        console.error(
          `Error in event "${eventName}":`,
          error
        );
      }
    }
  }
}
```

### **Example usage**

```javascript
const bus = new EventBus();

const unsubscribeEmail = bus.subscribe(
  "user:signup",
  (user) => {
    console.log(`Welcome email sent to ${user.name}`);
  }
);

bus.publish("user:signup", { name: "Kiara" });

// Remove listener
unsubscribeEmail();

bus.publish("user:signup", { name: "John" });
```

Output:

```plaintext
Welcome email sent to Kiara
```

### **Test one-time subscription**

```javascript
const bus = new EventBus();

bus.once("payment:success", (payment) => {
  console.log("Payment completed:", payment.id);
});

bus.publish("payment:success", { id: 101 });
bus.publish("payment:success", { id: 102 });
```

Output:

```plaintext
Payment completed: 101
```

The first event removes the subscription before the callback completes because the wrapper calls `unsubscribe()` immediately.

## **5. Advantages and disadvantages of EDA**

| Advantages                           | Challenges                   |
| ------------------------------------ | ---------------------------- |
| Loose coupling                       | Harder debugging and tracing |
| Easy to add consumers                | Event versioning             |
| Independent service deployment       | Duplicate event handling     |
| Better scalability                   | Event ordering               |
| Supports asynchronous workflows      | Retry and failure management |
| Supports integration between systems | Monitoring and observability |

### **Important correction: Loose coupling does not mean zero coupling**

The producer and consumer are still coupled through the event contract.

For example, if the producer publishes:

```javascript
{
  type: "ORDER_CREATED",
  data: {
    orderId: 101
  }
}
```

The consumer depends on the event structure and its meaning.

Therefore, event schemas should be versioned and changed carefully.

## **6. Production-level considerations**

These are especially important for senior Node.js interviews.

| Concern              | Recommended solution                   |
| -------------------- | -------------------------------------- |
| Duplicate events     | Idempotency key                        |
| Lost events          | Transactional Outbox                   |
| Failed processing    | Retry with backoff                     |
| Repeated failures    | Dead-letter queue                      |
| Event schema changes | Schema versioning                      |
| Event ordering       | Partitioning or ordered processing     |
| Memory leaks         | Listener cleanup                       |
| Debugging            | Correlation ID and distributed tracing |
| Security             | Authentication and access control      |
| Monitoring           | Consumer lag and failure metrics       |

### **Example: Event payload design**

Avoid publishing only business data without metadata.

Prefer:

```javascript
const event = {
  eventId: "evt-123",
  eventType: "ORDER_CREATED",
  version: 1,
  occurredAt: new Date().toISOString(),
  correlationId: "req-456",
  data: {
    orderId: "ORD-101",
    customerId: "CUST-10"
  }
};
```

Why?

* `eventId`: Identify duplicate events.
* `eventType`: Identify what happened.
* `version`: Support schema evolution.
* `occurredAt`: Know when the event occurred.
* `correlationId`: Trace related operations.
* `data`: Carry business information.

## **7. Important senior developer interview questions**

**Q1. What is Event-Driven Architecture?**

EDA is an architecture where producers publish events and consumers react to them. Components communicate through events rather than directly depending on each other's implementation.

**Q2. What is the difference between EventEmitter and EventBus?**

EventEmitter generally provides event handling within a process. An EventBus is a broader abstraction for routing events between components and may be implemented in memory or using a distributed broker.

**Q3. Is Node.js EventEmitter asynchronous?**

No. Its listeners are invoked synchronously by default. An asynchronous listener can return a Promise, but `emit()` does not wait for that Promise.

**Q4. What happens if one listener throws an exception?**

For a standard Node.js EventEmitter, the exception propagates and subsequent listeners are not invoked by that `emit()` call. A custom EventBus may isolate errors per listener, as in the implementation above.

**Q5. What happens if a consumer is unavailable?**

It depends on the messaging mechanism. An in-memory EventEmitter cannot retain events for a disconnected consumer. Redis Pub/Sub loses messages during disconnection. Redis Streams and Kafka can retain messages for later consumption, subject to retention and configuration.

**Q6. How do you prevent duplicate event processing?**

Use an event ID as an idempotency key and store processed event IDs with a uniqueness constraint. Make the business operation safe to repeat.

**Q7. How do you prevent losing an event after saving an order?**

Use the Transactional Outbox Pattern. Save the order and its event record in the same database transaction. A separate publisher sends the event to the broker.

**Q8. How do you debug distributed event-driven applications?**

Use structured logs, correlation IDs, distributed tracing, event IDs, consumer lag metrics, retry monitoring, and dead-letter queue inspection.

## **8. Final revision: Three levels to remember**

**Level 1 – Browser**

DOM EventTarget, addEventListener, dispatchEvent

**Level 2 – Node.js**

EventEmitter, on, once, off, emit

**Level 3 – Distributed systems**

Kafka, RabbitMQ, Redis Streams, EventBridge

**My senior interview recommendation:** Be prepared to explain the difference between synchronous in-process events and durable distributed messaging. Also practice designing an order-processing workflow using Redis Streams, consumer groups, idempotency, retries, and the Transactional Outbox Pattern. These are strong real-world architecture discussion topics.
