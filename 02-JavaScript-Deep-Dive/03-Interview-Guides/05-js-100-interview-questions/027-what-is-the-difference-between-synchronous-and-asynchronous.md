# Question 27: What is the difference between synchronous and asynchronous JavaScript?

### Question 27: What is the difference between synchronous and asynchronous JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** Synchronous code executes sequentially line by line on the call stack, blocking subsequent statements until finished; asynchronous code initiates long-running work now and schedules its completion handler to run later without freezing the main thread.
- **Detailed Explanation:**
- JavaScript executes one call stack frame at a time on its main thread.
- Host environments (browsers/Node.js) handle timers, network I/O, and file reads outside the JS stack and enqueue callbacks/Promise reactions into the event loop once complete.

- **Example:**

```javascript
console.log("1: Start");
setTimeout(() => console.log("2: Async timer done"), 0);
console.log("3: End");
// Output: 1: Start -> 3: End -> 2: Async timer done
```

- **Important Nuance:** Asynchronous execution is not synonymous with multi-threaded JavaScript execution—it is non-blocking coordination managed by the host and event loop.

---

