# Question 93: What is the difference between cloning and transferring data when communicati

### Question 93: What is the difference between cloning and transferring data when communicating with a Web Worker?

- **Category:** Comparison | **Level:** Advanced
- **Direct Answer:** By default, `postMessage(data)` **structured-clones** `data` so both threads keep independent copies; passing **Transferable** objects (like `ArrayBuffer`) in the transfer list moves memory ownership in $O(1)$ zero-copy time, detaching the buffer from the sender.
- **Detailed Explanation:**
- Cloning a 100 MB `ArrayBuffer` duplicates memory and incurs serialization overhead.
- Transferring `[buffer]` hands the underlying memory pointer to the worker immediately; accessing `buffer.byteLength` on the sender afterward yields `0` (detached).

- **Example:**

```javascript
const buffer = new ArrayBuffer(1024 * 1024 * 50); // 50 MB
// Zero-copy ownership transfer:
worker.postMessage({ buffer }, [buffer]);
console.log(buffer.byteLength); // 0 (detached in sender)
```

- **Important Distinction:** Transferring moves exclusive ownership without copying; true simultaneous multi-threaded memory access requires `SharedArrayBuffer`.

---

