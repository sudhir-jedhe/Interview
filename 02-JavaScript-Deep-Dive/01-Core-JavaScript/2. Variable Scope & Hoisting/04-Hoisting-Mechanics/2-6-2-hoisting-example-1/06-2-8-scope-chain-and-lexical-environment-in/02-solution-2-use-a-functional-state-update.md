# Solution 2: Use a functional state update

### **Solution 2: Use a functional state update**

If the requirement is to increment the count every second:

```js
useEffect(() => {
  const timer = setInterval(() => {
    setCount((previousCount) => previousCount + 1);
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

This works because the functional updater receives the latest queued state instead of relying on the `count` value captured by the initial render.

**Senior-level interview point:** A stale closure is not a React bug. It is a consequence of JavaScript lexical scoping combined with React's render and state model.

## **9. Practical React Example: Event Handler and Closures**

Consider a product-filter component.

```jsx
function ProductList() {
  const [category, setCategory] = useState("Electronics");

  function handleFilter() {
    console.log("Selected category:", category);
  }

  return (
    <button onClick={handleFilter}>
      Filter Products
    </button>
  );
}
```

When React renders the component:

1. It creates the `category` binding for that render.
2. It creates the `handleFilter` function.
3. The handler closes over that render's `category`.
4. When clicked, the handler reads the value from its closure.

After a new render, React creates a new handler associated with the new render's values.

This is why event handlers normally see the state from the render that created them.

### **Important: **`useCallback`** does not automatically solve stale closures**

Incorrect example:

```js
const handleFilter = useCallback(() => {
  console.log(category);
}, []);
```

Because the dependency array is empty, the callback retains the initial `category` binding.

Correct:

```js
const handleFilter = useCallback(() => {
  console.log(category);
}, [category]);
```

Now React returns a callback updated when `category` changes.

## **10. Practical React Example: Custom Hook and Closure**

Closures are also useful when creating reusable custom hooks.

```js
import { useCallback, useState } from "react";

function useCounter(initialValue = 0) {
  const [count, setCount] = useState(initialValue);

  const increment = useCallback(() => {
    setCount((previousCount) => previousCount + 1);
  }, []);

  const decrement = useCallback(() => {
    setCount((previousCount) => previousCount - 1);
  }, []);

  return {
    count,
    increment,
    decrement
  };
}
```

Usage:

```jsx
function Counter() {
  const { count, increment, decrement } = useCounter(10);

  return (
    <div>
      <h2>{count}</h2>

      <button onClick={increment}>+</button>
      <button onClick={decrement}>-</button>
    </div>
  );
}
```

Here:

- The custom hook creates state and callback functions.
- The callbacks retain access to `setCount`.
- Functional state updates avoid depending on a potentially outdated `count` value.
- `useCallback` preserves callback identity while its dependencies remain unchanged.

**Important:** `useCallback` memoizes a function reference; it does not make the function's closure dynamically read the latest values.

## **11. Lexical Environment vs Execution Context vs Scope Chain vs Closure**

These four terms are related but not interchangeable.

| Concept             | Meaning                                                            |
| ------------------- | ------------------------------------------------------------------ |
| Execution Context   | Overall execution state of running code                            |
| Lexical Environment | Manages identifier bindings and outer environment references       |
| Scope Chain         | Lookup path through nested lexical environments                    |
| Closure             | A function retaining access to its surrounding lexical environment |

Example connecting all four:

```js
function outer() {
  let value = 10;

  return function inner() {
    value++;
    console.log(value);
  };
}

const fn = outer();

fn();
fn();
```

Output:

```text
11
12
```

- `outer()` gets a Function Execution Context.
- Its lexical environment contains `value`.
- `inner()` has an outer environment reference to `outer()`'s lexical environment.
- The scope chain allows `inner()` to find `value`.
- The closure keeps that environment reachable after `outer()` returns.

## **12. Common Senior-Level Interview Questions**

**Q1. Does JavaScript use lexical scoping or dynamic scoping?**

JavaScript uses lexical scoping. A function resolves variables based on the environment in which it was defined, not the function that called it.

**Q2. What is the difference between scope and lexical environment?**

Scope describes where identifiers are accessible. A lexical environment is the specification mechanism that stores bindings and connects nested environments.

**Q3. How does the scope chain work?**

JavaScript first searches the current environment. If the identifier is not found, it follows the outer environment reference until it finds the binding or reaches the end of the chain.

**Q4. Can an inner function access variables from an outer function?**

Yes. This is possible because the inner function has an outer lexical environment reference to the environment in which it was created.

**Q5. Can an outer function access variables declared inside an inner function?**

No. Scope lookup proceeds from inner to outer, not from outer to inner.

**Q6. What is variable shadowing?**

When an inner scope declares an identifier with the same name as an outer-scope identifier, the inner binding takes precedence within that inner scope.

**Q7. What is a stale closure in React?**

A stale closure occurs when a callback uses values captured from an earlier render instead of the latest render's values. It commonly appears in effects, timers, subscriptions, and memoized callbacks with incomplete dependency arrays.

**Q8. Does every nested function create a closure?**

A nested function has access to its surrounding lexical environment. In practical terms, we commonly describe this as closure behavior. The engine may optimize how it stores or accesses variables, so it need not physically retain every surrounding variable.

**Q9. Can closures cause memory leaks?**

Closures can keep objects and environments reachable longer than necessary. If long-lived timers, subscriptions, or event listeners retain closures that reference large objects, memory usage can increase. Clean up subscriptions and timers when they are no longer needed.

**Q10. How do you fix stale closures in React?**

Depending on the requirement:

- Add missing dependencies to `useEffect` or `useCallback`.
- Use functional state updates when updating based on previous state.
- Use a ref when a callback needs access to a mutable latest value without triggering a render.
- Clean up timers and subscriptions appropriately.

## **13. Senior-Level Quick Revision**

| Topic               | Key takeaway                                                                    |
| ------------------- | ------------------------------------------------------------------------------- |
| Scope               | Determines variable accessibility                                               |
| Lexical scope       | Determined by where code is written                                             |
| Dynamic scope       | Determined by the runtime caller chain; not JavaScript's normal variable lookup |
| Lexical Environment | Contains bindings and an outer reference                                        |
| Environment Record  | Holds identifier bindings                                                       |
| Scope Chain         | Searches current and outer environments                                         |
| Shadowing           | Inner binding takes precedence                                                  |
| TDZ                 | Inner lexical binding can prevent access to an outer variable                   |
| Closure             | Retains access to surrounding lexical environment                               |
| `var` loop issue    | Multiple callbacks can share one binding                                        |
| `let` loop solution | Per-iteration bindings                                                          |
| React stale closure | Callback captures values from a particular render                               |
| `useCallback`       | Memoizes function identity, not variable values                                 |
| `useRef`            | Stores mutable values without triggering renders                                |

## **14. Interview Scenario Practice**

Try explaining these scenarios without running the code first.

**Predict the output**

4/4 attempted

**Scenario 1: What is the output?**

let x = "Global";\
\
function outer() {\
  let x = "Outer";\
\
  function inner() {\
    console.log(x);\
  }\
\
  return inner;\
}\
\
const fn = outer();\
fn();

**Expected:** Outer

inner was defined inside outer, so it retains access to outer's lexical environment.

**Scenario 2: What is the output?**

let count = 10;\
\
function test() {\
  console.log(count);\
  let count = 20;\
}\
\
test();

**Expected:** ReferenceError

The local count shadows the outer count but remains uninitialized at the time of the log.

**Scenario 3: What is the output?**

const value = "A";\
\
function first() {\
  const value = "B";\
  second();\
}\
\
function second() {\
  console.log(value);\
}\
\
first();

**Expected:** A

second was defined in the global lexical environment. It does not use first's local value.

**Scenario 4: What is the output?**

function create() {\
  let total = 0;\
  return () => ++total;\
}\
\
const a = create();\
const b = create();\
\
console.log(a());\
console.log(a());\
console.log(b());

**Expected:** 1, 2, 1

Each create() invocation establishes a separate total binding retained by its returned closure.

Hide answers

**Recommended next topic: 2.9 – Closures in Depth: Practical JavaScript Patterns, Memory Management, Module Patterns, and React Stale Closure Problems.**

