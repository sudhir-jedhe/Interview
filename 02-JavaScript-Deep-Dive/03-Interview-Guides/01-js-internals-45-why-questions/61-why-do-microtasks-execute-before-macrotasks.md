# Why do microtasks execute before macrotasks?

## **16. Why do microtasks execute before macrotasks?**

Microtasks are processed after the current JavaScript execution completes, before the runtime proceeds to another task.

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

This ordering allows Promise continuations to execute promptly.

However, excessive microtasks can starve rendering and other tasks.

