# Approach 2: Preserve this context

### **Approach 2: Preserve **`this`** context**

The original solution uses:

```javascript
return fn(...args);
```

This does not preserve the wrapper's calling context as the original function's `this`.

Use `.apply()` when the original function depends on its calling context:

```javascript
function once(fn) {
  let called = false;

  return function(...args) {
    if (called) {
      return undefined;
    }

    called = true;

    return fn.apply(this, args);
  };
}
```

Example:

```javascript
const user = {
  name: "Sudhir",

  getName: function() {
    return this.name;
  }
};

user.getNameOnce = once(user.getName);

console.log(user.getNameOnce()); // Sudhir
console.log(user.getNameOnce()); // undefined
```

Here, `.apply(this, args)` ensures that `this` refers to `user` when called as `user.getNameOnce()`.

## **5. Important interview concepts**

| Concept               | Explanation                                                        |
| --------------------- | ------------------------------------------------------------------ |
| Higher-Order Function | `once()` accepts a function and returns another function.          |
| Closure               | The returned function remembers `called` and `fn`.                 |
| Rest Parameters       | `...args` collects any number of arguments.                        |
| Spread Syntax         | `fn(...args)` forwards collected arguments.                        |
| Function Wrapper      | The returned function controls execution of the original function. |
| State Management      | The `called` flag tracks whether execution has happened.           |
| `this` Binding        | `.apply(this, args)` preserves the wrapper's invocation context.   |

## **6. Real-world use cases**

**1. Initialize an application only once**

```javascript
const initializeApp = once(() => {
  console.log("Application initialized");
});

initializeApp();
initializeApp();
```

**2. Prevent duplicate event registration**

```javascript
const registerEvents = once(() => {
  document.addEventListener("click", () => {
    console.log("Clicked");
  });
});

registerEvents();
registerEvents();
```

**3. Execute one-time configuration**

```javascript
const configureApplication = once((config) => {
  console.log("Configuration applied:", config);
});

configureApplication({ theme: "dark" });
configureApplication({ theme: "light" });
```

**Note:** These examples demonstrate the pattern. In production, one-time initialization may also need error recovery, lifecycle management, or explicit reset functionality.

## **7. Important senior-level edge cases**

| Scenario                                                     | Expected behavior                                                    |
| ------------------------------------------------------------ | -------------------------------------------------------------------- |
| Original function returns `0`                                | First call returns `0`.                                              |
| Original function returns `null`                             | First call returns `null`.                                           |
| Original function returns `undefined`                        | First call returns `undefined`.                                      |
| Original function throws an error                            | It must not execute again if the once policy is strict.              |
| Original function is async                                   | First call returns its Promise; subsequent calls return `undefined`. |
| Original function is recursively invoked through the wrapper | The second invocation is blocked.                                    |
| Multiple wrappers around the same function                   | Each wrapper maintains independent closure state.                    |

### **Important: What if the original function throws?**

Consider:

```javascript
function once(fn) {
  let called = false;

  return function(...args) {
    if (called) return undefined;

    called = true;

    return fn(...args);
  };
}

const test = once(() => {
  throw new Error("Something went wrong");
});

test(); // Throws error

test(); // undefined
```

The function is still considered called, even though it failed.

This is because the flag was updated before executing the original function.

### **What if the original function is asynchronous?**

```javascript
const initialize = once(async () => {
  console.log("Initializing...");

  return "Success";
});

const first = initialize();
const second = initialize();

console.log(first);  // Promise
console.log(second); // undefined
```

Notice that the second invocation does not return the first Promise.

If the requirement changes to **return the same result or Promise on every call**, use a cached result:

```javascript
function once(fn) {
  let called = false;
  let result;

  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }

    return result;
  };
}
```

This is a different behavior from LeetCode #2666.

## **8. Interview practice**

**Senior JavaScript interview questions**

7/7 reviewed

**1. What is the difference between once() and memoization?**

once() allows only the first execution, regardless of arguments. Memoization caches results based on inputs and may execute again for different inputs.

Hide answer

**2. Why is closure required?**

The returned function needs to preserve the called flag between invocations.

Hide answer

**3. Why set called = true before executing fn?**

To prevent repeated execution if fn throws or recursively invokes the wrapper.

Hide answer

**4. Can we implement once() without a boolean variable?**

Yes. We can use a function reference as the state and set it to null before invoking the original function.

Hide answer

**5. What happens if we create two wrappers using the same function?**

Each wrapper gets its own closure and can execute the original function once. The once restriction applies per wrapper, not globally to the original function.

Hide answer

**6. How would you modify once() to return the cached result on every call?**

Store the first result in a closure variable and return it on every subsequent invocation.

Hide answer

**7. How would you make once() support asynchronous initialization?**

Cache the first Promise and return that same Promise to every caller. This also allows callers to await the same initialization operation.

Hide answer

## **9. Final interview takeaway**

The most important implementation is:

```javascript
function once(fn) {
  let called = false;

  return function(...args) {
    if (called) return undefined;

    called = true;

    return fn.apply(this, args);
  };
}
```

Remember these four concepts:

1. **HOF:** Accepts and returns functions.
2. **Closure:** Preserves the execution flag.
3. **Rest parameters:** Supports any number of arguments.
4. **Execution control:** Ensures the original function executes at most once per wrapper.

**Senior-level distinction:** The LeetCode requirement is to return `undefined` on subsequent calls. Returning a cached result or Promise is a different, often useful real-world variation.

Exactly. There are **two different implementations**, depending on the requirement.

### **1. LeetCode #2666 – Execute once, then return **`undefined`

```javascript
function once(fn) {
  let called = false;

  return function(...args) {
    if (called) {
      return undefined;
    }

    called = true;

    return fn.apply(this, args);
  };
}
```

<details><summary>Show Output</summary>


```javascript
const add = once((a, b) => a + b);

console.log(add(2, 3)); // 5
console.log(add(4, 5)); // undefined
console.log(add(6, 7)); // undefined
```


</details>

### **2. Real-world variation – Execute once and cache the result**

```javascript
function once(fn) {
  let called = false;
  let result;

  return function(...args) {
    if (!called) {
      called = true;
      result = fn.apply(this, args);
    }

    return result;
  };
}
```

<details><summary>Show Output</summary>


```javascript
const add = once((a, b) => a + b);

console.log(add(2, 3)); // 5
console.log(add(4, 5)); // 5
console.log(add(6, 7)); // 5
```


</details>

### **Key difference**

| Behavior                 | LeetCode version  | Cached version    |
| ------------------------ | ----------------- | ----------------- |
| First call               | Executes function | Executes function |
| Second call              | `undefined`       | Cached result     |
| Third call               | `undefined`       | Cached result     |
| Executes original again? | No                | No                |
| Stores result?           | No                | Yes               |

**Interview tip:** Always follow the exact problem statement. For LeetCode #2666, use the first implementation. The cached-result version is a separate variation, not the required solution.
