# What is a WebSocket, and when would you use it over a standard HTTP request?

### 55. What is a WebSocket, and when would you use it over a standard HTTP request?

WebSockets establish a persistent, bidirectional, full-duplex TCP connection over a single socket handshake (`ws://` or `wss://`). Use WebSockets when real-time, low-latency client-server messaging is needed without polling overhead (e.g., collaborative editing, financial tickers, chat applications).

```javascript
const WebSocket = require('ws');
const wss = new WebSocket.Server({ port: 8080 });

wss.on('connection', ws => {
  ws.on('message', message => {
    // Broadcast to all clients
    wss.clients.forEach(client => {
      if (client.readyState === WebSocket.OPEN) client.send(`Echo: ${message}`);
    });
  });
});

```

---

