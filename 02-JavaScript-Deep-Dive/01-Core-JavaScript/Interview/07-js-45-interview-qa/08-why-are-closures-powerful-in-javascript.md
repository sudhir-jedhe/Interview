# Why are closures powerful in JavaScript?

#### 8. Why are closures powerful in JavaScript?

A closure is a function bundled together with references to its outer lexical environment. This allows inner functions to maintain access to outer variables even after the outer function has executed and its call stack frame has been destroyed.

Closures enable **data privacy/encapsulation**, **factory functions**, **currying**, and **state preservation** in asynchronous callbacks.

```javascript
function createCounter() {
  let count = 0; // Private variable encapsulated inside closure

  return {
    increment() { count++; return count; },
    decrement() { count--; return count; },
    getValue() { return count; }
  };
}

const counter = createCounter();
console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.count);       // undefined (Cannot be tampered with directly!)

```

---

