# **13. How would you design a real-time analytics dashboard with Node.js?**

### **Real-world scenario**

Suppose we are building a banking analytics dashboard for administrators.

The dashboard should display:

- Total transactions.
- Total transaction amount.
- Successful and failed payments.
- Active users.
- Transactions per minute.
- Recent transactions.
- Real-time alerts.

When a new transaction happens, the dashboard should update without requiring the user to refresh the page.

### **1. High-level architecture**

**Banking transaction services**

**Kafka / RabbitMQ**

Transaction events

**Analytics Worker**

Aggregation

**Node.js API**

Dashboard APIs

**Redis**

Latest metrics

**Analytics Database**

Historical aggregates

**Socket.IO / WebSockets**

**React Analytics Dashboard**

### **2. How does the data flow?**

Suppose a customer makes a payment of ₹10,000.

1. Payment service completes the transaction.
2. It publishes a `payment.completed` event.
3. Analytics worker consumes the event.
4. Worker updates transaction counts and aggregate amounts.
5. Updated metrics are stored in Redis or an analytics database.
6. Node.js broadcasts the latest metrics through Socket.IO.
7. React dashboard updates the charts and counters.

### **3. Node.js Socket.IO example**

```javascript
const express = require("express");
const http = require("node:http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "https://dashboard.example.com"
  }
});

io.on("connection", (socket) => {
  console.log("Dashboard connected");

  socket.on("disconnect", () => {
    console.log("Dashboard disconnected");
  });
});

// Called by the analytics update process
async function broadcastMetrics(metrics) {
  io.to("admin-dashboard").emit(
    "analytics:update",
    metrics
  );
}

server.listen(3000);
```

In a real application, authenticate dashboard connections and authorize access to the relevant tenant or dashboard. Add authorized users to the appropriate Socket.IO room.

### **4. React frontend example**

```javascript
import { useEffect, useState } from "react";
import { io } from "socket.io-client";

function AnalyticsDashboard() {
  const [metrics, setMetrics] = useState({
    totalTransactions: 0,
    successfulPayments: 0,
    failedPayments: 0
  });

  useEffect(() => {
    const socket = io("https://api.example.com");

    socket.on("analytics:update", (data) => {
      setMetrics(data);
    });

    return () => {
      socket.disconnect();
    };
  }, []);

  return (
    <div>
      <h2>Analytics Dashboard</h2>

      <p>
        Total Transactions: {metrics.totalTransactions}
      </p>

      <p>
        Successful: {metrics.successfulPayments}
      </p>

      <p>
        Failed: {metrics.failedPayments}
      </p>
    </div>
  );
}

export default AnalyticsDashboard;
```

### **5. How do you handle millions of events?**

| Challenge                   | Solution                                                     |
| --------------------------- | ------------------------------------------------------------ |
| High event volume           | Kafka partitions and parallel consumers.                     |
| Too many dashboard updates  | Batch and aggregate events.                                  |
| Slow database queries       | Precomputed aggregates and Redis.                            |
| Too many WebSocket messages | Throttle or coalesce updates.                                |
| Client disconnects          | Reconnect and fetch latest snapshot.                         |
| Duplicate events            | Deduplicate using event IDs.                                 |
| Out-of-order events         | Use event timestamps, offsets or sequence numbers.           |
| Multiple Node.js instances  | Socket.IO Redis adapter or another shared pub/sub mechanism. |

**Important senior-level consideration:**

Do not broadcast every individual transaction to every connected dashboard user. Instead, aggregate events and publish updates at a controlled interval, such as every second or every few seconds, depending on business requirements.

Also, distinguish between:

- Real-time operational dashboards.
- Historical analytics and reporting.

They may need different storage and query technologies.

### **Interview-ready answer**

I would design the analytics dashboard using an event-driven architecture. Transaction services publish events to Kafka or RabbitMQ, and separate analytics workers consume them and calculate aggregates.

I would store frequently accessed metrics in Redis and historical analytics in an appropriate database. The Node.js backend would expose REST APIs for initial dashboard loading and Socket.IO or WebSockets for real-time updates.

For scalability, I would batch updates, use parallel consumers, distribute WebSocket connections across multiple instances and use a shared adapter. I would also implement event deduplication, authentication, authorization and monitoring of event-processing latency.

