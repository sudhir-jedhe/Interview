# Explain the role of the EventEmitter

### 17. Explain the role of the `EventEmitter`

Node.js follows an event-driven architecture. The `EventEmitter` class (from the `events` module) allows objects to emit named events that trigger registered listener functions synchronously.

```javascript
const EventEmitter = require('events');

class PaymentProcessor extends EventEmitter {
  process(orderId, amount) {
    console.log(`Processing order ${orderId} for $${amount}`);
    this.emit('paymentSuccess', { orderId, amount, date: new Date() });
  }
}

const processor = new PaymentProcessor();

processor.on('paymentSuccess', event => {
  console.log(`Invoice emailed for order ${event.orderId}`);
});

processor.process('ORD-991', 149.99);

```

---

