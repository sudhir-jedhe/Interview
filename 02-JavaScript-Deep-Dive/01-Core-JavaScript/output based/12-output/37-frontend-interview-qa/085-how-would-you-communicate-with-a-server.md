# How would you communicate with a server?

### 6. How would you communicate with a server?

1. **`fetch()` API (Modern Standard):** Native Promise-based HTTP client for REST/GraphQL endpoints supporting streaming and `AbortController` cancellation.
2. **WebSockets (`new WebSocket()`):** Full-duplex, persistent bidirectional TCP socket connection for real-time applications (chat, live financial tickers, collaborative editing).
3. **Server-Sent Events (`EventSource`):** Unidirectional, persistent HTTP stream where the server pushes updates/events to the client over standard HTTP.
4. **WebRTC (`RTCPeerConnection`):** Peer-to-peer data channels and audio/video streaming with signaling performed through a server.
5. **XMLHttpRequest (XHR):** Legacy asynchronous HTTP client; primarily relevant today for tracking upload progress events.

---

