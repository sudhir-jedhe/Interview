## **7. Why does call stack overflow happen?**

The call stack has limited capacity.

Every function call adds a stack frame. Excessive recursion creates too many frames.

```javascript
function infinite() {
  infinite();
}

infinite();
```

Eventually:

```plaintext
RangeError: Maximum call stack size exceeded
```

An iterative solution avoids recursive stack growth:

```javascript
function countdown(n) {
  while (n > 0) {
    console.log(n);
    n--;
  }
}
```

# **2. Closures and Scope**

