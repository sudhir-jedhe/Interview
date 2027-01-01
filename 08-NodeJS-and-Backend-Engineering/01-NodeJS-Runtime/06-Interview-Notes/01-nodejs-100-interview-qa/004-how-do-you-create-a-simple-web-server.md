# How do you create a simple web server using the built-in HTTP module?

### 4. How do you create a simple web server using the built-in HTTP module?

The built-in `http` module allows building HTTP servers without external dependencies by binding a socket to a network port and listening for request events.

```javascript
const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ status: 'online', timestamp: Date.now() }));
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});

```

---

