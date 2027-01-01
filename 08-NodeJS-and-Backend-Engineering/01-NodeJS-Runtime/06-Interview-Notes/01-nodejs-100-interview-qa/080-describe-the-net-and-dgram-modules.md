# Describe the net and dgram modules

### 80. Describe the `net` and `dgram` modules

* **`net`:** Provides stream-based networking for building raw TCP servers and clients.
* **`dgram`:** Provides UDP datagram socket support for connectionless, low-overhead network messaging.

```javascript
// TCP Server using 'net'
const net = require('net');
const server = net.createServer(socket => {
  socket.write('Hello via TCP\n');
  socket.pipe(socket);
});
server.listen(1337);

```

---

