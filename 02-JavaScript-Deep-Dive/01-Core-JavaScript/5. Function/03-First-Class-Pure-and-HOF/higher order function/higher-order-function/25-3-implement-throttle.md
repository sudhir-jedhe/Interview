# **3. Implement **`throttle()`

## **What is throttle?**

Throttle ensures a function executes at most once during a specified time interval.

**Real-world scenario:** A user scrolls a long dashboard.

The scroll event can fire many times per second. You don't want to run expensive calculations for every event.

### **Implementation – Leading throttle**

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;

      return fn.apply(this, args);
    }
  };
}
```

### **Example**

```javascript
function handleScroll() {
  console.log("Scroll event executed");
}

const throttledScroll = throttle(handleScroll, 1000);

window.addEventListener("scroll", throttledScroll);
```

The function executes at most once per 1000 ms, while events continue arriving.

### **Execution flow**

```plaintext

Scroll event 1
      |
      v
Execute immediately
      |
Scroll event 2
      |
      v
Ignore (within 1000ms)
      |
Scroll event 3
      |
      v
Ignore (within 1000ms)
      |
1000ms interval passed
      |
      v
Next scroll event executes

```

### **Improved throttle with leading and trailing behavior**

The previous version can drop the final event. A more complete implementation supports a trailing call:

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;
  let timer;
  let lastArgs;
  let lastThis;

  function throttled(...args) {
    const now = Date.now();
    const remaining = delay - (now - lastExecution);

    lastArgs = args;
    lastThis = this;

    if (remaining <= 0) {
      clearTimeout(timer);
      timer = undefined;
      lastExecution = now;

      fn.apply(lastThis, lastArgs);
      lastArgs = lastThis = undefined;
    } else if (!timer) {
      timer = setTimeout(() => {
        lastExecution = Date.now();
        timer = undefined;

        fn.apply(lastThis, lastArgs);
        lastArgs = lastThis = undefined;
      }, remaining);
    }
  }

  throttled.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    lastExecution = 0;
    lastArgs = lastThis = undefined;
  };

  return throttled;
}
```

This version:

- Executes the first call immediately.
- Limits executions during the interval.
- Retains the latest arguments for a trailing execution.
- Provides a cancellation method.

**Complexity:** O(1) additional state and O(1) work per invocation, excluding the callback.

