# setImmediate() vs setTimeout(fn, 0)

### 7. `setImmediate()` vs `setTimeout(fn, 0)`

**Deep Dive:**
In Node.js, `setTimeout(fn, 0)` is internally clamped to a minimum of **1ms** (`Math.max(1, delay)`).

* **At Top-Level (Main Module):** Non-deterministic. When the script finishes, libuv initializes the loop clock (`uv_now`). If initialization takes ≥1ms, the timer expires and **Timers** runs before **Poll → Check**. If <1ms, **Timers** skips and **Check (`setImmediate`)** runs first.
* **Inside an I/O Callback:** Deterministic. Because I/O callbacks run in the **Poll** phase, the immediate next phase is **Check (`setImmediate`)**, which always executes before wrapping around to **Timers (`setTimeout`)**.

```javascript
// deterministic-vs-nondeterministic.mjs
import net from "node:net";

const server = net.createServer((socket) => socket.end("ok"));
server.listen(0, () => {
  const { port } = server.address();
  net.connect(port, () => {
    // Inside Poll phase I/O callback:
    setTimeout(() => console.log("setTimeout(0)"), 0);
    setImmediate(() => console.log("setImmediate"));
    server.close();
  });
});
// Always logs:
// setImmediate
// setTimeout(0)

```

---

