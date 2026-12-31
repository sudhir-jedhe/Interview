# Define what a closure is and describe its uses and advantages.

### 6. **Define what a closure is and describe its uses and advantages.**

A **closure** is a function that retains access to its lexical scope, even after the outer function has finished executing. It allows functions to "remember" their surrounding environment, which is useful for data encapsulation, function factories, and maintaining state.

**Example:**

```javascript
function outer() {
  let counter = 0;
  return function inner() {
    counter++;
    console.log(counter);
  };
}

const increment = outer();
increment(); // 1
increment(); // 2
```

---

