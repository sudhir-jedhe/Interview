# Why do microtasks execute before macrotasks?

## **3. Why do microtasks execute before macrotasks?**

Microtasks are designed for promptly continuing asynchronous work after the current JavaScript execution completes.

Examples:

- Promise `.then()`.
- `catch()`.
- `finally()`.
- `queueMicrotask()`.

After a task completes, the runtime normally drains the microtask queue before proceeding to another task or rendering opportunity.

```javascript
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

Output:

```plaintext
A
D
C
B
```

**Important:** A continuously replenished microtask queue can delay rendering and other tasks.

