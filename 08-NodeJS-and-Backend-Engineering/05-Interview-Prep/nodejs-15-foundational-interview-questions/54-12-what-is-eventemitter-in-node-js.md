# **12. What is EventEmitter in Node.js?**

### **Definition**

EventEmitter is a Node.js class that allows objects to emit named events and register listeners that respond to those events.

It follows the Observer pattern.

It is commonly used for:

- Application events.
- Custom notifications.
- Logging.
- Internal communication.
- Process events.

### **Basic example**

```javascript
const EventEmitter = require("node:events");

const emitter = new EventEmitter();

emitter.on("userRegistered", (user) => {
  console.log("User registered:", user.name);
});

emitter.emit("userRegistered", {
  id: 101,
  name: "Rahul"
});
```

Output:

```plaintext
User registered: Rahul
```

### **Important methods**

| Method                 | Purpose                                          |
| ---------------------- | ------------------------------------------------ |
| `on()`                 | Register an event listener.                      |
| `emit()`               | Trigger an event.                                |
| `once()`               | Execute listener only once.                      |
| `off()`                | Remove a listener.                               |
| `removeAllListeners()` | Remove all listeners for an event or all events. |
| `listenerCount()`      | Get the number of listeners.                     |

### **Real-world example: User registration**

```javascript
const EventEmitter = require("node:events");

const userEvents = new EventEmitter();

userEvents.on("userRegistered", async (user) => {
  await sendWelcomeEmail(user);
});

userEvents.on("userRegistered", async (user) => {
  await createUserAuditRecord(user);
});

async function registerUser(user) {
  await userRepository.save(user);

  userEvents.emit("userRegistered", user);
}
```

### **Important senior-level limitations**

EventEmitter listeners are normally invoked synchronously in registration order.

An `async` listener returns a Promise, but ordinary `emit()` does not wait for that Promise to finish.

Also, an emitted `'error'` event without an appropriate error listener can throw and terminate normal execution.

A `MaxListenersExceededWarning` is a warning that too many listeners may have been registered; it does not mean the listener limit is a hard cap.

### **EventEmitter vs Message Queue**

| EventEmitter                       | Message Queue                                      |
| ---------------------------------- | -------------------------------------------------- |
| In-process communication           | Cross-process/service communication                |
| Usually synchronous event dispatch | Usually asynchronous delivery                      |
| No built-in persistence            | Can provide durable persistence                    |
| Lost when process exits            | Can survive process restarts if durably configured |
| Good for local application events  | Good for distributed workflows                     |

**Interview answer:**

EventEmitter is a built-in Node.js module used to implement event-based communication. We can register listeners using on, trigger events using emit, and register one-time listeners using once.

It is useful for decoupling components within the same Node.js process. However, it is not a replacement for Kafka or RabbitMQ because events are not automatically persisted or distributed across multiple application instances.

