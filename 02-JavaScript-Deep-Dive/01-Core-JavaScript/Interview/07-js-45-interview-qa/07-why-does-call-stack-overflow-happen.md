# Why does call stack overflow happen?

#### 7. Why does call stack overflow happen?

The Call Stack is a fixed-size LIFO (Last In, First Out) memory structure allocated by the JavaScript runtime engine to keep track of active function execution contexts.

When recursive function calls occur without a terminating base case, new stack frames are pushed onto the stack continuously until memory limits are exceeded, triggering a `RangeError: Maximum call stack size exceeded`.

```javascript
function recursiveCrash() {
  recursiveCrash(); // Pushes infinite stack frames without returning
}

try {
  recursiveCrash();
} catch (e) {
  console.error(e.name, e.message); 
  // RangeError: Maximum call stack size exceeded
}

```

---

### Scope, Closures & Execution Context

