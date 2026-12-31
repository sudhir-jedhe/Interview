# **1. How would you design a scalable chat application using Node.js?**

### **Scenario**

Suppose we need to develop a chat application similar to WhatsApp.

Requirements:

- Users can send and receive real-time messages.
- One-to-one and group chats are supported.
- Users can see online/offline status.
- Messages should be stored permanently.
- Users should receive messages even when offline.
- The application should support millions of users.

### **High-level architecture**

**React / Mobile clients**

**Load Balancer**

WebSocket-aware routing

**Chat Server 1**

Socket.IO

**Chat Server 2**

Socket.IO

**Chat Server 3**

Socket.IO

**Redis**

Presence / Pub-sub adapter

**Message Queue**

Kafka / RabbitMQ

**Message Database**

PostgreSQL / MongoDB

**Notification Service**

Push / Email

### **Message flow**

Suppose User A sends "Hello" to User B.

1. User A establishes a WebSocket connection.
2. Node.js authenticates the connection using a session or access token.
3. User A sends a message with a unique message ID.
4. Chat service validates that User A belongs to the conversation.
5. Message is persisted in the database.
6. An event is published for delivery.
7. Redis or the Socket.IO adapter helps route the event to the server holding User B's connection.
8. If User B is online, the message is delivered.
9. If User B is offline, it remains stored for later retrieval and an optional push notification is sent.

### **Basic Socket.IO implementation**

Install:

```bash
npm install express socket.io
```

Server:

```javascript
const express = require("express");
const http = require("node:http");
const { Server } = require("socket.io");

const app = express();
const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "https://chat.example.com"
  }
});

// Illustrative authentication middleware
io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    const user = await verifyAccessToken(token);

    socket.data.userId = user.id;
    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});

io.on("connection", (socket) => {
  const userId = socket.data.userId;

  socket.on("joinConversation", async (conversationId) => {
    const allowed = await canAccessConversation(
      userId,
      conversationId
    );

    if (!allowed) return;

    socket.join(`conversation:${conversationId}`);
  });

  socket.on("sendMessage", async (message) => {
    const savedMessage = await messageService.save({
      senderId: userId,
      conversationId: message.conversationId,
      messageId: message.messageId,
      content: message.content
    });

    io.to(`conversation:${message.conversationId}`)
      .emit("receiveMessage", savedMessage);
  });
});

server.listen(3000);
```

The authentication, authorization and persistence functions above are illustrative placeholders, not built-in Socket.IO functions.

### **Important senior-level considerations**

| Challenge                         | Solution                                                          |
| --------------------------------- | ----------------------------------------------------------------- |
| Millions of WebSocket connections | Multiple WebSocket servers and horizontal scaling.                |
| Message delivery                  | Durable storage, acknowledgements and retry.                      |
| Duplicate messages                | Unique message ID and idempotent persistence.                     |
| Online/offline status             | Redis presence with expiry/heartbeat.                             |
| Group messages                    | Conversation membership and fan-out strategy.                     |
| Message ordering                  | Conversation sequence numbers or partitioning by conversation.    |
| Server failure                    | Reconnect and retrieve missed messages using a cursor.            |
| Security                          | Authenticate connections and authorize every conversation action. |

**Important:** Socket.IO Redis adapter helps distribute broadcasts across instances, but Redis Pub/Sub alone is not a durable message store. Also, WebSocket deployments need appropriate sticky-session configuration when using Socket.IO polling fallback.

### **Interview answer**

I would design the chat application using Node.js and Socket.IO for real-time communication. I would deploy multiple chat-server instances behind a load balancer and use Redis for cross-instance communication and online presence.

Messages would be persisted in a database before being acknowledged. For reliable asynchronous delivery, I would use a durable message queue where appropriate. I would implement message IDs for deduplication, conversation-level authorization, acknowledgements and reconnect support.

For offline users, messages would remain available in persistent storage and would be retrieved when they reconnect. I would also monitor connection counts, message-delivery latency, queue depth and error rates.

