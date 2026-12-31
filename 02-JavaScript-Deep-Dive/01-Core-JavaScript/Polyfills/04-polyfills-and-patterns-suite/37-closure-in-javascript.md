# Closure in JavaScript

### 4. **Closure in JavaScript**

A closure is a function that "remembers" the scope in which it was created, even after the outer function has finished executing.

#### Example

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

Here, the `inner()` function retains access to the `counter` variable even after `outer()` has executed, demonstrating the closure concept.

---

