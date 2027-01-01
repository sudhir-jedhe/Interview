# Discuss the use of a message queue (e.g., RabbitMQ, Kafka) with Node.js

### 85. Discuss the use of a message queue (e.g., RabbitMQ, Kafka) with Node.js

Message queues decouple service communication. Producers push tasks onto a queue, and Node.js worker consumers process tasks at a steady rate, smoothing out traffic spikes and isolating failures.

```javascript
const amqp = require('amqplib');

async function startConsumer() {
  const conn = await amqp.connect('amqp://localhost');
  const channel = await conn.createChannel();
  await channel.assertQueue('email_queue');

  channel.consume('email_queue', msg => {
    if (msg !== null) {
      const email = JSON.parse(msg.content.toString());
      console.log('Sending email to:', email.to);
      channel.ack(msg);
    }
  });
}

```

---

