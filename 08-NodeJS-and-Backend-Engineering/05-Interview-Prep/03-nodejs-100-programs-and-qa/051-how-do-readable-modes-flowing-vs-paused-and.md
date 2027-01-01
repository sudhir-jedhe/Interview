# How do Readable modes (Flowing vs Paused) and Async Iteration work?

### 51. How do `Readable` modes (Flowing vs Paused) and Async Iteration work?

**Deep Dive:**
A `Readable` stream starts in **paused mode** and switches to **flowing mode** when you attach a `'data'` listener, call `.pipe()`, or call `.resume()`.

* **Async Iteration (`for await (const chunk of readable)`):** The modern, idiomatic consumption pattern. It automatically handles backpressure (pausing reads while `await` work runs inside the loop body), cleans up listeners on `break` or `throw`, and propagates stream `'error'` events as standard `try/catch` exceptions.

```javascript
// async-iterator-stream.mjs
import fs from "node:fs";
import readline from "node:readline";

export async function countMatchingLines(filePath, keyword) {
  const fileStream = fs.createReadStream(filePath, { encoding: "utf8" });
  const rl = readline.createInterface({ input: fileStream, crlfDelay: Infinity });

  let matches = 0;
  for await (const line of rl) {
    if (line.includes(keyword)) matches++;
  }
  return matches;
}

```

---

