# How do you explain Closure?

### 2. How do you explain Closure?

A **closure** is created whenever a function retains access to variables from its parent (lexical) scope, even after that parent function has finished executing and returned.

In memory terms: JavaScript functions hold an internal reference (`[[Environment]]`) to their outer lexical environment. Because the inner function still points to those outer variables, the garbage collector does not destroy the parent's variable record.

```javascript
function createCounter(initialValue) {
  let count = initialValue; // Kept alive in heap memory by closure

  return {
    increment() { return ++count; },
    get() { return count; }
  };
}

const counter = createCounter(0);
console.log(counter.increment()); // 1
console.log(counter.get());       // 1

```

* **Primary Use Cases:** Data privacy/encapsulation, partial application/currying, event handlers holding component state, and memoization caches.

---

