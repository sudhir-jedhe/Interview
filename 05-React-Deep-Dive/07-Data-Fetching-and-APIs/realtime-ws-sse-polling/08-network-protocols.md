# **Network Protocols — Senior Full-Stack Developer Deep Dive**

Your cheat sheet covers the major protocols used in modern web applications. Let's refine it from a senior React + Node.js + system-design perspective.

The most important distinction is:

- **TCP and UDP** provide transport mechanisms.
- **HTTP, WebSocket, SSE and gRPC** provide application-level communication patterns or protocols.
- **TLS** provides encryption and authentication.
- **IP** provides network addressing and routing.

A protocol choice is not simply about speed. It depends on communication direction, delivery guarantees, latency, connection management, browser support and infrastructure.

## **1. Important corrections to your cheat sheet**

| Statement                               | More accurate explanation                                                                                         |
| --------------------------------------- | ----------------------------------------------------------------------------------------------------------------- |
| HTTP/2 is faster than HTTP/1.1          | It enables multiplexing and header compression, but performance depends on workload.                              |
| HTTP/3 is the fastest                   | It can reduce connection and loss-related latency, but isn't universally faster.                                  |
| TCP guarantees delivery                 | TCP provides reliable, ordered delivery while the connection operates; applications still need failure handling.  |
| UDP is unreliable                       | UDP itself provides no delivery, ordering or retransmission guarantee. Applications can implement these features. |
| WebSocket starts with an HTTP handshake | Traditional WebSocket uses an HTTP/1.1 Upgrade handshake. HTTP/2 and HTTP/3 have extended connection mechanisms.  |
| SSE automatically reconnects            | EventSource normally reconnects, but applications must handle IDs, replay and duplicate events appropriately.     |
| gRPC uses binary communication          | gRPC commonly uses Protocol Buffers, but other serialization formats are possible.                                |
| QUIC was built by Google                | QUIC originated at Google and was standardized by the IETF.                                                       |

One especially important correction:

**HTTP/3 does not run directly on UDP as an unreliable application protocol.** QUIC provides reliable, ordered streams and integrates TLS 1.3.

## **2. Protocol architecture**

**Application layer**

**HTTP/1.1**

**HTTP/2**

**HTTP/3**

**WebSocket**

**SSE**

**gRPC**

**Transport layer**

**TCP**

Reliable byte stream

**UDP**

Datagrams

**Network layer**

**IP (IPv4 / IPv6)**

Addressing and routing

**Link layer**

**Ethernet / Wi-Fi**

Local network delivery

TLS is a security protocol layered over transport. For TCP-based HTTPS, it operates over TCP. QUIC integrates TLS 1.3 into its transport handshake.

## **3. TCP vs UDP**

### **TCP — Transmission Control Protocol**

TCP establishes a connection before transferring application data.

Three-way handshake:

```plaintext
Client                    Server
  |                          |
  |-------- SYN ------------>|
  |<------ SYN-ACK -----------|
  |-------- ACK ------------>|
  |                          |
  |    Connection Ready      |
```

TCP provides:

- Reliable delivery.
- Ordered byte-stream delivery.
- Retransmission of lost data.
- Flow control.
- Congestion control.

Example applications:

- HTTPS over HTTP/1.1 and HTTP/2.
- SSH.
- Email protocols.
- Traditional file transfer protocols.

**Important interview point:** TCP does not preserve application message boundaries. It delivers a byte stream. Your application protocol must define how messages are framed.

### **UDP — User Datagram Protocol**

UDP sends independent datagrams without establishing a transport connection.

```plaintext
Client                    Server
  |                          |
  |-------- Packet 1 ------->|
  |-------- Packet 2 ------->|
  |-------- Packet 3 ------->|
  |                          |
  | No built-in guarantee    |
```

UDP provides:

- No built-in retransmission.
- No guaranteed delivery.
- No guaranteed ordering.
- No built-in congestion control equivalent to TCP.

Common uses:

- DNS.
- Real-time media.
- Some online gaming systems.
- QUIC transport.

**Senior insight:** UDP is not inherently faster for every workload. It gives applications or higher-level protocols more control over delivery behavior.

## **4. HTTP/1.1 vs HTTP/2 vs HTTP/3**

This is a very common senior-level interview topic.

**HTTP/1.1 — Traditional request/response**

One connection

Request A → Response A

Request B → Response B

Request C → Response C

Requests and responses are generally processed sequentially on a connection. Browsers commonly open multiple connections.

**HTTP/2 — Multiplexed streams**

One TCP connection

Stream A

Frames

Stream B

Frames

Stream C

Frames

Multiple streams can be interleaved over one TCP connection.

**HTTP/3 — QUIC streams**

One QUIC connection over UDP

Stream A

Independent stream

Stream B

Independent stream

Stream C

Independent stream

Loss affecting one stream does not normally block delivery on other streams at the transport-stream level.

### **The difference: Head-of-Line (HOL) blocking**

**HTTP/1.1**

With sequential request processing on one connection, an earlier response can delay later responses. Multiple connections can reduce this problem.

**HTTP/2**

HTTP/2 multiplexes streams, but all streams share one TCP connection.

If a TCP segment is lost, TCP's ordered byte stream can delay delivery of subsequent bytes, potentially affecting multiple HTTP/2 streams.

**HTTP/3**

QUIC provides independent stream-level delivery. Loss in one stream does not normally prevent another stream from delivering its available data.

However, congestion control and connection-level failures can still affect all streams.

### **Header compression**

| Version  | Header compression             |
| -------- | ------------------------------ |
| HTTP/1.1 | No standard header compression |
| HTTP/2   | HPACK                          |
| HTTP/3   | QPACK                          |

Don't memorize the claim that HTTP/3 is always faster. Its advantages depend on network conditions, server support, connection reuse and workload.

## **5. WebSocket — Full-duplex communication**

Use WebSocket when both client and server need to send messages independently over a persistent connection.

Example: live collaboration or chat.

**React client**

Connected

Client: Send message

Server: New message received

Client: Typing...

Server: User is online

Both endpoints can initiate communication without waiting for a new HTTP request.

### **WebSocket lifecycle**

Traditional WebSocket over HTTP/1.1:

```plaintext
Client                         Server
  |                               |
  |---- HTTP Upgrade Request ---->|
  |                               |
  |<--- 101 Switching Protocols --|
  |                               |
  |====== WebSocket Frames =======|
  |                               |
  |<------ Server Message --------|
  |-------- Client Message ------>|
  |                               |
  |========== Close ==============|
```

Example React client:

```javascript
import { useEffect, useState } from "react";

function LiveNotifications() {
  const [messages, setMessages] = useState([]);

  useEffect(() => {
    const socket = new WebSocket("wss://api.example.com/notifications");

    socket.onmessage = (event) => {
      const message = JSON.parse(event.data);

      setMessages((previous) => [...previous, message]);
    };

    socket.onerror = () => {
      console.error("WebSocket error");
    };

    return () => {
      socket.close();
    };
  }, []);

  return (
    <ul>
      {messages.map((message, index) => (
        <li key={message.id ?? index}>{message.text}</li>
      ))}
    </ul>
  );
}
```

Production considerations:

- Reconnection with exponential backoff and jitter.
- Heartbeats and stale-connection detection.
- Authentication and authorization.
- Message validation.
- Message size limits.
- Backpressure and bounded queues.
- Duplicate message handling.
- Multi-instance message distribution.

**Important:** A WebSocket connection being open does not mean the user remains authorized indefinitely. Revalidate permissions and handle session expiry.

## **6. SSE — Server-Sent Events**

SSE is useful when the server needs to continuously send updates to the browser, but the browser does not need to send messages through the same connection.

Example:

- Order status updates.
- Notifications.
- Live dashboards.
- Deployment logs.
- News feeds.

**Server**

Publish event: `order.updated`

**HTTP Event Stream**

**React Browser Client**

Receive and display new order status

Example server:

```javascript
app.get("/events", (req, res) => {
  res.setHeader("Content-Type", "text/event-stream");
  res.setHeader("Cache-Control", "no-cache");
  res.setHeader("Connection", "keep-alive");

  res.write("event: notification\n");
  res.write('data: {"message":"New order received"}\n\n');
});
```

Example React client:

```javascript
import { useEffect, useState } from "react";

function Notifications() {
  const [notification, setNotification] = useState("");

  useEffect(() => {
    const source = new EventSource("/events");

    source.addEventListener("notification", (event) => {
      const data = JSON.parse(event.data);
      setNotification(data.message);
    });

    source.onerror = () => {
      console.log("SSE connection interrupted");
    };

    return () => source.close();
  }, []);

  return <p>{notification}</p>;
}
```

SSE features:

- Uses ordinary HTTP.
- Server-to-client communication.
- Automatic reconnection through EventSource.
- Supports event IDs and retry intervals.
- Text-based event format.

Example SSE message:

```plaintext
id: 101
event: order.updated
retry: 3000
data: {"orderId":"ORD-101","status":"SHIPPED"}
```

The browser can use `Last-Event-ID` when reconnecting, allowing the server to replay missed events if it supports event history.

**Important:** SSE's automatic reconnection does not automatically guarantee that no messages are lost. The server must implement replay using event IDs when that guarantee is required.

Also, the browser's native `EventSource` API doesn't support arbitrary authorization headers. Cookie authentication or a carefully designed alternative may be needed.

## **7. gRPC — Service-to-service communication**

gRPC is commonly used in distributed backend systems.

It uses:

- HTTP/2 transport in conventional gRPC.
- Protocol Buffers by default.
- Strongly defined service contracts.
- Unary and streaming RPCs.

Example Protocol Buffer definition:

```protobuf
syntax = "proto3";

service OrderService {
  rpc GetOrder (OrderRequest) returns (OrderResponse);
}

message OrderRequest {
  string order_id = 1;
}

message OrderResponse {
  string order_id = 1;
  string status = 2;
  double amount = 3;
}
```

The `.proto` file defines the service and message contract.

Communication types:

| Type                    | Direction                |
| ----------------------- | ------------------------ |
| Unary                   | Client → Server → Client |
| Server streaming        | Client → Server → Stream |
| Client streaming        | Stream → Server → Client |
| Bidirectional streaming | Stream ↔ Stream          |

A useful distinction:

**gRPC is an RPC framework, not merely a binary HTTP protocol.**

It provides serialization, generated client/server code, status codes, metadata, deadlines and streaming abstractions.

Conventional gRPC uses HTTP/2. HTTP/3 support is implementation- and ecosystem-dependent; don't assume all standard gRPC clients and servers support it.

For browsers, gRPC-Web is a separate option, often involving a proxy.

## **8. Protocol comparison — corrected reference**

| Protocol  | Transport               | Communication                | Main strength          |
| --------- | ----------------------- | ---------------------------- | ---------------------- |
| HTTP/1.1  | TCP                     | Request/response             | Compatibility          |
| HTTP/2    | TCP                     | Multiplexed request/response | Multiple streams       |
| HTTP/3    | QUIC/UDP                | Multiplexed request/response | Improved loss handling |
| WebSocket | TCP (traditional)       | Full-duplex                  | Real-time messaging    |
| SSE       | HTTP over TCP           | Server → client              | Simple event streaming |
| gRPC      | Usually HTTP/2 over TCP | RPC and streaming            | Strong contracts       |
| TCP       | IP                      | Full-duplex byte stream      | Reliable transport     |
| UDP       | IP                      | Datagrams                    | Low-overhead transport |

### **Default ports**

| Service                  | Default port                |
| ------------------------ | --------------------------- |
| HTTP                     | 80                          |
| HTTPS                    | 443                         |
| WebSocket (`ws`)         | Usually 80                  |
| Secure WebSocket (`wss`) | Usually 443                 |
| DNS                      | 53                          |
| SSH                      | 22                          |
| QUIC / HTTP/3            | Commonly UDP 443            |
| gRPC                     | Commonly TCP 443 with HTTPS |

Ports are conventions, not requirements. Services can be configured to use other ports.

## **9. How to choose the right protocol**

This is the practical decision guide I would use in a React + Node.js application.

**What communication does your application need?**

**Client and server communicate**

**Request / Response**

**HTTP**

REST / JSON APIs

**Persistent updates**

**Streaming**

WebSocket / SSE / gRPC

**Choose based on direction**

**One-way**

Server → Client

**SSE**

**Two-way**

Client ↔ Server

**WebSocket**

**Service-to-service RPC**

gRPC is a strong option for typed contracts and streaming.

### **Real-world examples**

| Application requirement     | Recommended                        |
| --------------------------- | ---------------------------------- |
| Login / registration        | HTTP                               |
| Load user profile           | HTTP                               |
| Product catalog             | HTTP                               |
| Payment creation            | HTTP                               |
| Chat application            | WebSocket                          |
| Collaborative editing       | WebSocket                          |
| Order status notifications  | SSE or WebSocket                   |
| Live server logs            | SSE                                |
| Internal microservice RPC   | gRPC                               |
| Video conferencing media    | WebRTC / UDP-based media transport |
| Multiplayer game networking | Often UDP-based transport          |

A subtle but important point: WebRTC is often a better choice than raw UDP for browser-based real-time audio/video. It provides media transport, congestion control, encryption and NAT traversal mechanisms.

## **10. React + Node.js: When should you use each?**

Consider a financial dashboard with these features:

**Financial dashboard architecture**

**React Dashboard**

**REST APIs**

Load transactions, balances, profile and reports.

**WebSocket**

Live collaboration, bidirectional updates and presence.

**SSE**

Transaction status and notifications.

**gRPC**

Backend service communication.

**Node.js API / Backend Services**

You don't need to choose just one protocol for an entire application.

Different features can use different protocols according to their communication requirements.

## **11. Important production scenarios**

These are the questions that distinguish a senior developer from someone who only knows protocol definitions.

### **Scenario 1: WebSocket disconnects during a chat message**

What should happen?

- Detect the disconnection.
- Reconnect with exponential backoff and jitter.
- Reauthenticate or revalidate the session.
- Track message IDs.
- Request messages missed during disconnection.
- Deduplicate received messages.

Never assume that reconnecting restores messages automatically.

### **Scenario 2: SSE disconnects while receiving order updates**

Use event IDs:

```plaintext
id: 102
event: order.updated
data: {"orderId":"101","status":"SHIPPED"}
```

When the browser reconnects, it can send:

```http
Last-Event-ID: 102
```

The server can replay subsequent events if it retains them.

### **Scenario 3: HTTP POST times out**

Suppose the payment server processes the request, but the response never reaches React.

Should React retry?

Not blindly.

Use:

- Idempotency keys.
- Request timeouts.
- Operation status lookup.
- Backend deduplication.
- Reconciliation.

A network timeout does not prove that the server failed to process the operation.

### **Scenario 4: HTTP/2 is enabled, but the application is still slow**

Investigate:

- Large response payloads.
- Slow database queries.
- Backend processing.
- Connection reuse.
- TCP-level packet loss.
- Browser main-thread blocking.
- JSON parsing.
- React rendering.

HTTP/2 cannot compensate for an inefficient database query or excessive frontend computation.

### **Scenario 5: WebSocket server runs on five Node.js instances**

A user connected to instance A, but another user is connected to instance B.

How do both receive the same event?

Introduce a shared message-distribution mechanism:

```plaintext
                Redis Pub/Sub
                /     |     \
               /      |      \
          Node A   Node B   Node C
            |        |        |
         Clients  Clients  Clients
```

For stronger durability and replay requirements, consider a message broker or event log rather than relying only on Redis Pub/Sub.

## **12. Common interview traps**

| Interview question                                          | Correct answer                                                                                        |
| ----------------------------------------------------------- | ----------------------------------------------------------------------------------------------------- |
| Is HTTP/2 always faster than HTTP/1.1?                      | No. It depends on workload and network conditions.                                                    |
| Does HTTP/3 use TCP?                                        | No. It uses QUIC over UDP.                                                                            |
| Does UDP guarantee delivery?                                | No.                                                                                                   |
| Does TCP guarantee that an application operation succeeded? | No.                                                                                                   |
| Is WebSocket always better than HTTP?                       | No.                                                                                                   |
| Can SSE send messages from client to server?                | Not through the SSE stream itself. Use ordinary HTTP for client-to-server requests.                   |
| Does WebSocket automatically reconnect?                     | No. Application code must implement reconnection.                                                     |
| Does SSE guarantee no lost messages?                        | No. Replay and event tracking must be implemented.                                                    |
| Does HTTP/2 eliminate all HOL blocking?                     | No. TCP-level HOL blocking remains.                                                                   |
| Is gRPC the same as REST?                                   | No. They are different API communication approaches.                                                  |
| Does TLS guarantee authorization?                           | No.                                                                                                   |
| Is HTTP stateless even when cookies are used?               | HTTP semantics are stateless; applications can maintain sessions using cookies and server-side state. |

## **13. Retry, timeout and reconnection strategy**

This is particularly important for Node.js and React applications.

| Communication | Important reliability strategy                   |
| ------------- | ------------------------------------------------ |
| HTTP          | Timeouts, bounded retries, idempotency           |
| WebSocket     | Reconnect, heartbeat, replay and deduplication   |
| SSE           | Reconnect, event IDs, replay                     |
| gRPC          | Deadlines, status handling, retry policy         |
| TCP           | Connection failure handling at application level |
| UDP           | Application-level reliability when required      |

Example exponential backoff:

```javascript
function getRetryDelay(attempt) {
  const baseDelay = 500;
  const maxDelay = 30000;

  const exponential = Math.min(baseDelay * 2 ** attempt, maxDelay);

  // Full jitter
  return Math.random() * exponential;
}
```

A production retry policy should also have:

- A maximum attempt count.
- A total retry deadline.
- Cancellation support.
- Retryable-error classification.
- `Retry-After` support where appropriate.
- Protection against retry storms.

**Never retry every failed operation automatically.** A failed GET and a timed-out payment POST have very different recovery requirements.

## **14. Test your understanding**

**Protocol knowledge quiz**

0/8 answered

**1. Which transport does HTTP/3 use?**

TCP

UDP directly without reliability

QUIC over UDP

WebSocket

**2. Which protocol is most suitable for server-to-browser one-way notifications?**

SSE

FTP

TCP directly

SMTP

**3. Why can packet loss affect multiple HTTP/2 streams?**

HTTP/2 has no multiplexing

All streams share a TCP byte stream

HTTP/2 uses UDP

HTTP/2 disables retransmission

**4. Which is a suitable choice for bidirectional browser chat?**

SSE only

WebSocket

DNS

SMTP

**5. Does TCP guarantee a payment was processed successfully?**

Yes

Only over HTTPS

No

Only with HTTP/2

**6. What does gRPC commonly use for message serialization?**

HTML

Protocol Buffers

CSS

XML only

**7. What should an SSE server use to support replay after reconnect?**

aria-live

Last-Modified only

Event IDs and retained event history

WebSocket frames

**8. What should a client do after an uncertain payment timeout?**

Generate a new payment request immediately

Retry indefinitely

Use the same idempotency key and reconcile status

Assume payment failed

Submit answers

## **15. Recommended learning resources**

- [MDN — HTTP](https://developer.mozilla.org/en-US/docs/Web/HTTP?utm_source=chatgpt.com)
- [MDN — WebSocket API](https://developer.mozilla.org/en-US/docs/Web/API/WebSockets_API?utm_source=chatgpt.com)
- [MDN — Server-Sent Events](https://developer.mozilla.org/en-US/docs/Web/API/Server-sent_events?utm_source=chatgpt.com)
- [RFC 9113 — HTTP/2](https://www.rfc-editor.org/rfc/rfc9113?utm_source=chatgpt.com)
- [RFC 9114 — HTTP/3](https://www.rfc-editor.org/rfc/rfc9114?utm_source=chatgpt.com)
- [RFC 9000 — QUIC](https://www.rfc-editor.org/rfc/rfc9000?utm_source=chatgpt.com)
- [gRPC documentation](https://grpc.io/docs/?utm_source=chatgpt.com)

## **Final revision sheet**

# **Remember these six distinctions**

1. **TCP:** Reliable, ordered byte stream.
2. **UDP:** Lightweight datagram transport.
3. **HTTP:** Standard request/response communication.
4. **WebSocket:** Persistent bidirectional communication.
5. **SSE:** Persistent server-to-client event streaming.
6. **gRPC:** Contract-driven RPC with streaming support.

   **The senior developer's rule:**

Choose protocols based on communication requirements, delivery semantics, reliability, security and operational complexity — not simply because one protocol is newer or claims to be faster.
