# **5. How do you protect WebSocket connections against unauthorized access?**

## **Problem**

WebSockets provide persistent, two-way communication between client and server.

They are commonly used for:

- Live stock prices.
- Banking notifications.
- Real-time transaction updates.
- Chat applications.
- Financial dashboards.

Unlike normal HTTP requests, a WebSocket connection remains open after the handshake.

Therefore, authentication and authorization must be maintained throughout its lifecycle.

## **Step 1: Authenticate during handshake**

Example using Node.js and Socket.IO:

```javascript
import { Server } from "socket.io";
import jwt from "jsonwebtoken";

const io = new Server(server, {
  cors: {
    origin: "https://app.example.com",
    credentials: true,
  },
});

io.use(async (socket, next) => {
  try {
    const token = socket.handshake.auth.token;

    const payload = jwt.verify(token, process.env.JWT_PUBLIC_KEY, {
      algorithms: ["RS256"],
      issuer: "auth.example.com",
      audience: "api.example.com",
    });

    socket.user = {
      id: payload.sub,
    };

    next();
  } catch {
    next(new Error("Unauthorized"));
  }
});
```

## **Step 2: Authorize individual events**

Authentication at connection time does not mean the user can access every resource.

```javascript
io.on("connection", (socket) => {
  socket.on("subscribeAccount", async (accountId) => {
    const account = await Account.findOne({
      _id: accountId,
      ownerId: socket.user.id,
    });

    if (!account) {
      socket.emit("error", {
        message: "Access denied",
      });

      return;
    }

    socket.join(`account:${accountId}`);
  });
});
```

## **Step 3: Additional security measures**

| Security measure    | Purpose                       |
| ------------------- | ----------------------------- |
| WSS                 | Encrypt communication         |
| Origin validation   | Restrict browser origins      |
| JWT verification    | Authenticate users            |
| Event authorization | Verify permissions per action |
| Message validation  | Prevent malicious payloads    |
| Rate limiting       | Prevent event flooding        |
| Connection limits   | Prevent resource exhaustion   |
| Session revocation  | Disconnect invalid sessions   |

## **Step 4: Handle expired or revoked sessions**

A WebSocket may remain connected after its access token expires.

Maintain session validity through:

- Token expiration timers.
- Session revocation notifications.
- Permission-change events.
- Periodic revalidation for sensitive connections.

For multiple Node.js instances, use a shared adapter such as the Socket.IO Redis adapter for cross-instance messaging and room coordination.

**Senior interview takeaway:** Authenticate the connection, authorize every sensitive event, validate messages, and disconnect revoked sessions.

