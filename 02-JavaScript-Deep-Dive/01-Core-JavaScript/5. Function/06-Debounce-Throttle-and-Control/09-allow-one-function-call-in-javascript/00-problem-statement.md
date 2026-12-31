Here is the complete guide and solution for LeetCode #2666: **Allow One Function Call** (implementing a higher-order function that ensures a target function is executed at most once).

---

<details><summary>Show Solution</summary>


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


</details>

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

