# **4. Implement **`once()`

## **What is once?**

A `once()` HOF executes the original function only on its first invocation.

**Real-world scenario:** Initialize an application configuration or register a global event listener only once.

### **Implementation**

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }

    return result;
  };
}
```

### **Example**

```javascript
function initializeApp() {
  console.log("Application initialized");

  return "Success";
}

const initializeOnce = once(initializeApp);

console.log(initializeOnce());
console.log(initializeOnce());
console.log(initializeOnce());
```

Output:

```plaintext
Application initialized
Success
Success
Success
```

The original function executes only once.

### **Execution flow**

```plaintext

First invocation
      |
      v
called = false?
      |
      v
Execute original function
      |
      v
called = true
      |
      v
Store result
      |
      v
Subsequent calls
      |
      v
Return cached result

```

### **Senior-level: Async once with concurrent Promise sharing**

```javascript
function onceAsync(fn) {
  let promise;

  return function (...args) {
    if (!promise) {
      promise = Promise.resolve().then(() =>
        fn.apply(this, args)
      );
    }

    return promise;
  };
}
```

Example:

```javascript
let count = 0;

async function initialize() {
  count++;

  await new Promise(resolve => setTimeout(resolve, 1000));

  return "Initialized";
}

const initializeAppOnce = onceAsync(initialize);

Promise.all([
  initializeAppOnce(),
  initializeAppOnce(),
  initializeAppOnce()
]).then(results => {
  console.log(results);
  console.log("Execution count:", count);
});
```

Output:

```plaintext
["Initialized", "Initialized", "Initialized"]
Execution count: 1
```

All callers share the same Promise.

