# Question 92: When should you use a Web Worker instead of ordinary async JavaScript on the 

### Question 92: When should you use a Web Worker instead of ordinary `async` JavaScript on the main thread?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** Use `async`/`await` for non-blocking I/O (network, storage), but use a **Web Worker** for CPU-intensive JavaScript computation (parsing, encryption, image processing, large diffs) that would otherwise block main-thread rendering and user input.
- **Detailed Explanation:**
- Wrapping a synchronous 300 ms loop in an `async` function still blocks the main thread for 300 ms and drops frames.
- A Web Worker runs in a separate OS thread/agent with its own event loop and global scope (`self`), communicating with the main thread via `postMessage()`.
- Workers cannot directly touch the DOM, `window`, or `localStorage`.

- **Example:**

```javascript
// main.js
const worker = new Worker("heavy-parser.js");
worker.postMessage(largeJsonString);
worker.onmessage = (e) => renderChart(e.data);
```

- **Interview Correction:** Refine _"JavaScript is single-threaded"_ to _"each JS execution agent has a single main thread, while Web Workers let applications spawn parallel agents."_

---

