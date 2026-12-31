# Server-Sent Events (SSE) — Recommended for Standard Text Chatbots

Short answer: For 90% of LLM-powered text chatbots, **Server-Sent Events (SSE)** is the best choice over standard HTTP POST. However, if your application requires **real-time bi-directional streaming** (such as voice-to-voice or interrupting the LLM mid-sentence), **WebSockets** or **WebRTC** becomes necessary.

---

---

## 1. Server-Sent Events (SSE) — *Recommended for Standard Text Chatbots*

SSE is a lightweight protocol built on top of standard HTTP. The client makes a single HTTP POST/GET request, and the server keeps the HTTP connection open, streaming text tokens back as a continuous UTF-8 event stream (`text/event-stream`).

### Pros

- **Built for One-Way Streaming:** LLM generation is inherently asymmetrical—the user sends one prompt (short), and the LLM streams back a long response token-by-token.
- **Native Reconnection & Event Routing:** Built-in auto-reconnection and event IDs handle network drops smoothly.
- **HTTP/2 & Infrastructure Friendly:** Operates over standard HTTP/HTTPS (`port 443`). Passes easily through corporate firewalls, API gateways, load balancers, and reverse proxies (NGINX/Cloudflare) without special routing configs.
- **Simpler Security:** Supports standard authorization headers (`Authorization: Bearer <token>`) and HTTP cookies out of the box.

### Cons

- **Unidirectional Only:** Data flows strictly from Server to Client. If the user wants to send a new message, they must issue a new HTTP request.
- **HTTP/1.1 Connection Limits:** Browsers limit HTTP/1.1 connections to 6 per domain. *(Resolved automatically if your server uses HTTP/2 or HTTP/3)*.

---

## 2. WebSockets (`ws://` or `wss://`) — *Best for Multi-modal / Voice / Interruptible Chat*

WebSockets establish a persistent, full-duplex TCP connection between client and server after an initial HTTP handshake.

### Pros

- **Bi-directional Low Latency:** Both client and server can send messages instantly over the same connection.
- **Allows User Interruptions ("Barge-in"):** The user can send a "Stop/Cancel" signal over the active socket to halt LLM generation immediately.
- **Multi-modal Support:** Ideal for streaming binary data back and forth (e.g., real-time microphone audio chunks for voice models like Gemini Live / OpenAI Realtime API).

### Cons

- **Infrastructure Overhead:** Requires sticky sessions or socket state synchronization across server clusters (e.g., Redis Pub/Sub).
- **Firewall / Proxy Friction:** Some enterprise proxies and strict corporate networks inspect or block persistent WS connections.
- **Complex Authentication:** The initial WebSocket handshake does not natively support custom headers in standard browser APIs, forcing auth tokens into query parameters or ticketing systems.

---

## 3. WebRTC — *Best for Ultra-Low Latency Native Voice/Video*

WebRTC uses UDP for real-time peer-to-server media streaming.

### Pros

- **Sub-100ms Latency:** Essential for human-like conversational voice AI where latency must feel instantaneous.

### Cons

- **Extreme Complexity:** Requires STUN/TURN servers, SDP handshakes, and ICE candidate negotiation. Overkill for text-based streaming.

---

## Summary Protocol Recommendation Matrix

| Feature Requirement                                        | Recommended Protocol         | Primary Reason                                        |
| ---------------------------------------------------------- | ---------------------------- | ----------------------------------------------------- |
| **Standard Text Chatbot (ChatGPT / Claude Style)**         | **SSE (Server-Sent Events)** | Simple setup, firewall-friendly, low server overhead. |
| **Voice-to-Text / Audio Streaming / Real-time Interrupts** | **WebSockets**               | Full-duplex messaging with support for binary frames. |
| **Real-time Native Voice & Video (Sub-200ms)**             | **WebRTC**                   | Low-latency UDP transport built for media channels.   |

---

### Minimal SSE Implementation Pattern

```typescript
// Front-end consuming an SSE LLM Stream
async function streamLLMResponse(prompt: string) {
  const response = await fetch("/api/chat", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });

  const reader = response.body?.getReader();
  const decoder = new TextDecoder();

  while (reader) {
    const { value, done } = await reader.read();
    if (done) break;

    const chunk = decoder.decode(value, { stream: true });
    // Append stream token to React/Vue state
    updateUI(chunk);
  }
}
```
