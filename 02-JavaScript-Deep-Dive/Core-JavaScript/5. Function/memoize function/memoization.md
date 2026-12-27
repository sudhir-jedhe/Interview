***memoization.md***

The provided code showcases three different approaches to implementing **memoization** in JavaScript, a technique used to improve the performance of functions by caching their results. Below is an explanation of each method, its features, and potential use cases:

---

### **1. Basic Closure-Based Memoization**

#### Code

```javascript
const memoizAddition = () => {
  let cache = {};
  return (value) => {
    if (value in cache) {
      console.log("Fetching from cache");
      return cache[value];
    } else {
      console.log("Calculating result");
      let result = value + 20;
      cache[value] = result;
      return result;
    }
  };
};

const addition = memoizAddition();
console.log(addition(20)); // Output: 40 (calculated)
console.log(addition(20)); // Output: 40 (cached)
```

#### Features

- **Simple and Straightforward**: A closure maintains a `cache` object.
- **Keyed by Input Values**: Cache uses the input value as the key.
- **No Cache Clearing**: Cache grows indefinitely, which could cause memory issues for functions with many unique inputs.

#### Use Case

- Quick and simple caching for functions with single primitive inputs.

---

### **2. Advanced Memoization Using `Map`**

#### Code

```javascript
const memoize = fn => {
  const cache = new Map();
  const cached = function (val) {
    return cache.has(val)
      ? cache.get(val)
      : cache.set(val, fn.call(this, val)) && cache.get(val);
  };
  cached.cache = cache;
  return cached;
};

const anagrams = str => {
  if (str.length <= 2) return str.length === 2 ? [str, str[1] + str[0]] : [str];
  return str
    .split('')
    .reduce(
      (acc, letter, i) =>
        acc.concat(
          anagrams(str.slice(0, i) + str.slice(i + 1)).map(val => letter + val)
        ),
      []
    );
};

const anagramsCached = memoize(anagrams);
anagramsCached('javascript'); // Slow for first call
anagramsCached('javascript'); // Virtually instant due to caching
```

#### Features

- **Uses `Map` for Cache**: `Map` is more efficient than objects for caching and allows any value (e.g., objects) as keys.
- **Reusable Memoize Function**: Can memoize any single-argument function.
- **Attaches Cache to Function**: Cache is exposed for inspection or clearing.

#### Use Case

- Caching computationally intensive functions like `anagrams` with a single argument.

---

### **3. Memoization Using Proxies**

#### Code

```javascript
const memoize = fn =>
  new Proxy(fn, {
    cache: new Map(),
    apply(target, thisArg, argsList) {
      let cacheKey = argsList.toString();
      if (!this.cache.has(cacheKey)) {
        this.cache.set(cacheKey, target.apply(thisArg, argsList));
      }
      return this.cache.get(cacheKey);
    },
  });

const fibonacci = n => (n <= 1 ? 1 : fibonacci(n - 1) + fibonacci(n - 2));
const memoizedFibonacci = memoize(fibonacci);

for (let i = 0; i < 100; i++) fibonacci(30); // ~5000ms
for (let i = 0; i < 100; i++) memoizedFibonacci(30); // ~50ms
```

#### Features

- **Uses `Proxy`**: Leverages the `apply` trap to intercept function calls.
- **Supports Multiple Arguments**: Arguments are serialized into a string key.
- **Elegant and Reusable**: Memoizes functions with minimal boilerplate.

#### Use Case

- General-purpose memoization for functions with multiple arguments or varying inputs.

---

### **Comparative Analysis**

| Feature            | Closure-Based      | `Map`-Based   | Proxy-Based   |
| ------------------ | ------------------ | ------------- | ------------- |
| Simplicity         | High               | Medium        | Low           |
| Cache Efficiency   | Medium (Object)    | High (`Map`)  | High (`Map`)  |
| Multiple Arguments | No                 | Limited       | Yes           |
| Reusability        | Low (Specific Use) | Medium        | High          |
| Memory Management  | None (Manual)      | None (Manual) | None (Manual) |

---

### **Best Practices for Memoization**

1. **Clear Cache for Large Inputs**: Implement a cache eviction strategy (e.g., LRU) if the function handles many unique inputs.
2. **Avoid Overhead for Lightweight Functions**: Use memoization only for functions where computation time is significant.
3. **Test with Edge Cases**: Ensure correctness for recursive or complex input structures.
4. **Serialize Keys Properly**: When handling objects or multiple arguments, serialize keys carefully to avoid collisions.

---

### **Conclusion**

- **Closure-Based**: Good for simple cases.
- **Map-Based**: Versatile and efficient.
- **Proxy-Based**: Powerful, elegant, and suitable for complex functions.

# Memoization in JavaScript & React (Interview Perspective)

Memoization is a **performance optimization technique** where the result of an expensive function call is cached and reused when the same inputs occur again.

The interview evaluations found in your organisation's knowledge base describe `useMemo` as caching expensive computations and returning the cached result when dependencies have not changed, while `React.memo` prevents unnecessary child component re-renders when props remain unchanged. [\[AI_Intevie...d_00003240 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Tushar%20Rathod_00003240.pdf?web=1), [\[Chowshan C...Evaluation \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/BFSI-SLF%20AI-interview%20reports/CBA/Chowshan%20Chowtapalli_00002666_AI_Inteview_Evaluation.pdf?web=1)

***

# 1. What is Memoization?

Without memoization:

```javascript
calculate(5);
calculate(5);
calculate(5);
```

```text
Calculation happens 3 times
```

With memoization:

```javascript
calculate(5);
calculate(5);
calculate(5);
```

```text
Calculation happens once
Cached result returned
```

***

# JavaScript Memoization Example

## Without Memoization

```javascript
function square(num) {

  console.log("Computing...");

  return num * num;
}

square(5);
square(5);
```

Output:

```text
Computing...
Computing...
```

***

## With Memoization

```javascript
function memoize(fn) {

  const cache = {};

  return function(num) {

    if (cache[num]) {

      console.log(
        "From Cache"
      );

      return cache[num];
    }

    console.log(
      "Calculating"
    );

    const result =
      fn(num);

    cache[num] = result;

    return result;
  };
}

const square =
  memoize(num =>
    num * num
  );

square(5);
square(5);
square(5);
```

Output:

```text
Calculating
From Cache
From Cache
```

***

# Fibonacci Interview Question

Without memoization:

```javascript
function fib(n) {

  if (n <= 1)
    return n;

  return (
    fib(n - 1) +
    fib(n - 2)
  );
}
```

Complexity:

```text
O(2^n)
```

***

## Memoized Fibonacci

```javascript
function memoFib() {

  const cache = {};

  return function fib(n) {

    if (n in cache) {
      return cache[n];
    }

    if (n <= 1)
      return n;

    cache[n] =
      fib(n - 1) +
      fib(n - 2);

    return cache[n];
  };
}

const fib =
  memoFib();

console.log(
  fib(40)
);
```

Complexity:

```text
O(n)
```

***

# Memoization in React

React commonly uses:

```text
✅ useMemo
✅ useCallback
✅ React.memo
```

for memoization-based optimizations. This aligns with interview discussions recorded in internal evaluation files. [\[AI_Intevie...d_00003240 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Tushar%20Rathod_00003240.pdf?web=1), [\[AI_Intevie...a_00003253 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Ankita%20Malviya_00003253.pdf?web=1)

***

# React `useMemo`

## Without useMemo

```jsx
function App() {

  const [count,
         setCount] =
    useState(0);

  const [text,
         setText] =
    useState("");

  const expensiveValue =
    expensiveFunction(
      count
    );

  return (
    <>
      <input
        onChange={
          e =>
            setText(
              e.target.value
            )
        }
      />

      <p>
        {expensiveValue}
      </p>
    </>
  );
}
```

Problem:

```text
Typing in input
↓
expensiveFunction runs again
```

***

## With useMemo

```jsx
const expensiveValue =
  useMemo(() => {

    return expensiveFunction(
      count
    );

  }, [count]);
```

Now:

```text
Input changes
❌ No recalculation

Count changes
✅ Recalculate
```

***

# React.memo

Used for components.

According to interview evaluations, `React.memo` is typically applied to child components to avoid re-rendering when props have not changed. [\[AI_Intevie...d_00003240 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Tushar%20Rathod_00003240.pdf?web=1)

```jsx
const UserCard =
  React.memo(
    ({ user }) => {

      console.log(
        "Rendered"
      );

      return (
        <div>
          {user.name}
        </div>
      );
    }
  );
```

If parent renders but:

```javascript
user prop unchanged
```

then:

```text
UserCard won't re-render
```

***

# useCallback

Memoizes functions.

### Without useCallback

```jsx
function Parent() {

  const handleClick =
    () => {};

  return (
    <Child
      onClick={
        handleClick
      }
    />
  );
}
```

Every render:

```text
New Function Created
```

***

### With useCallback

```jsx
const handleClick =
  useCallback(() => {

  }, []);
```

Same function reference:

```text
Improves React.memo effectiveness
```

***

# When to Use Memoization?

✅ Expensive calculations

```javascript
Sorting
Filtering
Aggregation
Large Lists
```

✅ Derived state

```javascript
Cart Total
Tax Calculation
Statistics
```

✅ Prevent unnecessary re-renders

```javascript
React.memo
useMemo
useCallback
```

***

# When NOT to Use Memoization?

Don't use it everywhere.

Bad:

```jsx
const value =
  useMemo(
    () => count + 1,
    [count]
  );
```

Reason:

```text
Calculation is cheap
useMemo overhead > benefit
```

***

# Most Asked Memoization Interview Questions

### What is memoization?

> Caching function results to avoid recomputation for the same inputs.

***

### Difference between `useMemo` and `useCallback`?

| useMemo        | useCallback       |
| -------------- | ----------------- |
| Memoizes value | Memoizes function |
| Returns result | Returns function  |

**useMemo**

```jsx
const total =
  useMemo(
    () => calculate(),
    []
  );
```

**useCallback**

```jsx
const handler =
  useCallback(
    () => {},
    []
  );
```

***

### Difference between `React.memo` and `useMemo`?

| React.memo         | useMemo                |
| ------------------ | ---------------------- |
| Component level    | Value level            |
| Prevents re-render | Prevents recalculation |

***

### Does `useMemo` guarantee no recalculation?

❌ No

React may discard cache when necessary.

It's a performance optimisation, not a correctness mechanism.

***

### Real-world example?

For a product grid:

```javascript
5000 products
↓
filter
↓
sort
↓
search
```

Memoize:

```javascript
filteredProducts
```

using:

```javascript
useMemo()
```

to avoid recomputing on unrelated state changes.

***

# Senior React Interview Answer

> Memoization is a performance optimisation technique that caches computed results and returns the cached value when the same inputs are provided again. In JavaScript it is commonly implemented using closures and cache objects. In React, memoization is achieved using `useMemo` for expensive computations, `useCallback` for function references, and `React.memo` for component rendering optimisation. Memoization should be used selectively for expensive calculations and unnecessary re-renders, not for every value in the application. [\[AI_Intevie...d_00003240 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Tushar%20Rathod_00003240.pdf?web=1), [\[AI_Intevie...a_00003253 \| PDF\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/ResponsiveAssets/SLF/SLF%20AI-interview%20reports/HLS-SLF%20AI-interview%20reports/Myriad/AI_Inteview_Evaluation_Ankita%20Malviya_00003253.pdf?web=1)

For a **Senior React Developer interview**, this is one of the most frequently asked performance topics.

The interview evaluations in your organisation's knowledge base describe:

- **`React.memo`** as preventing child component re-renders when props have not changed.
- **`useMemo`** as caching expensive computations and recalculating only when dependencies change.
- **`useCallback`** as being used alongside memoization to reduce unnecessary re-renders. [\[ManviShahResume 6 \| PDF\]](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ManviShahResume%206.pdf?web=1), [\[ManviShahResume \| PDF\]](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/Shared%20Documents/General/ManviShahResume.pdf?web=1)

***

# 1. useMemo vs useCallback

Many candidates confuse these.

## useMemo

Memoizes a **value**.

```jsx
const value = useMemo(
  () => expensiveCalculation(data),
  [data]
);
```

Returns:

```text
Cached Result
```

***

## useCallback

Memoizes a **function**.

```jsx
const handleClick =
  useCallback(() => {

    console.log("Clicked");

  }, []);
```

Returns:

```text
Cached Function Reference
```

***

# Quick Comparison

| Feature  | useMemo                | useCallback          |
| -------- | ---------------------- | -------------------- |
| Memoizes | Value                  | Function             |
| Returns  | Computed Result        | Function Reference   |
| Used For | Expensive Calculations | Event Handlers       |
| Prevents | Recalculations         | Re-created Functions |

***

# Example: useMemo

## Problem

```jsx
function App() {

  const [count, setCount] =
    useState(0);

  const [text, setText] =
    useState("");

  const expensiveValue =
    expensiveCalculation(count);

  return (
    <>
      <input
        onChange={e =>
          setText(e.target.value)
        }
      />

      <p>{expensiveValue}</p>
    </>
  );
}
```

Typing:

```text
a
ab
abc
abcd
```

causes:

```text
expensiveCalculation()
```

to run repeatedly.

***

## Solution

```jsx
const expensiveValue =
  useMemo(() => {

    return expensiveCalculation(
      count
    );

  }, [count]);
```

Now:

```text
Text Change
❌ No Recalculation

Count Change
✅ Recalculation
```

***

# Example: useCallback

## Problem

```jsx
function Parent() {

  const handleClick =
    () => {

      console.log("Clicked");

    };

  return (
    <Child
      onClick={handleClick}
    />
  );
}
```

Every render:

```text
New Function Created
```

Therefore:

```text
Child Re-renders
```

***

## Solution

```jsx
const handleClick =
  useCallback(() => {

    console.log("Clicked");

  }, []);
```

Now:

```text
Function Reference Stays Same
```

***

# 2. React.memo Example

This is one of the most common interview questions.

## Child Component

```jsx
const Child = React.memo(
  ({ onClick }) => {

    console.log(
      "Child Rendered"
    );

    return (
      <button onClick={onClick}>
        Click
      </button>
    );
  }
);
```

***

## Parent Component

### Without useCallback

```jsx
function Parent() {

  const [count,
         setCount] =
    useState(0);

  const handleClick =
    () => {};

  return (
    <>
      <button
        onClick={() =>
          setCount(
            count + 1
          )
        }
      >
        Counter
      </button>

      <Child
        onClick={handleClick}
      />
    </>
  );
}
```

Every click:

```text
Parent Render
↓
New handleClick
↓
Child Render
```

***

### Optimized

```jsx
function Parent() {

  const [count,
         setCount] =
    useState(0);

  const handleClick =
    useCallback(() => {

    }, []);

  return (
    <>
      <button
        onClick={() =>
          setCount(
            count + 1
          )
        }
      >
        Counter
      </button>

      <Child
        onClick={handleClick}
      />
    </>
  );
}
```

Now:

```text
Parent Render
↓
Same Function Reference
↓
React.memo Skip Render
```

Result:

```text
Better Performance ✅
```

This optimisation approach is consistent with the React performance practices described in the interview evaluation material. [\[ManviShahResume 6 \| PDF\]](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ManviShahResume%206.pdf?web=1), [\[ManviShahResume \| PDF\]](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/Shared%20Documents/General/ManviShahResume.pdf?web=1)

***

# 3. Common Memoization Interview Questions

### Q1. What is Memoization?

**Answer**

```text
Caching previously computed results
to avoid unnecessary recalculation.
```

***

### Q2. Difference Between useMemo and useCallback?

**Answer**

```text
useMemo → Memoizes a Value

useCallback → Memoizes a Function
```

***

### Q3. Difference Between React.memo and useMemo?

**Answer**

```text
React.memo
→ Component-level memoization

useMemo
→ Value-level memoization
```

***

### Q4. Difference Between React.memo and useCallback?

**Answer**

```text
React.memo
→ Prevents Child Re-render

useCallback
→ Prevents Function Re-creation
```

***

### Q5. Can useMemo Improve Everything?

❌ No.

Bad:

```jsx
const value =
  useMemo(
    () => count + 1,
    [count]
  );
```

Reason:

```text
Calculation is cheap.
Memoization overhead > benefit.
```

***

### Q6. Real-world useMemo Example?

```text
Product Filtering
Sorting
Cart Total
Analytics Dashboard
Large Table Processing
```

***

### Q7. Real-world React.memo Example?

```text
User Card
Product Card
Navigation Menu
Large Data Table Row
Dashboard Widgets
```

***

### Q8. How to Verify Memoization Worked?

Use:

```text
React DevTools
↓
Profiler
↓
Flame Graph
```

The interview evaluations specifically mention using React DevTools Profiler and flame graphs to identify unnecessary re-renders and verify optimisation effectiveness. [\[ManviShahResume 6 \| PDF\]](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ManviShahResume%206.pdf?web=1)

***

# Senior React Interview Answer

> `useMemo` memoizes expensive computed values and recalculates them only when dependencies change. `useCallback` memoizes function references to avoid unnecessary function recreation. `React.memo` memoizes a component and prevents re-rendering when props remain unchanged. In production React applications, these techniques are used together—`React.memo` for child components, `useCallback` for event handlers, and `useMemo` for expensive calculations such as filtering, sorting, aggregation, and large dataset transformations. [\[ManviShahResume 6 \| PDF\]](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ManviShahResume%206.pdf?web=1), [\[ManviShahResume \| PDF\]](https://persistentsystems.sharepoint.com/sites/MyLifeAtPersistent731/Shared%20Documents/General/ManviShahResume.pdf?web=1)

### 19. How do you implement memoization in JavaScript?

**Memoization** is a technique to optimize performance by caching function results and returning the cached result when the same inputs are encountered.

Example:

```javascript
const memoize = (func) => {
  const cache = {};
  return (arg) => {
    if (cache[arg]) return cache[arg];
    const result = func(arg);
    cache[arg] = result;
    return result;
  };
};
```

************************

# **Memoization in JavaScript and React – Complete Interview Explanation**

Your notes cover three important areas:

1. **JavaScript memoization:** Caching function results using closures, `Map`, and `Proxy`.
2. **React memoization:** Optimizing calculations, function references, and component rendering.
3. **Interview scenarios:** Understanding when memoization helps, when it does not, and how to verify its impact.

There are some important corrections in your examples. Let's go through them.

# **1. What is memoization?**

Memoization is a performance optimization technique in which we **store the result of a function call and reuse it when the same input is provided again**.

Consider this function:

```javascript
function square(num) {
  console.log("Calculating...");
  return num * num;
}

console.log(square(5));
console.log(square(5));
console.log(square(5));
```

Output:

```plaintext
Calculating...
25
Calculating...
25
Calculating...
25
```

The function performs the calculation three times.

With memoization:

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (num) {
    if (cache.has(num)) {
      console.log("Fetching from cache");
      return cache.get(num);
    }

    console.log("Calculating");

    const result = fn.call(this, num);

    cache.set(num, result);

    return result;
  };
}

const square = memoize(num => num * num);

console.log(square(5));
console.log(square(5));
console.log(square(5));
```

Output:

```plaintext
Calculating
25
Fetching from cache
25
Fetching from cache
25
```

**Execution flow:**

**Call square(5)**

**Check cache.has(5)**

Cache hit

**Return cached result**

No calculation

Cache miss

**Execute original function**

Store and return result

The important terms:

- **Cache hit:** The input already exists in the cache.
- **Cache miss:** The input is not available, so the original function executes.
- **Cache key:** The input used to identify a stored result.
- **Cache eviction:** Removing older or less-used entries to control memory consumption.

# **2. Three JavaScript memoization approaches**

## **Approach 1: Closure-based memoization**

Your first example uses a closure to preserve the cache between function calls.

```javascript
const memoizedAddition = () => {
  const cache = {};

  return (value) => {
    if (value in cache) {
      console.log("Fetching from cache");
      return cache[value];
    }

    console.log("Calculating result");

    const result = value + 20;

    cache[value] = result;

    return result;
  };
};

const addition = memoizedAddition();

console.log(addition(20)); // 40
console.log(addition(20)); // 40
console.log(addition(30)); // 50
```

### **How does closure help?**

The returned function retains access to the `cache` variable even after `memoizedAddition()` has finished executing.

```plaintext
memoizedAddition()
       |
       | Creates cache
       |
       ↓
Returns inner function
       |
       ↓
Inner function retains cache
       |
       ↓
Cache survives between calls
```

### **Important correction**

Your original implementation uses:

```javascript
if (value in cache)
```

For a general-purpose cache, this can produce unexpected results because the `in` operator also checks inherited properties.

For example, keys such as `"constructor"` or `"toString"` can match inherited properties.

Use `Object.hasOwn()` if you choose an object cache:

```javascript
if (Object.hasOwn(cache, value)) {
  return cache[value];
}
```

Also, this approach converts property keys to strings. Therefore, numeric `5` and string `"5"` refer to the same object property.

**Best use case:** Simple caching when inputs are predictable primitive values.

## **Approach 2: Map-based memoization**

`Map` is usually a better choice for a reusable memoization utility.

Advantages:

- Supports any JavaScript value as a key.
- Does not have inherited object properties.
- Provides `.has()`, `.get()`, `.set()`, and `.clear()`.
- Can use objects and functions as keys.
- Distinguishes between numeric `5` and string `"5"`.

A cleaner implementation:

```javascript
function memoize(fn) {
  const cache = new Map();

  function memoized(...args) {
    if (cache.has(args[0])) {
      console.log("Cache hit");
      return cache.get(args[0]);
    }

    console.log("Cache miss");

    const result = fn.apply(this, args);

    cache.set(args[0], result);

    return result;
  }

  memoized.cache = cache;

  return memoized;
}

function square(num) {
  return num * num;
}

const memoizedSquare = memoize(square);

console.log(memoizedSquare(5)); // 25
console.log(memoizedSquare(5)); // 25

memoizedSquare.cache.clear();
```

### **Important limitation**

This implementation uses only `args[0]` as the cache key.

It is appropriate only for single-argument functions.

For example:

```javascript
function calculate(a, b) {
  return a + b;
}
```

These calls should be treated as different inputs:

```javascript
calculate(10, 20);
calculate(10, 30);
```

A single-argument cache would incorrectly treat them as identical.

We will solve this in the general-purpose implementation below.

## **Approach 3: Proxy-based memoization**

A `Proxy` allows us to intercept function calls through its `apply` trap.

```javascript
const memoize = (fn) => {
  const cache = new Map();

  return new Proxy(fn, {
    apply(target, thisArg, args) {
      const cacheKey = JSON.stringify(args);

      if (!cache.has(cacheKey)) {
        cache.set(
          cacheKey,
          target.apply(thisArg, args)
        );
      }

      return cache.get(cacheKey);
    }
  });
};

const add = (a, b) => a + b;

const memoizedAdd = memoize(add);

console.log(memoizedAdd(10, 20)); // 30
console.log(memoizedAdd(10, 20)); // 30
console.log(memoizedAdd(10, 30)); // 40
```

### **How does the Proxy work?**

- `target`: Original function.
- `thisArg`: The `this` value used when the function is called.
- `args`: Arguments passed to the function.
- `apply`: Intercepts function invocation.

### **Important correction: JSON.stringify is not a universally safe cache key**

Consider:

```javascript
JSON.stringify([undefined]); // "[null]"
JSON.stringify([null]);      // "[null]"
```

These different inputs produce the same cache key.

Other potential issues include:

- Circular objects cannot be serialized.
- Functions and symbols are not represented reliably.
- Object property ordering and special object types require consideration.
- Different objects with the same serialized contents may be treated as equivalent even when the original function depends on object identity.

For general-purpose memoization, a proper key strategy is necessary.

Also, your Fibonacci Proxy example has another important issue: the recursive calls inside `fibonacci` refer to the original function, not the Proxy-wrapped function. Therefore, recursive subproblems are not automatically cached.

# **3. A better general-purpose memoize function**

For a reusable interview solution, consider this implementation:

```javascript
function memoize(fn) {
  const cache = new Map();

  function memoized(...args) {
    let currentMap = cache;

    for (const arg of args) {
      if (!currentMap.has(arg)) {
        currentMap.set(arg, new Map());
      }

      currentMap = currentMap.get(arg);
    }

    if (currentMap.has("result")) {
      return currentMap.get("result");
    }

    const result = fn.apply(this, args);

    currentMap.set("result", result);

    return result;
  }

  memoized.cache = cache;

  memoized.clear = () => {
    cache.clear();
  };

  return memoized;
}

const calculate = (a, b) => {
  console.log("Calculating...");
  return a + b;
};

const memoizedCalculate = memoize(calculate);

console.log(memoizedCalculate(10, 20)); // 30
console.log(memoizedCalculate(10, 20)); // 30
console.log(memoizedCalculate(10, 30)); // 40
```

This implementation uses nested Maps to represent the complete argument list.

It distinguishes:

```javascript
memoizedCalculate(10, 20);
memoizedCalculate(10, 30);
memoizedCalculate("10", 20);
```

It also correctly caches falsy values such as `0`, `false`, `null`, and `undefined`, because it checks `.has()` rather than checking the truthiness of the cached value.

**Limitation:** This uses object identity for object arguments. Two separately created objects with identical properties are different keys.

For most interview questions, this is a good reusable implementation, but production implementations may need custom key equality, cache limits, and special handling for asynchronous functions.

# **4. Fibonacci: Memoization interview problem**

This is one of the most important practical memoization questions.

## **Without memoization**

```javascript
function fib(n) {
  if (n <= 1) {
    return n;
  }

  return fib(n - 1) + fib(n - 2);
}

console.log(fib(10)); // 55
```

The problem is repeated calculation.

For example:

```plaintext
fib(5)
 |
 |-- fib(4)
 |    |-- fib(3)
 |    |-- fib(2)
 |
 |-- fib(3)
      |-- fib(2)
      |-- fib(1)
```

`fib(3)` and `fib(2)` are calculated multiple times.

**Time complexity:** \\(O(2^n)\\) as a common upper-bound description.

**Space complexity:** \\(O(n)\\) due to the maximum recursive call stack.

## **With memoization**

```javascript
function memoFib() {
  const cache = new Map();

  function fib(n) {
    if (n <= 1) {
      return n;
    }

    if (cache.has(n)) {
      return cache.get(n);
    }

    const result = fib(n - 1) + fib(n - 2);

    cache.set(n, result);

    return result;
  }

  return fib;
}

const fib = memoFib();

console.log(fib(40)); // 102334155
```

Now each Fibonacci value is calculated only once.

| Metric            | Without memoization | With memoization |
| ----------------- | ------------------- | ---------------- |
| Time complexity   | Exponential         | O(n)             |
| Extra cache space | None                | O(n)             |
| Call stack        | O(n)                | O(n)             |

Note that the memoized implementation still has recursive calls. For very large `n`, recursion depth and JavaScript's maximum safe integer limit become relevant.

### **Alternative: Iterative Fibonacci**

```javascript
function fib(n) {
  if (n < 0) {
    throw new RangeError("n must be non-negative");
  }

  let previous = 0;
  let current = 1;

  for (let i = 0; i < n; i++) {
    [previous, current] = [
      current,
      previous + current
    ];
  }

  return previous;
}

console.log(fib(40)); // 102334155
```

This approach has \\(O(n)\\) time and \\(O(1)\\) extra space. It avoids recursion and does not need a persistent cache.

**Senior-level point:** Memoization is not always the best optimization. Sometimes an algorithmic improvement, such as replacing recursion with iteration or dynamic programming, is better.

# **5. Memoization in React**

React provides three commonly discussed memoization APIs:

Value

**useMemo**

Caches the result of a calculation between renders.

Function

**useCallback**

Caches a function reference between renders.

Component

**React.memo**

Can skip rendering a component when its props are unchanged.

## **5.1 useMemo – Memoizing a value**

Consider a product dashboard containing 5,000 products.

A user can:

- Search products.
- Filter by category.
- Sort by price.
- Filter by availability.

Suppose the user types in a separate input that does not affect the product list.

Without `useMemo`, filtering and sorting run again on every parent render.

### **Without useMemo**

```javascript
import { useState } from "react";

function ProductDashboard({ products }) {
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");

  const filteredProducts = products
    .filter(product =>
      product.name.toLowerCase().includes(
        search.toLowerCase()
      )
    )
    .sort((a, b) => a.price - b.price);

  return (
    <>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter notes"
      />

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products"
      />

      <ProductList products={filteredProducts} />
    </>
  );
}
```

Typing into the notes input causes the component to render again and repeats the filtering and sorting work.

### **With useMemo**

```javascript
import { useMemo, useState } from "react";

function ProductDashboard({ products }) {
  const [search, setSearch] = useState("");
  const [text, setText] = useState("");

  const filteredProducts = useMemo(() => {
    console.log("Filtering products");

    return products
      .filter(product =>
        product.name.toLowerCase().includes(
          search.toLowerCase()
        )
      )
      .sort((a, b) => a.price - b.price);
  }, [products, search]);

  return (
    <>
      <input
        value={text}
        onChange={e => setText(e.target.value)}
        placeholder="Enter notes"
      />

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
        placeholder="Search products"
      />

      <ProductList products={filteredProducts} />
    </>
  );
}
```

Now:

| Action                             | Recalculate products?             |
| ---------------------------------- | --------------------------------- |
| Notes input changes                | No                                |
| Search changes                     | Yes                               |
| Products reference changes         | Yes                               |
| Parent renders for unrelated state | No, if dependencies are unchanged |

**Important:** `useMemo` compares dependencies using `Object.is`. If the parent creates a new products array on every render, the memoized calculation will run again.

## **5.2 useCallback – Memoizing a function**

Consider a parent passing an event handler to a child.

Without `useCallback`:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = () => {
    console.log("Clicked");
  };

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

Every parent render creates a new function object.

Even though the function's code is identical, its reference is different.

```javascript
const first = () => {};
const second = () => {};

console.log(first === second); // false
```

### **With useCallback**

```javascript
import { useCallback, useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Clicked");
  }, []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

The same function reference is reused while the dependencies remain unchanged.

### **Important interview correction**

`useCallback` does not prevent a function from being created internally on every render. React returns the previously cached function reference when dependencies have not changed.

Also, `useCallback` does not automatically prevent a child from rendering. It is useful when stable function identity matters, for example when passing a callback to a `React.memo` child.

## **5.3 React.memo – Memoizing a component**

`React.memo` is a higher-order component that creates a memoized version of a component.

```javascript
import React from "react";

const Child = React.memo(({ onClick }) => {
  console.log("Child rendered");

  return (
    <button onClick={onClick}>
      Click Child
    </button>
  );
});
```

Parent:

```javascript
import { useCallback, useState } from "react";

function Parent() {
  const [count, setCount] = useState(0);

  const handleClick = useCallback(() => {
    console.log("Child clicked");
  }, []);

  return (
    <>
      <p>Count: {count}</p>

      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>

      <Child onClick={handleClick} />
    </>
  );
}
```

When `count` changes:

1. Parent renders again.
2. `handleClick` keeps the same reference.
3. Child receives the same `onClick` prop.
4. `React.memo` can skip the child's render.

### **Important limitation**

`React.memo` uses shallow prop comparison by default.

Consider:

```javascript
<Child user={{ name: "John" }} />
```

A new object is created every render. Therefore, the props are not shallowly equal.

A better approach:

```javascript
const user = useMemo(() => ({
  name: "John"
}), []);

return <Child user={user} />;
```

Or define a stable object outside the component if it does not depend on component state or props.

**Another important interview point:** `React.memo` does not prevent a component from rendering when its own state changes or when a context it consumes changes.

# **6. useMemo vs useCallback vs React.memo**

| Feature      | useMemo                       | useCallback                | React.memo                        |
| ------------ | ----------------------------- | -------------------------- | --------------------------------- |
| Purpose      | Cache a value                 | Cache a function reference | Skip some component renders       |
| Used with    | Hook                          | Hook                       | Component                         |
| Returns      | Computed value                | Function                   | Memoized component                |
| Main benefit | Avoid expensive recalculation | Preserve function identity | Avoid unnecessary child rendering |

An easy way to remember:

```javascript
// Value
const total = useMemo(
  () => calculateTotal(products),
  [products]
);

// Function
const handleClick = useCallback(
  () => saveData(id),
  [id]
);

// Component
const ProductCard = React.memo(
  function ProductCard({ product }) {
    return <div>{product.name}</div>;
  }
);
```

### **Bonus: Relationship between useMemo and useCallback**

Conceptually:

```javascript
useCallback(fn, dependencies);
```

is similar to:

```javascript
useMemo(() => fn, dependencies);
```

Both preserve a reference based on dependencies.

# **7. Common mistakes in memoization**

## **Mistake 1: Checking cached values using truthiness**

Incorrect:

```javascript
if (cache[key]) {
  return cache[key];
}
```

This fails for cached values such as `0`, `false`, and `undefined`.

Correct:

```javascript
if (cache.has(key)) {
  return cache.get(key);
}
```

## **Mistake 2: Missing dependencies in useMemo**

Incorrect:

```javascript
const total = useMemo(() => {
  return price * quantity;
}, [price]);
```

If `quantity` changes, the calculation may return a stale value.

Correct:

```javascript
const total = useMemo(() => {
  return price * quantity;
}, [price, quantity]);
```

## **Mistake 3: Using useCallback without a reason**

Incorrect assumption:

```plaintext
Every function must use useCallback.
```

This is not true. Function memoization has its own overhead and adds dependency-management complexity.

Use it when stable identity provides a measurable benefit.

## **Mistake 4: Mutating objects or arrays**

Incorrect:

```javascript
products.sort((a, b) => a.price - b.price);
```

`sort()` mutates the original array. This can cause problems when that array is shared or used as a React dependency.

Better:

```javascript
const sortedProducts = [...products].sort(
  (a, b) => a.price - b.price
);
```

Or use `toSorted()` in environments that support it.

## **Mistake 5: Treating memoization as a correctness mechanism**

React may discard a `useMemo` or `useCallback` cache in certain situations. These hooks are performance optimizations, not guarantees for preserving application state.

Never depend on them to make application logic correct.

# **8. Real-world senior React scenarios**

## **Scenario 1: Product listing with 10,000 records**

**Problem:** A product listing page takes time to update because filtering, sorting, and searching run repeatedly.

**Approach:**

- Use `useMemo` for expensive derived data.
- Avoid mutating the original product array.
- Use pagination or virtualization for large lists.
- Use `React.memo` for expensive product cards when appropriate.
- Profile before and after optimization.

## **Scenario 2: Child component renders after every parent update**

**Problem:** A child receives an event handler from the parent. The parent updates its counter, and the child renders even though its displayed data has not changed.

**Approach:**

- Wrap the child in `React.memo`.
- Stabilize the callback with `useCallback`.
- Check whether object and array props are recreated.

## **Scenario 3: Dashboard with multiple widgets**

**Problem:** Changing one dashboard filter triggers expensive calculations in unrelated widgets.

**Approach:**

- Use `useMemo` for expensive derived values.
- Separate unrelated state where appropriate.
- Avoid unnecessarily broad state updates.
- Memoize expensive widgets when their props are stable.
- Consider selectors or state-management patterns for derived data.

## **Scenario 4: Search input feels slow**

**Problem:** A user types into a search field and the application recalculates a large dataset for each keystroke.

**Approach:**

- Use `useMemo` for derived filtering.
- Consider debouncing if the search triggers expensive API requests.
- Consider `useDeferredValue` if rendering the filtered results is expensive and the UI needs to keep input responsive.
- Use server-side search or virtualization when the dataset is too large for client-side processing.

**Important distinction:** Debouncing, memoization, and virtualization solve different performance problems.

| Technique        | Problem solved                     |
| ---------------- | ---------------------------------- |
| Memoization      | Repeated computation               |
| Debouncing       | Too many rapid function/API calls  |
| Throttling       | Limits execution frequency         |
| Virtualization   | Too many DOM elements              |
| useDeferredValue | Keeps urgent UI updates responsive |

# **9. How to verify memoization works**

Do not assume that adding `useMemo` or `React.memo` automatically improves performance.

Use:

1. React DevTools Profiler.
2. Component render tracking.
3. Browser Performance panel.
4. Before-and-after measurements.

For example:

```javascript
const ProductCard = React.memo(function ProductCard({
  product
}) {
  console.log("ProductCard rendered:", product.id);

  return <div>{product.name}</div>;
});
```

Use this only as a debugging aid, not as production performance measurement.

**Senior-level point:** In React development Strict Mode, some functions and rendering logic may run more than once to help detect impure code. Do not interpret every development render as a production performance issue.

# **10. Important additional interview questions**

### **Q1. Is memoization always beneficial?**

No. Memoization introduces cache storage, dependency comparison, and maintenance overhead. It is beneficial when the saved computation or rendering cost outweighs that overhead.

### **Q2. Can we memoize an asynchronous function?**

Yes. A Promise can be cached and reused.

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = fn.apply(this, args);

    cache.set(key, promise);

    promise.catch(() => {
      cache.delete(key);
    });

    return promise;
  };
}
```

This example shares an in-flight Promise for matching serialized keys and removes failed requests from the cache.

However, it still has the limitations of JSON-based keys. Production implementations should also consider cache expiration, cancellation, authentication context, and whether responses can become stale.

### **Q3. What is the difference between memoization and caching?**

- **Caching** is the general technique of storing data for future reuse.
- **Memoization** is a specific caching strategy that stores function results based on their inputs.

### **Q4. Does React.memo prevent all re-renders?**

No. It can skip rendering when props are unchanged, but local state updates and consumed context updates can still cause renders.

### **Q5. What happens if useMemo dependencies are empty?**

```javascript
const value = useMemo(() => calculate(), []);
```

React reuses the cached value across ordinary renders of that mounted component instance. It does not mean the calculation is guaranteed to run exactly once for the entire application lifetime.

### **Q6. What is the difference between useMemo and useEffect?**

- `useMemo` calculates and returns a value during rendering.
- `useEffect` runs side effects after a render has committed.

Do not use `useMemo` to perform side effects.

### **Q7. Can React.memo compare props deeply?**

Yes, you can provide a custom comparison function:

```javascript
const UserCard = React.memo(
  function UserCard({ user }) {
    return <div>{user.name}</div>;
  },
  (previousProps, nextProps) => {
    return previousProps.user.id === nextProps.user.id &&
      previousProps.user.name === nextProps.user.name;
  }
);
```

The comparison function returns `true` when React can skip rendering.

Be careful: deep comparisons can themselves be expensive, and the comparison must account for every prop that affects the output.

# **11. Final senior-level interview answer**

A strong interview response would be:

> Memoization is a performance optimization technique where we cache the results of expensive function calls and reuse them when the same inputs are provided.
>
> In JavaScript, I can implement memoization using closures and a cache such as a Map. For functions with multiple arguments, I need a reliable cache-key strategy.
>
> In React, I use `useMemo` to cache expensive computed values, `useCallback` to preserve function references, and `React.memo` to skip unnecessary child component renders when props are unchanged.
>
> In real-world applications, I might use these techniques for large product lists, dashboard calculations, data tables, and expensive child components.
>
> However, I don't apply memoization everywhere. I first identify performance bottlenecks using React DevTools Profiler and optimize only where it provides measurable benefits.

# **12. Senior React interview practice**

Try these scenario-based questions. They test whether you can apply memoization rather than just define it.

**Memoization knowledge check**

8/8 answered

**Q1. A component filters 10,000 products. Updating an unrelated text input repeats the filtering. What should you consider first?**

React.memo on the input

useMemo for the filtered result

useCallback for every function

useEffect with an empty dependency array

**Incorrect – useMemo for the filtered result**

useMemo caches the derived product list while its dependencies remain unchanged.

**Q2. A React.memo child keeps rendering because the parent passes a new callback every render. What is the relevant optimization?**

useMemo for the JSX

useCallback for the callback

useEffect for the callback

useRef for every prop

**Correct**

useCallback can preserve the callback reference, allowing React.memo to compare props successfully.

**Q3. A memoized JavaScript function returns 0. The next call calculates again because the cache check is if (cache[key]). What is the fix?**

Use cache.has(key)

Use Boolean(cache[key])

Use cache.length

Use JSON.stringify

**Incorrect – Use cache.has(key)**

A cached zero is falsy. Check key existence rather than the cached value's truthiness.

**Q4. A React.memo component consumes a context. The context value changes, but its props remain identical. What happens?**

It can never render again

It still renders due to the context update

React.memo freezes the context

The context update is ignored

**Incorrect – It still renders due to the context update**

React.memo does not block updates from context consumed by the component.

**Q5. A developer uses useMemo for a calculation that takes almost no time. What is the best senior-level response?**

Always memoize every calculation

Memoization is mandatory in React

Measure first; the overhead may outweigh the benefit

Replace it with useEffect

**Correct**

Memoization is a performance optimization, not a requirement.

**Q6. A search field sends an API request on every keystroke. Is useMemo alone the correct solution?**

Yes, it prevents all API calls

No; consider debouncing and request management

Use React.memo on fetch

Use useCallback with an empty array

**Incorrect – No; consider debouncing and request management**

Memoization caches computations; debouncing reduces the frequency of rapidly triggered requests.

**Q7. A memoized function accepts two arguments. Which key strategy is safer than using only the first argument?**

Use args[0]

Use the complete argument tuple with a suitable key strategy

Use the function name

Use the current timestamp

**Correct**

Every argument that affects the result must participate in cache lookup.

**Q8. How should you confirm a React optimization actually helped?**

Count the number of useMemo hooks

Assume React.memo improved performance

Measure with React DevTools Profiler and compare

Add console.log everywhere permanently

**Correct**

Profiling and before-and-after measurement establish whether an optimization helped.

# **4 / 8**

Retry questions

**Recommended next topic:** React rendering lifecycle, reconciliation, Fiber architecture, and how React decides whether a component should render again. These topics connect directly to memoization and are especially useful for senior React interviews.

# **React Rendering Lifecycle, Reconciliation, Fiber Architecture and Memoization**

These four concepts are closely connected and are frequently discussed in **Senior React Developer interviews**.

To understand them properly, think about a real-world React application:

**Example:** An e-commerce application has:

- A product listing with 5,000 products.
- A search box.
- A shopping cart.
- Product cards.
- A price filter.
- A checkout component.

When a user adds a product to the cart, React needs to determine:

1. Which component needs to render?
2. Which child components need to render?
3. Which parts of the UI actually need DOM updates?
4. Can React reuse previous calculations?
5. How does React prioritize rendering work?

Let's understand each concept step by step.

# **1. React Rendering Lifecycle**

The React rendering lifecycle describes how a component goes through rendering, committing changes, and handling effects.

In modern React, we generally discuss two major phases:

- **Render phase**
- **Commit phase**

Effects are processed after the commit.

**1. Trigger**

State update, parent render, context update, etc.

**2. Render phase**

Execute component functions and calculate the next UI

**3. Reconciliation**

Compare previous and next React trees

**4. Commit phase**

Apply required changes to the DOM and update refs

**5. Effects**

Run layout effects and passive effects at their respective times

## **1.1 Render phase**

During the render phase, React calls component functions to calculate what the UI should look like.

Example:

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);

  console.log("Counter rendered");

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={() => setCount(count + 1)}>
        Increment
      </button>
    </div>
  );
}
```

When the button is clicked:

```plaintext
Initial render
     |
     ↓
Counter() executes
     |
     ↓
count = 0
     |
     ↓
React creates the initial UI
     |
     ↓
User clicks Increment
     |
     ↓
setCount(1)
     |
     ↓
Counter() executes again
     |
     ↓
count = 1
```

Important points:

- React executes the component function again.
- React calculates the next UI.
- React does not necessarily update the actual DOM.
- Rendering can be interrupted or restarted in concurrent rendering.
- Render logic must be pure because React may execute it more than once.

**Interview point:** Rendering does not mean updating the DOM.

## **1.2 Commit phase**

After React determines the changes required, it commits them.

For example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <>
      <h2>{count}</h2>
      <button onClick={() => setCount(c => c + 1)}>
        Increment
      </button>
    </>
  );
}
```

When count changes from 0 to 1, React updates the necessary DOM text.

It does not need to recreate the entire DOM tree.

The commit phase also includes relevant ref updates and effect-related lifecycle work.

## **1.3 useEffect vs useLayoutEffect**

This is an important lifecycle interview question.

### **useEffect**

Runs after React commits the update. Its execution is generally scheduled so it does not block the browser from painting, although exact timing can vary depending on how the update was triggered.

```javascript
useEffect(() => {
  console.log("Effect executed");

  return () => {
    console.log("Effect cleanup");
  };
}, [count]);
```

### **useLayoutEffect**

Runs after DOM mutations but before the browser paints. It is useful when you need to measure or synchronously adjust layout.

```javascript
useLayoutEffect(() => {
  const height = ref.current.getBoundingClientRect().height;

  console.log(height);
}, []);
```

| Feature      | useEffect                | useLayoutEffect                     |
| ------------ | ------------------------ | ----------------------------------- |
| Execution    | After commit             | After DOM mutations, before paint   |
| Blocks paint | Generally no             | Yes, until its work finishes        |
| Typical use  | API calls, subscriptions | DOM measurement, layout adjustments |
| Performance  | Usually preferred        | Use only when necessary             |

**Real-world example:**

Suppose a tooltip needs to calculate its position based on the dimensions of a DOM element.

Use `useLayoutEffect` if measuring and positioning after the browser paints would cause a visible jump.

# **2. React Reconciliation**

Reconciliation is the process React uses to determine how the previous React element tree differs from the next React element tree.

React uses the result to determine what changes need to be committed to the host environment, such as the browser DOM.

### **Example**

Initial UI:

```javascript
function App() {
  return (
    <div>
      <h1>Hello</h1>
      <p>Welcome</p>
    </div>
  );
}
```

Updated UI:

```javascript
function App() {
  return (
    <div>
      <h1>Hello React</h1>
      <p>Welcome</p>
    </div>
  );
}
```

React compares the old and new element descriptions.

**Previous React tree**

**div**

h1: "Hello"

p: "Welcome"

**Reconciliation**

**Next React tree**

**div**

h1: "Hello React" – changed

p: "Welcome" – unchanged

Only the necessary text update is committed

## **2.1 Important reconciliation rules**

### **Rule 1: Different element types**

Previous:

```javascript
<div>
  Hello
</div>
```

Next:

```javascript
<span>
  Hello
</span>
```

React treats these as different element types.

It generally replaces the old host element with the new one. Relevant component state and DOM state associated with the replaced subtree are not preserved.

### **Rule 2: Same element type**

Previous:

```javascript
<div className="old">
  Hello
</div>
```

Next:

```javascript
<div className="new">
  Hello
</div>
```

React can reuse the existing DOM element and update the changed attribute.

### **Rule 3: Component type changes**

Previous:

```javascript
<UserProfile />
```

Next:

```javascript
<AdminProfile />
```

These are different component types.

React replaces the component subtree, and its component state is reset.

### **Rule 4: Keys in lists**

Consider:

```javascript
function UserList({ users }) {
  return users.map(user => (
    <UserCard key={user.id} user={user} />
  ));
}
```

Keys help React match children between renders.

For example:

Previous:

```plaintext
A
B
C
```

Next:

```plaintext
C
A
B
```

With stable keys, React can identify that the same logical items have moved.

Without stable keys, React may associate component state with the wrong list items or perform unnecessary work.

**Important:** Keys are not just performance hints. They help React preserve the correct identity of list items.

Avoid array indexes as keys when items can be reordered, inserted, or deleted.

## **2.2 Why keys are important: Real-world example**

Imagine a shopping cart:

```javascript
const products = [
  { id: 101, name: "Laptop" },
  { id: 102, name: "Phone" },
  { id: 103, name: "Tablet" }
];
```

Incorrect:

```javascript
products.map((product, index) => (
  <ProductCard key={index} product={product} />
));
```

If the first product is removed, React may reuse the component previously associated with another product.

If each card has local state, such as an expanded description or input value, that state may appear attached to the wrong product.

Correct:

```javascript
products.map(product => (
  <ProductCard key={product.id} product={product} />
));
```

# **3. React Fiber Architecture**

Fiber is React's internal architecture for representing and scheduling rendering work.

It became the foundation of React's modern concurrent rendering capabilities.

Before Fiber, React's reconciliation work was largely synchronous and difficult to interrupt.

Fiber allows React to organize rendering work into smaller units and schedule that work according to priority.

## **3.1 What is a Fiber?**

A Fiber is an internal JavaScript object representing a unit of work associated with a component or another element in the React tree.

A Fiber node contains information such as:

- Component type.
- Pending props and memoized props.
- State and update queue.
- Parent, child, and sibling links.
- Effect flags indicating work to perform.
- Alternate reference to the corresponding Fiber in another tree.

Simplified conceptual structure:

```javascript
const fiber = {
  type: Component,

  pendingProps: {},

  memoizedProps: {},

  memoizedState: {},

  stateNode: null,

  return: null,
  child: null,
  sibling: null,

  alternate: null,

  flags: 0
};
```

This is an illustrative representation, not the complete internal Fiber implementation.

## **3.2 Fiber tree structure**

React represents component work using linked Fiber nodes.

**App**

**Header**

**Main**

Logo

**ProductList**

Simplified component hierarchy. Fiber nodes are linked through child, sibling, and return references.

The important relationships are:

| Property    | Meaning                               |
| ----------- | ------------------------------------- |
| `child`     | First child Fiber                     |
| `sibling`   | Next sibling Fiber                    |
| `return`    | Parent Fiber                          |
| `alternate` | Corresponding Fiber in the other tree |

## **3.3 Current tree and work-in-progress tree**

React maintains two important versions of the Fiber tree conceptually:

- **Current tree:** Represents the UI currently committed.
- **Work-in-progress tree:** Represents the next UI React is preparing.

When React starts rendering an update, it works on the work-in-progress tree.

After the render work completes successfully, React commits the necessary changes and makes the finished tree current.

```plaintext
Current Fiber Tree
       |
       |
State update
       |
       ↓
Create/update Work-in-Progress Tree
       |
       ↓
Reconciliation
       |
       ↓
Render work completed
       |
       ↓
Commit phase
       |
       ↓
New tree becomes Current Tree
```

This architecture allows React to prepare updates without immediately changing the visible DOM.

## **3.4 Why Fiber is important**

Suppose a page contains:

- 5,000 product cards.
- A complex sidebar.
- Search suggestions.
- Cart information.
- Several dashboard widgets.

A large synchronous rendering task could make the interface feel unresponsive.

Fiber gives React more control over scheduling and prioritizing rendering work.

React can:

- Pause rendering work.
- Resume rendering work.
- Restart work with newer updates.
- Abandon outdated work.
- Prioritize urgent updates over less urgent work.

**Important:** React does not interrupt the commit phase in the same way it can interrupt render work. The commit phase is performed synchronously.

# **4. How React decides whether a component should render again**

This is one of the most important senior React interview questions.

There is no single condition that determines rendering.

A component can render again for several reasons.

## **4.1 Its own state changes**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return (
    <button onClick={() => setCount(c => c + 1)}>
      {count}
    </button>
  );
}
```

When state changes, React schedules an update for that component.

Important exception: If the new state is `Object.is`-equal to the current state, React can skip the update.

```javascript
setCount(0);
```

If the current value is already `0`, React can bail out of the update.

## **4.2 Parent component renders**

Consider:

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        {count}
      </button>

      <Child />
    </>
  );
}

function Child() {
  console.log("Child rendered");

  return <h2>Child Component</h2>;
}
```

When the parent renders, React normally evaluates the child as part of rendering the subtree.

Even though the child does not receive props, it can render again because its parent rendered.

This is why developers sometimes use `React.memo`.

## **4.3 Props change**

```javascript
function Parent() {
  const [count, setCount] = useState(0);

  return <Child count={count} />;
}

function Child({ count }) {
  return <h2>{count}</h2>;
}
```

When `count` changes, the child receives new props and renders.

## **4.4 Context changes**

```javascript
const ThemeContext = createContext();

function Child() {
  const theme = useContext(ThemeContext);

  return <div className={theme}>Content</div>;
}
```

If the consumed context value changes, React schedules an update for the consumer, even if the consumer is wrapped in `React.memo`.

## **4.5 External store updates**

Components using external stores through `useSyncExternalStore` can also render when the relevant store snapshot changes.

Examples include state-management libraries and custom external stores.

## **4.6 Force updates**

Class components have `forceUpdate()`, which bypasses the usual `shouldComponentUpdate` check.

For function components, there is no equivalent recommended general-purpose force-render API. Usually, update state or the external store that drives the UI.

# **5. React rendering decision table**

| Reason                           | Can component render again?                       |
| -------------------------------- | ------------------------------------------------- |
| Its state changes                | Yes                                               |
| Its parent renders               | Normally yes                                      |
| Its props change                 | Yes                                               |
| Its consumed context changes     | Yes                                               |
| External store snapshot changes  | Yes                                               |
| `React.memo` props are unchanged | Can skip parent-driven rendering                  |
| State update uses the same value | React can bail out                                |
| Unrelated sibling state changes  | Not necessarily, depending on component structure |

Remember:

**A component rendering again does not necessarily mean the DOM is updated.**

React may calculate the next output and determine that there are no host changes to commit.

# **6. How memoization works with reconciliation and Fiber**

Now let's connect the concepts.

Suppose we have a parent with a counter and a product list.

```javascript
import React, {
  useState,
  useMemo,
  useCallback
} from "react";

const ProductList = React.memo(function ProductList({
  products,
  onSelect
}) {
  console.log("ProductList rendered");

  return (
    <div>
      {products.map(product => (
        <button
          key={product.id}
          onClick={() => onSelect(product)}
        >
          {product.name}
        </button>
      ))}
    </div>
  );
});

function ProductDashboard({ products }) {
  const [count, setCount] = useState(0);
  const [search, setSearch] = useState("");

  const filteredProducts = useMemo(() => {
    console.log("Filtering products");

    return products.filter(product =>
      product.name.toLowerCase().includes(
        search.toLowerCase()
      )
    );
  }, [products, search]);

  const handleSelect = useCallback((product) => {
    console.log("Selected:", product.name);
  }, []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Counter: {count}
      </button>

      <input
        value={search}
        onChange={e => setSearch(e.target.value)}
      />

      <ProductList
        products={filteredProducts}
        onSelect={handleSelect}
      />
    </>
  );
}
```

## **What happens when the counter changes?**

```plaintext
User clicks Counter
       |
       ↓
setCount()
       |
       ↓
ProductDashboard schedules update
       |
       ↓
ProductDashboard renders
       |
       ↓
useMemo checks dependencies
       |
       ↓
Dependencies unchanged
       |
       ↓
Previous filteredProducts reference reused
       |
       ↓
useCallback returns previous function reference
       |
       ↓
ProductList receives same props references
       |
       ↓
React.memo can skip ProductList rendering
```

This is how memoization works together with React's rendering and reconciliation process.

## **What happens when search changes?**

```plaintext
User types search text
       |
       ↓
setSearch()
       |
       ↓
ProductDashboard renders
       |
       ↓
useMemo dependencies changed
       |
       ↓
Filtering executes again
       |
       ↓
New filteredProducts array created
       |
       ↓
ProductList receives new products reference
       |
       ↓
React.memo cannot skip based on default prop comparison
       |
       ↓
ProductList renders
```

This is the intended behavior.

# **7. React.memo and Fiber bailout**

React has internal optimization paths that allow it to avoid unnecessary work.

For a memoized component, React can compare its previous and next props.

If props are equal and relevant update conditions allow it, React can bail out of rendering that component.

Conceptually:

```javascript
if (previousProps === nextProps) {
  // Potentially reuse previous work
} else {
  // Process the component update
}
```

This is only conceptual. React's actual comparison and bailout logic is more sophisticated.

For default `React.memo`, React compares individual props using `Object.is`.

It also considers factors such as:

- Component state updates.
- Context updates.
- Scheduled work in the component subtree.
- Component identity.
- Refs and other relevant conditions.

**Senior-level point:** A memoized parent does not necessarily mean the entire subtree can always be skipped. React still needs to account for updates scheduled inside the subtree.

# **8. React Fiber, concurrent rendering and priority**

One of the most important benefits of Fiber is that React can schedule rendering work according to priority.

Example:

A user types into a search input while the application also needs to filter 10,000 products.

The input update should feel responsive, while the expensive result rendering can be treated as less urgent.

React provides tools such as `useTransition` and `useDeferredValue`.

## **Example: useTransition**

```javascript
import { useState, useTransition } from "react";

function SearchProducts({ products }) {
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState("");
  const [isPending, startTransition] = useTransition();

  function handleChange(event) {
    const value = event.target.value;

    setSearch(value);

    startTransition(() => {
      setFilter(value);
    });
  }

  const filteredProducts = products.filter(product =>
    product.name.toLowerCase().includes(
      filter.toLowerCase()
    )
  );

  return (
    <>
      <input
        value={search}
        onChange={handleChange}
      />

      {isPending && <p>Updating results...</p>}

      <ProductList products={filteredProducts} />
    </>
  );
}
```

Here:

- The input state update is urgent.
- The filtering-related state update is marked as a transition.
- React can prioritize urgent updates over transition work.

`useTransition` does not make the filtering calculation intrinsically faster. It changes the priority of the associated React update.

For especially expensive synchronous computations, consider whether the computation itself needs to move to a Web Worker or be optimized algorithmically.

# **9. React lifecycle: Class components vs Function components**

This is also a common interview topic.

| Class component           | Function component                                                                    |
| ------------------------- | ------------------------------------------------------------------------------------- |
| `constructor`             | Function initialization and state hooks                                               |
| `render`                  | Component function execution                                                          |
| `componentDidMount`       | Usually `useEffect(..., [])` for similar passive-effect behavior                      |
| `componentDidUpdate`      | `useEffect` with dependencies                                                         |
| `componentWillUnmount`    | Effect cleanup                                                                        |
| `getSnapshotBeforeUpdate` | `useLayoutEffect` can handle some related layout work, but is not a direct equivalent |
| `shouldComponentUpdate`   | `React.memo` for function components                                                  |
| `componentDidCatch`       | Error Boundary class lifecycle; no direct built-in function-component equivalent      |

Important: `useEffect` is not an exact one-to-one replacement for every class lifecycle method. The mental model should be synchronization with external systems, not lifecycle method substitution.

### **Example: Mount, update and unmount**

```javascript
import { useEffect } from "react";

function UserProfile({ userId }) {
  useEffect(() => {
    console.log("Subscribe or load user:", userId);

    return () => {
      console.log("Cleanup user:", userId);
    };
  }, [userId]);

  return <h2>User: {userId}</h2>;
}
```

Behavior:

```plaintext
Initial mount
     |
     ↓
Effect runs for userId = 1
     |
     ↓
userId changes to 2
     |
     ↓
Previous effect cleanup runs
     |
     ↓
New effect runs for userId = 2
     |
     ↓
Component unmounts
     |
     ↓
Latest effect cleanup runs
```

In development Strict Mode, React may perform an extra setup-and-cleanup cycle for effects to help detect unsafe side effects. Do not assume an effect with an empty dependency array always runs exactly once in every environment.

# **10. Senior React interview questions and answers**

## **Q1. Does React update the DOM every time a component renders?**

No. Rendering calculates the next UI. Reconciliation determines what changed, and the commit phase applies necessary host updates.

## **Q2. What is the difference between rendering and reconciliation?**

- Rendering: React evaluates components and produces the next element descriptions.
- Reconciliation: React compares the previous and next descriptions to determine what work is needed.

They are closely related parts of React's update process.

## **Q3. What is Fiber architecture?**

Fiber is React's internal architecture that represents rendering work as units and allows React to schedule, prioritize, pause, resume, and restart render work.

## **Q4. Can React interrupt rendering?**

Yes. Concurrent rendering allows React to yield during render work and resume later. The commit phase is not interrupted in the same way.

## **Q5. Why does a child component render when its parent state changes?**

Because, by default, React renders the parent's subtree as part of the update. A child can avoid some parent-driven renders using `React.memo` when its props remain equal.

## **Q6. Does React.memo prevent state updates inside a child?**

No. A component's own state updates can still cause it to render.

## **Q7. Does React.memo prevent context updates?**

No. A change in a context consumed by the component can still cause it to render.

## **Q8. What is the purpose of the alternate property in Fiber?**

It connects a Fiber to its corresponding node in the other tree, supporting current and work-in-progress tree management.

## **Q9. Why are keys important in reconciliation?**

Keys help React identify which list items correspond to one another across renders, preserving the correct identity when items are inserted, deleted, or reordered.

## **Q10. What is the difference between useMemo and React.memo?**

`useMemo` caches a computed value. `React.memo` can skip rendering a component when its props are unchanged.

## **Q11. Does useCallback stop the child from rendering?**

Not by itself. It preserves a function reference. It helps a memoized child skip rendering if the other relevant props are also unchanged.

## **Q12. What happens if a component returns the same JSX as its previous render?**

React can determine that no host DOM changes are needed. However, the component function may still have executed.

# **11. Senior-level real-world scenarios**

These are particularly important for an experienced React developer.

| Scenario                                            | What would you investigate or use?                               |
| --------------------------------------------------- | ---------------------------------------------------------------- |
| Child renders on every parent update                | React.memo, prop identity, component structure                   |
| Large list makes typing slow                        | useDeferredValue, virtualization, filtering optimization         |
| Context update renders hundreds of consumers        | Context value identity, provider structure, context splitting    |
| List items show incorrect local state after sorting | Stable keys based on unique IDs                                  |
| Expensive calculations repeat                       | useMemo or algorithmic optimization                              |
| Callback causes memoized child to render            | useCallback and dependency correctness                           |
| UI freezes during expensive rendering               | Fiber scheduling, transitions, workers, algorithmic optimization |
| Component renders but DOM stays unchanged           | Reconciliation and commit behavior                               |
| Effect runs twice in development                    | Strict Mode setup/cleanup behavior                               |
| New objects prevent memoization                     | Stable references, useMemo, or simpler prop design               |

# **12. Practical debugging example**

Suppose a senior interviewer gives you this code:

```javascript
import React, { useState } from "react";

const Child = React.memo(({ user }) => {
  console.log("Child rendered");

  return <h2>{user.name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const user = {
    name: "John"
  };

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child user={user} />
    </>
  );
}
```

**Question: Why does Child render whenever the counter changes, even though the user name is unchanged?**

Answer:

Every time `Parent` renders, this expression creates a new object:

```javascript
const user = {
  name: "John"
};
```

The object reference changes, so React.memo's shallow comparison detects a changed prop.

### **Solution**

```javascript
import React, {
  useMemo,
  useState
} from "react";

const Child = React.memo(({ user }) => {
  console.log("Child rendered");

  return <h2>{user.name}</h2>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const user = useMemo(() => ({
    name: "John"
  }), []);

  return (
    <>
      <button onClick={() => setCount(c => c + 1)}>
        Count: {count}
      </button>

      <Child user={user} />
    </>
  );
}
```

Now the object reference remains stable across ordinary parent renders.

# **13. Final mental model**

Remember these four concepts as one connected process:

## **1. Rendering lifecycle**

When and how React processes a component update.

## **2. Reconciliation**

How React determines what changed between the previous and next UI trees.

## **3. Fiber architecture**

How React represents, schedules, and prioritizes rendering work.

## **4. Memoization**

How React can avoid some unnecessary calculations and component rendering.

**The most important senior-level distinction:**

- Rendering is not the same as DOM updating.
- Reconciliation is not the same as rendering.
- Fiber is the architecture that manages rendering work.
- Memoization is an optimization that can reduce some rendering work.
- React does not guarantee that a component renders only once or that a memoized value is retained forever.

# **14. Interview practice – Test your understanding**

**Senior React knowledge check**

10/10 answered

**1. A parent updates its counter. A normal child with no props renders again. Why?**

The DOM always updates completely

Parent rendering normally evaluates its child subtree

Fiber forces all components to render

useEffect causes it

**Correct answer: Parent rendering normally evaluates its child subtree**

Parent-driven rendering normally evaluates descendants unless React can bail out.

**2. A component renders, but its DOM output is unchanged. What is correct?**

React must recreate the DOM

The render was invalid

Reconciliation may find no host changes to commit

The component was not rendered

**Correct answer: Reconciliation may find no host changes to commit**

A component render does not necessarily result in a DOM mutation.

**3. Which Fiber phase can React pause or restart in concurrent rendering?**

Commit phase

Render phase

DOM mutation phase

Browser paint phase

**Correct answer: Render phase**

React can yield, restart, or abandon render work. Commit is synchronous.

**4. A list is reordered and its items have local input state. What should be used as keys?**

Array indexes

Random values generated during rendering

Stable unique item IDs

The item names only, even if duplicated

**Correct**

Stable keys preserve logical item identity across insertions, deletions, and reordering.

**5. A React.memo component consumes a context whose value changes. What happens?**

It cannot render

It can render because its context dependency changed

React.memo removes the context dependency

It only renders after a parent update

**Correct answer: It can render because its context dependency changed**

React.memo does not prevent updates caused by consumed context.

**6. A parent creates a new object prop on every render. What happens to a memoized child?**

It always skips rendering

It may render because the object reference changed

It ignores all object props

It automatically deep-compares the object

**Correct**

Default React.memo uses shallow prop comparison with Object.is.

**7. What is the purpose of Fiber's alternate reference?**

To store browser DOM events

To connect corresponding Fibers in current and work-in-progress trees

To replace React keys

To memoize all functions

**Correct answer: To connect corresponding Fibers in current and work-in-progress trees**

The alternate links the corresponding Fiber in the other tree.

**8. What is the best way to avoid a visible tooltip position jump after measuring its dimensions?**

useEffect in every case

useLayoutEffect when synchronous pre-paint measurement is required

React.memo

useCallback

**Correct**

useLayoutEffect runs after DOM mutations but before paint.

**9. Which technique is most appropriate when a search input must stay responsive while rendering expensive filtered results?**

Only React.memo

useTransition or useDeferredValue, with computation optimization as needed

Only useCallback

Force synchronous rendering

**Correct**

Transitions and deferred values help prioritize urgent input updates over less urgent UI work.

**10. Does useMemo guarantee a value is stored permanently?**

Yes, until the browser closes

Yes, for the entire component lifetime without exception

No, it is a performance optimization and React may discard the cache

Only if the dependency array is empty

**Correct**

Memoization is not a correctness or permanent-storage guarantee.

# **5/10**

Try again

**Recommended next interview topic:** React concurrent rendering, batching, automatic batching, `flushSync`, `useTransition`, `useDeferredValue`, and the event loop. These build directly on Fiber architecture and rendering priorities.

# **React Concurrent Rendering, Batching,&#x20;**`flushSync`**,&#x20;**`useTransition`**,&#x20;**`useDeferredValue`**, and the Event Loop**

These topics are closely connected. They explain how React keeps the UI responsive when multiple state updates happen, how it schedules rendering work, and how JavaScript execution interacts with React.

For a senior React interview, focus on understanding **when updates are queued, when React renders, when the DOM changes, and which updates should receive priority.**

## **1. React concurrent rendering**

### **What is concurrent rendering?**

Concurrent rendering is a React capability that allows React to prepare UI updates without blocking the browser for the entire rendering process.

React can:

- Start rendering an update.
- Pause rendering when necessary.
- Allow more urgent work to be handled.
- Resume rendering later.
- Abandon outdated rendering work and start again.

**Important:** Concurrent rendering does not mean JavaScript executes multiple React renders simultaneously on multiple threads. JavaScript execution is still generally single-threaded on the main thread.

React uses scheduling and interruptible rendering to improve responsiveness.

### **Example: Without prioritizing updates**

Imagine an application displaying 10,000 products.

When the user types into a search box:

1. The input state changes.
2. React filters the products.
3. React renders the matching list.
4. The browser eventually paints the updated UI.

If filtering and rendering are expensive, typing may feel slow.

### **Example: With concurrent features**

You can make the input update urgent and the result-list update non-urgent.

```javascript
import { useState, useTransition } from "react";

function ProductSearch({ products }) {
  const [search, setSearch] = useState("");
  const [filteredSearch, setFilteredSearch] = useState("");
  const [isPending, startTransition] = useTransition();

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(filteredSearch.toLowerCase())
  );

  function handleChange(event) {
    const value = event.target.value;

    // Urgent update: keep the input responsive.
    setSearch(value);

    // Non-urgent update: update the results.
    startTransition(() => {
      setFilteredSearch(value);
    });
  }

  return (
    <>
      <input value={search} onChange={handleChange} />

      {isPending && <p>Updating results...</p>}

      <ProductList products={filteredProducts} />
    </>
  );
}
```

Here:

- `search` updates immediately.
- `filteredSearch` is updated as a transition.
- React can prioritize urgent updates over transition rendering.
- React may interrupt an outdated transition render if a newer urgent update arrives.

**Interview point:** Concurrent rendering improves scheduling and responsiveness. It does not automatically make an expensive filtering algorithm faster.

## **2. React batching**

### **What is batching?**

Batching means React groups multiple state updates together so that it can process them in fewer rendering passes.

Consider:

```javascript
import { useState } from "react";

function Counter() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  function handleClick() {
    setCount(count + 1);
    setName("David");
  }

  console.log("Component rendered");

  return (
    <>
      <p>{count}</p>
      <p>{name}</p>
      <button onClick={handleClick}>Update</button>
    </>
  );
}
```

When the button is clicked, React normally batches these updates into one render rather than rendering separately for each setter.

Conceptually:

```plaintext
Click event
   |
   |-- setCount()
   |
   |-- setName()
   |
   v
React processes queued updates
   |
   v
One component render
   |
   v
Commit required DOM changes
```

### **Why does React batch updates?**

Without batching:

```plaintext
setCount()  -> Render 1
setName()   -> Render 2
setAge()    -> Render 3
```

With batching:

```plaintext
setCount()
setName()
setAge()
     |
     v
  One render
```

This reduces unnecessary rendering work.

### **Important: State updates are not immediately visible**

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);

    console.log(count);
  }

  return <button onClick={handleClick}>Increment</button>;
}
```

The console prints the value from the current render, not the newly requested state.

If `count` is initially `0`, it prints `0`.

For multiple updates based on previous state, use functional updates:

```javascript
function handleClick() {
  setCount((previous) => previous + 1);
  setCount((previous) => previous + 1);
  setCount((previous) => previous + 1);
}
```

The result increases by 3.

Why? Each updater receives the result of the preceding queued updater.

Compare this:

```javascript
function handleClick() {
  setCount(count + 1);
  setCount(count + 1);
  setCount(count + 1);
}
```

This usually increases the count by only 1 because all three expressions use the same `count` value captured by the current render.

## **3. Automatic batching in React 18+**

Before React 18, batching was generally applied to updates inside React-managed event handlers.

Updates inside callbacks such as timers and Promise handlers were not automatically batched in the same way.

### **Before React 18**

```javascript
function handleClick() {
  setTimeout(() => {
    setCount((count) => count + 1);
    setName("David");
  }, 1000);
}
```

In a React 17 application using the legacy rendering API, these updates could cause separate renders.

### **React 18+ with&#x20;**`createRoot`

```javascript
import { createRoot } from "react-dom/client";

createRoot(document.getElementById("root")).render(<App />);
```

With the modern root API, React automatically batches updates from more sources, including:

- React event handlers.
- `setTimeout`.
- Promise callbacks.
- Native event handlers.
- Other asynchronous callbacks.

Example:

```javascript
function App() {
  const [count, setCount] = useState(0);
  const [name, setName] = useState("John");

  function handleClick() {
    setTimeout(() => {
      setCount((previous) => previous + 1);
      setName("David");
    }, 1000);
  }

  console.log("Rendered");

  return <button onClick={handleClick}>Update</button>;
}
```

With React 18+ and `createRoot`, the two state updates are normally batched into one render.

Senior interview point

Automatic batching is enabled by using the React 18+ modern root API (`createRoot`). Merely upgrading the React package while retaining the legacy `ReactDOM.render` API does not enable all the new automatic batching behavior.

### **Does batching mean only one render will ever happen?**

No.

React can still render multiple times because:

- Separate events trigger separate updates.
- Updates may have different priorities.
- A transition can be interrupted and restarted.
- An update may be scheduled after another render has already occurred.

Batching groups eligible updates; it does not guarantee one render for an entire user interaction or application workflow.

## **4.&#x20;**`flushSync`

### **What is&#x20;**`flushSync`**?**

`flushSync` is an API from `react-dom` that forces React to synchronously flush updates inside its callback, so the resulting DOM changes are committed before the next line executes.

Normally, React controls when updates are processed.

Sometimes, an external API or browser operation requires the DOM to be updated immediately.

### **Example without&#x20;**`flushSync`

```javascript
import { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    setCount(count + 1);

    console.log(document.getElementById("count").textContent);
  }

  return (
    <>
      <p id="count">{count}</p>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}
```

The console may still show the previous DOM value because React has not committed the update yet.

### **Example with&#x20;**`flushSync`

```javascript
import { useState } from "react";
import { flushSync } from "react-dom";

function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    flushSync(() => {
      setCount((previous) => previous + 1);
    });

    console.log(document.getElementById("count").textContent);
  }

  return (
    <>
      <p id="count">{count}</p>
      <button onClick={handleClick}>Increment</button>
    </>
  );
}
```

Now the DOM has been updated before the `console.log` executes.

### **Real-world use cases**

- Integrating React with a third-party DOM library that immediately reads the DOM.
- Updating the DOM before browser APIs that depend on the latest layout.
- Certain focus, measurement, and scrolling integrations.

### **Important limitations**

- `flushSync` can hurt performance.
- It may force pending work to be flushed as well.
- It can cause Suspense boundaries to show their fallback.
- It should not be used routinely to solve state timing problems.
- It should not be called during rendering or inside an effect.

**Interview answer:** `flushSync` opts out of normal deferred batching behavior for a particular update, forcing React to commit the relevant DOM changes synchronously.

## **5.&#x20;**`useTransition`

### **What is&#x20;**`useTransition`**?**

`useTransition` is a React hook that lets you mark certain state updates as non-urgent.

It returns:

1. `isPending` – tells you whether a transition is pending.
2. `startTransition` – marks state updates inside its callback as transition updates.

```javascript
const [isPending, startTransition] = useTransition();
```

### **Real-world example: Search dashboard**

Suppose a dashboard has:

- A search input.
- A large list of customer records.
- A filter operation that causes expensive rendering.

The user should be able to type without waiting for the entire list to update.

```javascript
import { useState, useTransition } from "react";

function CustomerDashboard({ customers }) {
  const [input, setInput] = useState("");
  const [query, setQuery] = useState("");
  const [isPending, startTransition] = useTransition();

  const filteredCustomers = customers.filter((customer) =>
    customer.name.toLowerCase().includes(query.toLowerCase())
  );

  function handleSearch(event) {
    const value = event.target.value;

    // Urgent update
    setInput(value);

    // Non-urgent update
    startTransition(() => {
      setQuery(value);
    });
  }

  return (
    <div>
      <input value={input} onChange={handleSearch} />

      {isPending && <p>Updating customer results...</p>}

      <ul>
        {filteredCustomers.map((customer) => (
          <li key={customer.id}>{customer.name}</li>
        ))}
      </ul>
    </div>
  );
}
```

### **What happens internally?**

```plaintext
User types "John"
       |
       v
setInput("John")
       |
       v
Urgent input update
       |
       v
startTransition()
       |
       v
setQuery("John")
       |
       v
Non-urgent rendering work
       |
       v
React can yield to urgent work
       |
       v
Render and commit results when ready
```

Suppose the user quickly types:

```plaintext
J -> Jo -> Joh -> John
```

React may abandon an outdated transition render and work on the latest query instead.

### **Important rules**

**1. State updates must be inside&#x20;**`startTransition`**.**

```javascript
startTransition(() => {
  setQuery("React");
});
```

**2. Controlled input updates should remain urgent.**

Do not put the state update controlling the input itself inside a transition.

```javascript
function handleChange(event) {
  const value = event.target.value;

  setInput(value);

  startTransition(() => {
    setQuery(value);
  });
}
```

**3.&#x20;**`startTransition`**&#x20;does not delay the callback itself.**

```javascript
startTransition(() => {
  setQuery("React");
});
```

The callback runs immediately. React marks the state updates scheduled inside it as transition updates.

**4. Updates after an&#x20;**`await`**&#x20;need special handling.**

```javascript
async function handleSearch(value) {
  const result = await fetchResults(value);

  startTransition(() => {
    setResults(result);
  });
}
```

This is valid: the state update after the `await` is wrapped in a new transition.

**5. It does not make expensive JavaScript calculations faster.**

If filtering 10 million records blocks the main thread, `useTransition` cannot interrupt an ordinary synchronous JavaScript loop. You may need a better algorithm, a Web Worker, or server-side filtering.

### `useTransition`**&#x20;vs normal state updates**

| Normal update                                  | Transition update                      |
| ---------------------------------------------- | -------------------------------------- |
| Treated as urgent by default                   | Treated as non-urgent                  |
| Suitable for typing and immediate interactions | Suitable for expensive UI updates      |
| React prioritizes it over transition work      | React can interrupt it for urgent work |
| No transition pending indicator                | Provides `isPending`                   |

## **6.&#x20;**`useDeferredValue`

### **What is&#x20;**`useDeferredValue`**?**

`useDeferredValue` lets a component defer updating a value when rendering with the latest value would be expensive.

Syntax:

```javascript
const deferredValue = useDeferredValue(value);
```

It returns a value that may temporarily lag behind the latest value while React works on the newer rendering.

### **Example: Search without&#x20;**`useDeferredValue`

```javascript
function ProductSearch({ products }) {
  const [search, setSearch] = useState("");

  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <ProductList products={filteredProducts} />
    </>
  );
}
```

The input and product list both depend on `search`.

If the list is expensive to render, typing may feel sluggish.

### **Improved example using&#x20;**`useDeferredValue`

```javascript
import { useState, useDeferredValue, memo } from "react";

const ProductList = memo(function ProductList({ products, search }) {
  const filteredProducts = products.filter((product) =>
    product.name.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <ul>
      {filteredProducts.map((product) => (
        <li key={product.id}>{product.name}</li>
      ))}
    </ul>
  );
});

function ProductSearch({ products }) {
  const [search, setSearch] = useState("");

  const deferredSearch = useDeferredValue(search);

  const isStale = search !== deferredSearch;

  return (
    <>
      <input
        value={search}
        onChange={(event) => setSearch(event.target.value)}
      />

      <div style={{ opacity: isStale ? 0.5 : 1 }}>
        <ProductList products={products} search={deferredSearch} />
      </div>
    </>
  );
}
```

### **How does it work?**

Suppose the user types `React`.

```plaintext
Current search       Deferred search
------------------------------------
R                    Previous value
Re                   R
Rea                  R
Reac                 Re
React                Rea
React                React
```

This is illustrative. React controls the actual scheduling, so the exact sequence and timing are not guaranteed.

The input can reflect the latest value while the expensive list continues rendering using an older value.

### **Important: Why use&#x20;**`React.memo`**&#x20;here?**

`ProductSearch` renders whenever `search` changes.

Without `React.memo`, React would normally call `ProductList` again during each parent render, even if `deferredSearch` has not changed.

With `React.memo`, React can skip that child render when its props are unchanged.

### **When should you use&#x20;**`useDeferredValue`**?**

- Large search result lists.
- Expensive charts.
- Data tables.
- Complex filtering interfaces.
- Expensive visual previews.

### `useTransition`**&#x20;vs&#x20;**`useDeferredValue`

This is a common senior-level interview question.

| `useTransition`                                 | `useDeferredValue`                                               |
| ----------------------------------------------- | ---------------------------------------------------------------- |
| Marks state updates as non-urgent               | Defers the value used by part of the UI                          |
| You control which state updates are transitions | You provide a value and receive a deferred version               |
| Returns `isPending` and `startTransition`       | Returns a deferred value                                         |
| Useful when you control the state update        | Useful when you receive a value from another component or source |
| Often used in event handlers                    | Often used when passing values to expensive child components     |

**Simple way to remember:**

- `useTransition`: "I want this state update to have lower priority."
- `useDeferredValue`: "I want this part of the UI to catch up with this value when React can render it."

Neither hook is a debounce or throttle. They do not guarantee a fixed delay or a specific update frequency.

## **7. JavaScript Event Loop**

To understand React scheduling, you need to understand how JavaScript executes tasks.

JavaScript generally executes on a single main thread in the browser.

The event loop coordinates:

- Synchronous JavaScript.
- The call stack.
- Task queues.
- Microtasks.
- Browser rendering opportunities.

### **Basic event loop flow**

**1. Call Stack**

Executes synchronous JavaScript

**2. Microtask Queue**

Promises, queueMicrotask

**3. Task Queue**

Timers, user events, other tasks

**4. Browser Rendering Opportunity**

Style calculation, layout, paint and compositing as needed

Conceptual overview: the browser's event loop and rendering pipeline are more detailed than this simplified diagram.

### **Example: Execution order**

```javascript
console.log("1. Start");

setTimeout(() => {
  console.log("2. Timeout");
}, 0);

Promise.resolve().then(() => {
  console.log("3. Promise");
});

queueMicrotask(() => {
  console.log("4. Microtask");
});

console.log("5. End");
```

**Output:**

```plaintext
1. Start
5. End
3. Promise
4. Microtask
2. Timeout
```

Why?

1. Synchronous code executes first.
2. Promise callbacks and `queueMicrotask` callbacks run as microtasks.
3. The timer callback runs as a later task.

Microtasks are processed until the microtask queue is empty before the event loop proceeds to another task. Browser rendering may happen between tasks when the browser has a rendering opportunity.

### **Example: Why&#x20;**`setTimeout(0)`**&#x20;does not execute immediately**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

console.log("End");
```

Output:

```plaintext
Start
End
Timer
```

`setTimeout(0)` schedules a timer callback. It does not execute the callback immediately.

### **Event loop and React**

Consider:

```javascript
function App() {
  const [count, setCount] = useState(0);

  function handleClick() {
    console.log("Before update");

    setCount((previous) => previous + 1);

    console.log("After update");
  }

  console.log("Component render");

  return <button onClick={handleClick}>{count}</button>;
}
```

When clicked, a simplified sequence is:

```plaintext
User clicks
    |
    v
React event handler executes
    |
    |-- Before update
    |-- State update is queued
    |-- After update
    |
    v
React schedules/processes the update
    |
    v
Component renders
    |
    v
React commits DOM changes
    |
    v
Browser gets an opportunity to paint
```

The exact scheduling details depend on the update priority and React's internal scheduler.

**Important:** A state setter does not synchronously change the state variable or DOM. React schedules the update and processes it according to its rendering and scheduling rules.

## **8. How all these concepts work together**

Consider a banking application with:

- A search input for customer accounts.
- A table containing thousands of customer records.
- A loading indicator.
- A button that updates account information.

Each concept has a different responsibility.

| Concept              | Responsibility                                        | Banking application example                            |
| -------------------- | ----------------------------------------------------- | ------------------------------------------------------ |
| Event loop           | Executes JavaScript tasks                             | Handles click and input events                         |
| Batching             | Groups state updates                                  | Updates account details and status together            |
| Automatic batching   | Batches updates across asynchronous callbacks too     | Groups updates inside Promise callbacks                |
| Concurrent rendering | Allows React to schedule and interrupt rendering work | Keeps the UI responsive during large updates           |
| `flushSync`          | Forces a synchronous DOM commit                       | External integration needs the updated DOM immediately |
| `useTransition`      | Marks updates as non-urgent                           | Refreshes a large account table                        |
| `useDeferredValue`   | Lets expensive UI use an older value temporarily      | Defers search results while the input stays responsive |

### **A practical senior-level scenario**

**Question:** You have 50,000 customer records. When a user types in the search field, the input becomes slow. How would you optimize it?

Recommended approach:

1. Keep the input state urgent.
2. Use `useDeferredValue` or `useTransition` to deprioritize expensive result rendering.
3. Use `React.memo` where it prevents unnecessary child rendering.
4. Optimize the filtering algorithm.
5. Use list virtualization to render only visible records.
6. Consider server-side search or a Web Worker if the data processing is expensive.

Remember: React scheduling cannot make a synchronous, CPU-intensive JavaScript calculation magically interruptible.

## **9. Important interview differences**

### **Batching vs Concurrent rendering**

| Batching                               | Concurrent rendering                                  |
| -------------------------------------- | ----------------------------------------------------- |
| Groups multiple state updates          | Controls scheduling of rendering work                 |
| Reduces unnecessary render passes      | Helps keep urgent UI responsive                       |
| Can happen without a transition        | Supports interruptible rendering                      |
| Example: multiple setters in one event | Example: prioritizing typing over a large list update |

### `flushSync`**&#x20;vs&#x20;**`startTransition`

| `flushSync`                                     | `startTransition`                       |
| ----------------------------------------------- | --------------------------------------- |
| Forces relevant updates to commit synchronously | Marks updates as non-urgent             |
| Can reduce scheduling flexibility               | Allows React to prioritize other work   |
| Use rarely                                      | Use for expensive non-urgent UI updates |
| Imported from `react-dom`                       | Imported from `react`                   |

### `useMemo`**&#x20;vs&#x20;**`useDeferredValue`

| `useMemo`                                                 | `useDeferredValue`                                |
| --------------------------------------------------------- | ------------------------------------------------- |
| Caches a calculated value                                 | Defers the value used by rendering                |
| Helps avoid recalculation when dependencies are unchanged | Helps prioritize urgent updates over expensive UI |
| Does not schedule lower-priority updates                  | Uses React's concurrent scheduling capabilities   |
| Performance optimization                                  | Scheduling optimization                           |

## **10. Common senior React interview questions**

### **Q1. Does concurrent rendering mean React executes multiple components simultaneously?**

**Answer:** No. JavaScript generally runs on one main thread. React can pause, resume, restart, or abandon rendering work to prioritize updates. It is not parallel execution of component functions.

### **Q2. Does batching prevent multiple component renders?**

**Answer:** Batching groups eligible updates into fewer render passes. It does not guarantee that a component renders only once throughout an interaction.

### **Q3. What is automatic batching in React 18?**

**Answer:** React 18 with `createRoot` automatically batches updates from React events, Promise callbacks, timers, and native event handlers, among other sources.

### **Q4. What happens when we call three state setters inside one click handler?**

```javascript
setCount((prev) => prev + 1);
setAge((prev) => prev + 1);
setName("John");
```

**Answer:** React normally batches these updates and processes them together in a render.

### **Q5. Why would you use&#x20;**`flushSync`**?**

**Answer:** When an integration needs the DOM to reflect a state update immediately before the next line of code executes. It should be used sparingly because it can hurt performance.

### **Q6. Can&#x20;**`useTransition`**&#x20;make an expensive JavaScript loop faster?**

**Answer:** No. It helps React prioritize rendering work. A long synchronous JavaScript loop still blocks the main thread.

### **Q7. Can we use&#x20;**`useTransition`**&#x20;for a controlled input?**

**Answer:** The state controlling the input should remain urgent. Use a separate transition state for the expensive results.

### **Q8. What is the difference between&#x20;**`useDeferredValue`**&#x20;and debounce?**

**Answer:** Debounce waits for a specified quiet period before executing work. `useDeferredValue` allows React to defer rendering work based on scheduling priority. It does not guarantee a fixed delay.

### **Q9. Does&#x20;**`useDeferredValue`**&#x20;prevent a child component from rendering?**

**Answer:** Not by itself. If the parent renders, the child may render too. `React.memo` can help skip the child render when its props remain unchanged.

### **Q10. Why does Promise execute before&#x20;**`setTimeout`**?**

**Answer:** Promise callbacks are microtasks, whereas timer callbacks are tasks. After synchronous JavaScript finishes, the event loop processes microtasks before moving to another task.

### **Q11. Does React render immediately after calling&#x20;**`setState`**?**

**Answer:** No. A state setter queues an update. React decides when to render and commit it based on scheduling and priority.

### **Q12. Does&#x20;**`startTransition`**&#x20;execute its callback later?**

**Answer:** No. The callback executes immediately. It marks the state updates scheduled inside it as transition updates.

## **11. Interview practice – test your understanding**

**Senior React knowledge check**

10/10 answered

**1. What is the primary purpose of React concurrent rendering?**

Run multiple components in parallel threads

Allow React to prioritize and interrupt rendering work

Prevent all component re-renders

Update the DOM immediately

**Correct**

Concurrent rendering makes rendering work interruptible and allows React to prioritize urgent updates.

**2. In React 18 with createRoot, which updates can be automatically batched?**

Only click handlers

Only useEffect updates

Updates in timers and Promise callbacks too

Only updates inside flushSync

**Incorrect — Updates in timers and Promise callbacks too**

Automatic batching covers more sources, including timers, Promise callbacks and native events.

**3. What is the main purpose of flushSync?**

Delay an update

Force relevant DOM changes to commit synchronously

Make a component render in a worker

Prevent state updates

**Incorrect — Force relevant DOM changes to commit synchronously**

flushSync forces React to flush updates and commit relevant DOM changes before continuing.

**4. Which state should remain urgent in a search input using useTransition?**

The expensive result list state

The input's controlled state

All state should be transitions

Neither state

**Correct**

The controlled input should update urgently to keep typing responsive.

**5. Does useTransition make a synchronous CPU-intensive loop interruptible?**

Yes, always

Only in Strict Mode

No

Only when using React.memo

**Incorrect — No**

React cannot interrupt arbitrary synchronous JavaScript execution.

**6. What does useDeferredValue return?**

A Promise

A debounced value after a fixed delay

A value that may temporarily lag behind the latest value

A callback

**Incorrect — A value that may temporarily lag behind the latest value**

React can defer rendering with the older value while working on the latest one.

**7. Which callback normally executes first?**

setTimeout callback

Promise.then callback

Both always execute simultaneously

Neither

**Incorrect — Promise.then callback**

Promise.then schedules a microtask, which runs before the next timer task.

**8. What does startTransition do?**

Delays its callback execution

Marks state updates inside its callback as non-urgent

Flushes the DOM immediately

Creates a Web Worker

**Correct**

The callback runs immediately, but its state updates are scheduled as transition work.

**9. What is the main difference between batching and concurrent rendering?**

They are identical

Batching groups updates; concurrent rendering controls scheduling

Batching only works with class components

Concurrent rendering disables batching

**Incorrect — Batching groups updates; concurrent rendering controls scheduling**

They solve different problems: grouping updates versus scheduling rendering work.

**10. What is the best solution when rendering 100,000 table rows?**

Use flushSync for every row

Use setTimeout for every row

Consider virtualization and optimize data processing

Wrap every setter in useTransition

**Incorrect — Consider virtualization and optimize data processing**

Virtualization limits DOM work to visible rows; scheduling alone does not eliminate expensive rendering.

# **3/10**

Try again

## **12. Final revision notes**

Remember these seven points for your senior React interview:

1. **Concurrent rendering:** React can interrupt and reprioritize rendering work.
2. **Batching:** Multiple state updates can be processed in fewer render passes.
3. **Automatic batching:** React 18+ with `createRoot` batches updates across asynchronous callbacks too.
4. `flushSync`**:** Forces relevant DOM updates to commit synchronously.
5. `useTransition`**:** Marks selected state updates as non-urgent.
6. `useDeferredValue`**:** Lets expensive UI temporarily use an older value.
7. **Event loop:** Synchronous JavaScript runs first, followed by microtasks, then subsequent tasks and browser rendering opportunities.

**My recommendation for interview preparation:** Practise explaining the difference between `useTransition`, `useDeferredValue`, debounce, and throttling using one real-world search-page example. This is a strong way to demonstrate senior-level understanding.
