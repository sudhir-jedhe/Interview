***Allow One Function Call in JavaScript.md***

Here is the complete guide and solution for LeetCode #2666: **Allow One Function Call** (implementing a higher-order function that ensures a target function is executed at most once).

---

### Solution

```javascript
/**
 * Accepts a function and returns a new function that can be called at most once.
 *
 * @param {Function} fn - The target function to wrap.
 * @return {Function} A wrapped function that executes fn on first call and returns undefined on subsequent calls.
 */
var once = function(fn) {
  let called = false;
  let result;

  return function(...args) {
    if (!called) {
      called = true;
      result = fn(...args);
      return result;
    }
    return undefined;
  };
};

```

---

### Alternative Implementation Approaches

#### 1. Nullifying the Reference (Garbage Collection Friendly)

Instead of keeping a boolean flag and cached result, nullify the function reference after execution to free up memory:

```javascript
var once = function(fn) {
  return function(...args) {
    if (fn) {
      const result = fn(...args);
      fn = null; // Mark as called and free reference
      return result;
    }
    return undefined;
  };
};

```

#### 2. Preserving `this` Context

If the wrapped function relies on object context (`this`), bind the invocation explicitly using `.apply()` or `.call()`:

```javascript
var once = function(fn) {
  let called = false;

  return function(...args) {
    if (!called) {
      called = true;
      return fn.apply(this, args);
    }
    return undefined;
  };
};

```

---

### Usage Examples

#### Example 1: Basic Addition Function

```javascript
const fn = (a, b, c) => a + b + c;
const onceFn = once(fn);

console.log(onceFn(1, 2, 3)); // Output: 6
console.log(onceFn(2, 3, 6)); // Output: undefined
console.log(onceFn(4, 5, 6)); // Output: undefined

```

#### Example 2: Multiplication Function

```javascript
const fn = (a, b) => a * b;
const onceFn = once(fn);

console.log(onceFn(5, 7)); // Output: 35
console.log(onceFn(10, 10)); // Output: undefined

```

---

### Key Takeaways

1. **Closure State Preservation:** The outer variable (`called` or `fn`) lives inside a closure retained by the returned inner function.
2. **Rest Parameter (`...args`):** Using spread/rest syntax ensures the wrapped function forwards all incoming arguments dynamically regardless of arity.

******************

# **Allow One Function Call in JavaScript – LeetCode #2666**

This problem tests your understanding of **Higher-Order Functions (HOF), Closures, Rest Parameters, Function Wrapping, and Execution Control**.

The requirement is simple:

> Create a function `once(fn)` that returns another function. The original function must execute only on its first invocation. All subsequent invocations must return `undefined`.

## **1. Understand the problem**

Consider this function:

```javascript
const sum = (a, b, c) => a + b + c;

const onceSum = once(sum);

console.log(onceSum(1, 2, 3)); // 6
console.log(onceSum(4, 5, 6)); // undefined
console.log(onceSum(7, 8, 9)); // undefined
```

Even though we call `onceSum()` three times, the original `sum()` function executes only once.

## **2. Main solution – Using closure**

```javascript
var once = function(fn) {
  let called = false;

  return function(...args) {
    if (!called) {
      called = true;
      return fn(...args);
    }

    return undefined;
  };
};
```

### **Step-by-step explanation**

**Step 1: Create a flag**

```javascript
let called = false;
```

Initially, the function has not been executed.

**Step 2: Return another function**

```javascript
return function(...args) {
```

This makes `once()` a higher-order function because it returns another function.

**Step 3: Check whether the function was already called**

```javascript
if (!called) {
```

If `called` is false, execution is allowed.

**Step 4: Update the flag**

```javascript
called = true;
```

We update the flag before executing `fn`.

This is important because if `fn` throws an error or recursively invokes the wrapper, the original function should still not execute again.

**Step 5: Execute the original function**

```javascript
return fn(...args);
```

The arguments are forwarded to the original function, and its return value is returned to the caller.

**Step 6: Block subsequent calls**

```javascript
return undefined;
```

Once `called` becomes true, subsequent calls cannot execute the original function.

## **3. How does closure work here?**

A closure allows the returned function to remember variables from its outer function even after the outer function has completed execution.

Consider:

```javascript
const once = function(fn) {
  let called = false;

  return function(...args) {
    console.log(called);

    if (!called) {
      called = true;
      return fn(...args);
    }

    return undefined;
  };
};

const test = once(() => "Hello");

test(); // false → "Hello"
test(); // true  → undefined
test(); // true  → undefined
```

The returned function remembers the `called` variable.

**Closure memory visualization**

**Outer function: once()**

Creates variables retained by the returned function.

`fn`

Original function

`called`

false → true

Returns a function with access to outer variables

**Inner function: returned wrapper**

- First call: executes `fn`.
- Second call: returns `undefined`.
- Third call: returns `undefined`.

## **4. Alternative implementations**

### **Approach 1: Nullifying the function reference**

```javascript
function once(fn) {
  return function(...args) {
    if (fn) {
      const result = fn(...args);
      fn = null;
      return result;
    }

    return undefined;
  };
}
```

This uses the function reference itself as the execution flag.

**Important correction:** This approach has a problem.

If `fn()` throws an exception, `fn = null` is never executed. A subsequent call can execute the original function again.

A safer version is:

```javascript
function once(fn) {
  return function(...args) {
    if (fn === null) {
      return undefined;
    }

    const originalFn = fn;
    fn = null;

    return originalFn.apply(this, args);
  };
}
```

This marks the function as consumed before execution.

### **Approach 2: Preserve&#x20;**`this`**&#x20;context**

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

### **1. LeetCode #2666 – Execute once, then return&#x20;**`undefined`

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

**Output:**

```javascript
const add = once((a, b) => a + b);

console.log(add(2, 3)); // 5
console.log(add(4, 5)); // undefined
console.log(add(6, 7)); // undefined
```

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

**Output:**

```javascript
const add = once((a, b) => a + b);

console.log(add(2, 3)); // 5
console.log(add(4, 5)); // 5
console.log(add(6, 7)); // 5
```

### **Key difference**

| Behavior                 | LeetCode version  | Cached version    |
| ------------------------ | ----------------- | ----------------- |
| First call               | Executes function | Executes function |
| Second call              | `undefined`       | Cached result     |
| Third call               | `undefined`       | Cached result     |
| Executes original again? | No                | No                |
| Stores result?           | No                | Yes               |

**Interview tip:** Always follow the exact problem statement. For LeetCode #2666, use the first implementation. The cached-result version is a separate variation, not the required solution.
