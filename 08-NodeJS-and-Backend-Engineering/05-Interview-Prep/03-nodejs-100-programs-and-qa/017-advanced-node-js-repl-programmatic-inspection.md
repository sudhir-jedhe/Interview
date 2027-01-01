# Advanced Node.js REPL & Programmatic Inspection

### 17. Advanced Node.js REPL & Programmatic Inspection

**Deep Dive:**
Beyond basic expression evaluation, the Node REPL supports top-level `await`, custom contexts (`repl.start()`), and remote debugging hooks. You can even embed a UNIX-socket REPL inside a staging daemon to inspect live memory state without restarting the process.

```javascript
// embedded-admin-repl.mjs
import repl from "node:repl";
import net from "node:net";
import fs from "node:fs";

const SOCKET_PATH = "/tmp/node-admin.sock";
if (fs.existsSync(SOCKET_PATH)) fs.unlinkSync(SOCKET_PATH);

const appState = { activeJobs: 0, cacheSize: 128 };

// Connect locally via: socat - UNIX-CONNECT:/tmp/node-admin.sock
const server = net.createServer((socket) => {
  const r = repl.start({
    prompt: "prod-inspect> ",
    input: socket,
    output: socket,
    terminal: true,
  });
  r.context.state = appState;
  r.on("exit", () => socket.end());
});

server.listen(SOCKET_PATH);

```

---

