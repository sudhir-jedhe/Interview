# Why can recursion become dangerous?

#### 44. Why can recursion become dangerous?

Recursion without proper base termination or tail-call optimizations accumulates stack frames in memory for every step. In deep recursive trees, this rapidly consumes Call Stack memory, leading to stack overflow crashes.

```javascript
// Unsafe deep recursion
function sumRange(n) {
  if (n <= 1) return n;
  return n + sumRange(n - 1);
}

// Fine for small numbers:
console.log(sumRange(100)); // 5050

// Crashes for deep recursive chains:
try {
  sumRange(100000);
} catch (e) {
  console.error(e.name); // RangeError: Maximum call stack size exceeded
}

```

---

