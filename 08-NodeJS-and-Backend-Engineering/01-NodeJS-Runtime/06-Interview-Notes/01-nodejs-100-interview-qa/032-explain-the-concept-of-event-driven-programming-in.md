# Explain the concept of event-driven programming in Node.js

### 32. Explain the concept of event-driven programming in Node.js

In event-driven programming, application control flow is governed by signals (events) emitted by producers and handled by decoupled consumers (listeners).

```javascript
const EventEmitter = require('events');

class OrderQueue extends EventEmitter {}
const orders = new OrderQueue();

// Consumer 1: Inventory
orders.on('created', item => console.log(`Reserve item: ${item.name}`));

// Consumer 2: Analytics
orders.on('created', item => console.log(`Record sale: ${item.price}`));

// Producer triggers all registered listeners
orders.emit('created', { name: 'Mechanical Keyboard', price: 120 });

```

---

