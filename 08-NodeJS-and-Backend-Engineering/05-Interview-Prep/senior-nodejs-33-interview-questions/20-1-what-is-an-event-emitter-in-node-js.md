# **1. What is an Event Emitter in Node.js?**

<details><summary>Show Answer</summary>


An Event Emitter is a Node.js mechanism that allows objects to emit named events and other parts of the application to listen and respond to those events.

Node.js provides the built-in `EventEmitter` class through the `events` module.

It follows the **publish-subscribe pattern**:

- Publisher emits an event.
- Subscriber listens for that event.
- When the event is emitted, registered listeners execute.


</details>

### **Basic example**

```javascript
const EventEmitter = require("node:events");

const eventEmitter = new EventEmitter();

// Register listener
eventEmitter.on("userRegistered", (user) => {
  console.log("User registered:", user.name);
});

// Emit event
eventEmitter.emit("userRegistered", {
  id: 101,
  name: "John"
});
```

Output:

```plaintext
User registered: John
```

### **Important EventEmitter methods**

| Method                 | Purpose                            |
| ---------------------- | ---------------------------------- |
| `on()`                 | Registers an event listener        |
| `once()`               | Executes listener only once        |
| `emit()`               | Triggers an event                  |
| `off()`                | Removes a listener                 |
| `removeListener()`     | Removes a listener                 |
| `removeAllListeners()` | Removes all listeners for an event |
| `listenerCount()`      | Returns the number of listeners    |
| `listeners()`          | Returns registered listeners       |

### **Example 1: Using **`once()`

```javascript
const EventEmitter = require("node:events");

const emitter = new EventEmitter();

emitter.once("paymentCompleted", (payment) => {
  console.log("Payment processed:", payment.id);
});

emitter.emit("paymentCompleted", { id: 1 });
emitter.emit("paymentCompleted", { id: 2 });
```

Output:

```plaintext
Payment processed: 1
```

The listener executes only once.

### **Example 2: Removing an event listener**

```javascript
const EventEmitter = require("node:events");

const emitter = new EventEmitter();

function handleNotification(message) {
  console.log(message);
}

emitter.on("notification", handleNotification);

emitter.emit("notification", "New message");

emitter.off("notification", handleNotification);

emitter.emit("notification", "Another message");
```

Output:

```plaintext
New message
```

### **Real-world scenario: Banking application**

Suppose a customer completes a payment.

After payment success, we need to:

1. Update the transaction status.
2. Send a notification.
3. Generate a receipt.
4. Update an audit log.

We can use events to separate these responsibilities.

```javascript
const EventEmitter = require("node:events");

const paymentEvents = new EventEmitter();

paymentEvents.on("paymentSuccess", (payment) => {
  console.log("Update transaction:", payment.id);
});

paymentEvents.on("paymentSuccess", (payment) => {
  console.log("Send notification:", payment.customerId);
});

paymentEvents.on("paymentSuccess", (payment) => {
  console.log("Generate receipt:", payment.id);
});

function processPayment(payment) {
  console.log("Processing payment");

  paymentEvents.emit("paymentSuccess", payment);
}

processPayment({
  id: 1001,
  customerId: 101,
  amount: 5000
});
```

### **Important senior-level point: EventEmitter is synchronous by default**

This is a common interview question.

```javascript
const EventEmitter = require("node:events");

const emitter = new EventEmitter();

emitter.on("test", () => {
  console.log("Listener executed");
});

console.log("Start");

emitter.emit("test");

console.log("End");
```

Output:

```plaintext
Start
Listener executed
End
```

Listeners execute synchronously in registration order by default.

If a listener performs expensive synchronous work, it can block the event loop.

### **How do we handle asynchronous listeners?**

```javascript
const EventEmitter = require("node:events");

const emitter = new EventEmitter();

emitter.on("userRegistered", async (user) => {
  await sendEmail(user);

  console.log("Email sent");
});

emitter.emit("userRegistered", {
  email: "john@example.com"
});
```

**Important:** `EventEmitter` does not automatically wait for the Promise returned by an async listener. If that Promise rejects, it can become an unhandled rejection. Use explicit error handling or carefully consider `captureRejections`.

For example:

```javascript
emitter.on("userRegistered", async (user) => {
  try {
    await sendEmail(user);
  } catch (error) {
    console.error("Email failed:", error);
  }
});
```

### **EventEmitter vs Message Queue**

| EventEmitter                      | Message Queue                              |
| --------------------------------- | ------------------------------------------ |
| In-process event communication    | Communication between processes/services   |
| Usually transient                 | Can provide durable message storage        |
| No built-in persistence           | Supports persistence depending on broker   |
| No built-in retry mechanism       | Can support retries and dead-letter queues |
| Suitable for local event handling | Suitable for distributed systems           |

**Senior-level interview answer:**

I use EventEmitter for decoupling components within a Node.js process. For example, after a payment is completed, different listeners can handle notifications, audit logging and receipt generation. However, EventEmitter is an in-memory mechanism. For critical operations that must survive process crashes or require guaranteed delivery, I would use a durable message broker such as RabbitMQ or Kafka, with idempotency and retry handling.

