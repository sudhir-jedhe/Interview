# Question 33: What is a closure in JavaScript, and why can an inner function access variabl

### Question 33: What is a closure in JavaScript, and why can an inner function access variables after the outer function returns?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** A closure is a function bundled with a live reference to its surrounding lexical environment, allowing it to read and mutate outer variables even after the outer function has finished executing.
- **Detailed Explanation:**
- JavaScript uses lexical scoping: a function's accessible variables are determined by where it is written in source code, not where it is called.
- Because the returned inner function still holds a reference to the outer function's lexical environment record, the garbage collector does not reclaim those referenced bindings when the outer call frame pops off the stack.
- **Common Use Cases:** Data privacy/encapsulation, function factories, memoization caches, and event/async callbacks.

- **Example:**

```javascript
function createCounter() {
  let count = 0; // Private binding kept alive by closure
  return () => ++count;
}

const counter = createCounter();
console.log(counter()); // 1
console.log(counter()); // 2
```

- **Interview Depth:** Closures capture **live bindings**, not static snapshots—if the outer variable changes, the closure observes the updated value.

---

