# Question 87: Does await always yield, even when the awaited value is not a pending Promise

### Question 87: Does `await` always yield, even when the awaited value is not a pending Promise?

- **Category:** Code Output | **Level:** Advanced
- **Direct Answer:** Yes—`await` always suspends the enclosing `async` function and schedules its continuation as a microtask, even when awaiting a primitive literal or an already-fulfilled Promise.
- **Detailed Explanation:**
- Under ECMAScript semantics, `await expr` wraps `expr` via `PromiseResolve(expr)` and attaches a microtask reaction to resume the function body, guaranteeing consistent asynchronous timing.

- **Example:**

```javascript
async function f() {
  console.log("A");
  await 123; // Suspends `f` and queues continuation as a microtask
  console.log("B");
}

console.log("C");
f();
console.log("D");
// Output: C -> A -> D -> B
```

- **Interview Trap:** Never assume `await 123` executes synchronously inline—it always yields to the microtask queue.

---

