## **45. Why do synchronous loops block rendering?**

Because JavaScript runs synchronous code to completion before the browser can process another task or get a rendering opportunity.

Example:

```javascript
function processLargeArray() {
  for (let i = 0; i < 1000000000; i++) {
    // Heavy calculation
  }
}
```

React cannot make the browser paint while this synchronous function occupies the main thread.

Solutions:

**Option 1: Chunk processing**

```javascript
function processInChunks(items) {
  let index = 0;

  function run() {
    const end = Math.min(index + 500, items.length);

    while (index < end) {
      processItem(items[index]);
      index++;
    }

    if (index < items.length) {
      setTimeout(run, 0);
    }
  }

  run();
}
```

**Option 2: Web Worker**

Move CPU-heavy calculations away from the main thread.

**Option 3: Virtualization**

Render only visible list items instead of thousands of DOM nodes.

# **Quick revision – 45 concepts**

| Topic | Key concept to remember                                   |
| ----- | --------------------------------------------------------- |
| 1–7   | Single-threaded execution, event loop, queues, call stack |
| 8–16  | Closures, lexical scope, hoisting, `this`, functions      |
| 17–20 | Prototype chain, arrays, sparse arrays                    |
| 21–25 | Cloning, references, mutation, immutability               |
| 26–31 | Garbage collection, memory leaks, debounce, throttle      |
| 32–36 | Promises, async/await, races, generators                  |
| 37–42 | Optional chaining, destructuring, coercion, precision     |
| 43–45 | Freeze, recursion, main-thread blocking                   |

# **Test your understanding**

Try these senior-level output questions before revealing the answers.

**JavaScript output challenge**

**Question 1**

What is the output?

console.log('A');\
setTimeout(() => console.log('B'), 0);\
Promise.resolve().then(() => console.log('C'));\
console.log('D');

Correct output

**A, D, C, B**

Synchronous statements run first, then microtasks, then the timer task.

Hide answer

**Question 2**

What is the output?

let a = { value: 10 };\
let b = a;\
b.value = 20;\
console.log(a.value);

Correct output

**20**

Both variables reference the same object.

Hide answer

**Question 3**

What is the output?

console.log(typeof NaN);\
console.log(NaN === NaN);

Correct output

**number, false**

NaN is a special numeric value and is not equal to itself under strict equality.

Hide answer

**Question 4**

What is the output?

for (var i = 0; i < 3; i++) {\
  setTimeout(() => console.log(i), 0);\
}

Correct output

**3, 3, 3**

var is function-scoped. All callbacks reference the same final i binding.

Hide answer

**Question 5**

What is the output?

const obj = Object.freeze({ nested: { x: 1 } });\
obj.nested.x = 5;\
console.log(obj.nested.x);

Correct output

**5**

Object.freeze is shallow; the nested object remains mutable.

Hide answer

**My recommendation for senior React interviews:** Give extra study time to questions 1–7, 8–10, 23–29, and 32–35. These concepts frequently appear in real production debugging scenarios involving React rendering, stale state, API races, memory leaks, and application performance.

# **React Performance & Rendering Internals – 45 Why-Based Interview Questions**

These are senior React developer interview questions. The important thing is to understand what happens internally, why performance problems occur, and how to solve them in real applications.

We'll use practical examples from a restaurant application, including restaurant listings, cart updates, search, and live order tracking.

# **1. React Rendering and Reconciliation**

