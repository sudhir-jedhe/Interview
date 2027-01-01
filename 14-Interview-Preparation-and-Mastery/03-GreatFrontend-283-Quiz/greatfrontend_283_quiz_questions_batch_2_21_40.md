# GreatFrontEnd 283 Quiz Questions — Batch 2 (Questions 21–40)

This file covers quiz questions **21 to 40** with detailed explanations, comparisons, and code examples.

## 21. Describe the difference between `<script>`, `<script async>` and `<script defer>`

**Meta:** HTML, JavaScript · Medium

### Answer & Detail

These attributes control how the browser **downloads** and **executes** external JavaScript files relative to HTML parsing:

| Attribute        | HTML Parsing                                           | Download         | Execution Order                           | When It Executes                                        |
| ---------------- | ------------------------------------------------------ | ---------------- | ----------------------------------------- | ------------------------------------------------------- |
| `<script>`       | Paused during download & execution                     | Synchronous      | Document order                            | Immediately once downloaded                             |
| `<script async>` | Continues during download; **paused** during execution | Parallel (async) | **Unordered** (whichever downloads first) | Immediately when finished downloading                   |
| `<script defer>` | Continues during download & execution                  | Parallel (async) | **Document order**                        | After HTML parsing completes, before `DOMContentLoaded` |

### Example

```html
<!-- Best for analytics/ads that don't depend on DOM or other scripts -->
<script async src="analytics.js"></script>

<!-- Best for app scripts that need the DOM and depend on execution order -->
<script defer src="vendor.js"></script>
<script defer src="app.js"></script>
```

## 22. What are some pitfalls about using context in React?

**Meta:** React · Medium

### Answer & Detail

1. **Unnecessary Re-renders:** Every consumer of a context re-renders whenever the provider's `value` reference changes—even if the consumer only uses a slice of that value.
2. **Inline Object/Array Values:** Passing `value={{ user, theme }}` creates a new object reference on every parent render, forcing all consumers to re-render.
3. **Reduced Reusability:** Components tightly coupled to a specific context become harder to reuse in isolation or test without wrapping them in a Provider.
4. **Prop-Drilling Over-Correction:** Using Context for frequently changing high-frequency state (like mouse position or fast form inputs) hurts performance compared to local state, composition, or dedicated external stores (Zustand, Redux).

### Example

```js
// Pitfall: New object created every render
<ThemeContext.Provider value={{ theme, toggleTheme }}>

// Better: Memoize the value
const value = useMemo(() => ({ theme, toggleTheme }), [theme, toggleTheme]);
<ThemeContext.Provider value={value}>
```

## 23. What's the difference between a JavaScript variable that is: `null`, `undefined` or undeclared?

**Meta:** JavaScript · Easy

### Answer & Detail

- **Undeclared:** A variable that has never been declared with `var`, `let`, or `const` in the current or enclosing scope. Accessing it throws a `ReferenceError` (except with `typeof`, which returns `'undefined'`).
- **`undefined`:** A variable that has been declared, but **not yet assigned a value** (or explicitly assigned `undefined`). It is JavaScript's default "missing value."
- **`null`:** An explicit, intentional assignment representing **"no value" / empty object**.

### Example

```js
let a;
console.log(a); // undefined
console.log(typeof a); // 'undefined'

let b = null;
console.log(b); // null
console.log(typeof b); // 'object' (historical JS quirk)

console.log(typeof c); // 'undefined' (safe)
console.log(c); // ReferenceError: c is not defined
```

## 24. What are the benefits of using hooks in React?

**Meta:** React · Medium

### Answer & Detail

- **Stateful Logic Reuse:** Custom hooks let you extract and share stateful logic (data fetching, subscriptions, timers) without wrapper hell from HOCs or Render Props.
- **Co-located Concerns:** Related logic (setup + cleanup in `useEffect`) lives together instead of being split across `componentDidMount`, `componentDidUpdate`, and `componentWillUnmount`.
- **Simpler Mental Model:** No need to deal with `this` binding, constructor boilerplate, or class syntax.
- **Better Minification & Tree-Shaking:** Plain functions minify and optimize better than classes.

### Example

```js
function useWindowWidth() {
  const [width, setWidth] = useState(window.innerWidth);
  useEffect(() => {
    const onResize = () => setWidth(window.innerWidth);
    window.addEventListener("resize", onResize);
    return () => window.removeEventListener("resize", onResize);
  }, []);
  return width;
}
```

## 25. What's the difference between `.call` and `.apply` in JavaScript?

**Meta:** JavaScript · Easy

### Answer & Detail

Both invoke a function immediately with an explicit `this` value. The **only difference** is how arguments are passed:

- **`.call(thisArg, arg1, arg2, ...)`:** Accepts arguments **individually** (comma-separated).
- **`.apply(thisArg, [arg1, arg2, ...])`:** Accepts arguments as a **single array** (or array-like object).

### Example

```js
function greet(greeting, punctuation) {
  return `${greeting}, ${this.name}${punctuation}`;
}
const user = { name: "Ada" };

greet.call(user, "Hello", "!"); // "Hello, Ada!"
greet.apply(user, ["Hi", "."]); // "Hi, Ada."
```

## 26. What are the rules of React hooks?

**Meta:** React · Medium

### Answer & Detail

1. **Only call Hooks at the top level:** Never call Hooks inside loops, conditions, nested functions, or `try`/`catch` blocks. React relies on the **exact call order** of Hooks on every render to map each Hook to its internal state slot.
2. **Only call Hooks from React functions:** Call them only inside React function components or custom Hooks (functions starting with `use`).

### Example

```js
// Bad: conditional hook breaks call order
if (isLoggedIn) {
  const [name, setName] = useState("");
}

// Good: call unconditionally, branch inside the hook or render
const [name, setName] = useState("");
useEffect(() => {
  if (isLoggedIn) fetchProfile();
}, [isLoggedIn]);
```

## 27. Explain `Function.prototype.bind` in JavaScript

**Meta:** JavaScript, OOP · Medium

### Answer & Detail

`bind(thisArg, ...args)` returns a **new function** whose `this` keyword is permanently set to `thisArg`, with optional leading arguments pre-filled (partial application). Unlike `.call()` and `.apply()`, it does **not** invoke the function immediately.

### Example

```js
const moduleObj = {
  x: 42,
  getX() {
    return this.x;
  },
};

const unbound = moduleObj.getX;
unbound(); // undefined (lost `this`)

const bound = moduleObj.getX.bind(moduleObj);
bound(); // 42
```

## 28. What is the difference between `useEffect` and `useLayoutEffect` in React?

**Meta:** React · Medium

### Answer & Detail

| Feature          | `useEffect`                                                 | `useLayoutEffect`                                                         |
| ---------------- | ----------------------------------------------------------- | ------------------------------------------------------------------------- |
| Timing           | Runs **asynchronously after** the browser paints the screen | Runs **synchronously after** DOM mutations, **before** the browser paints |
| Blocks painting? | No                                                          | Yes                                                                       |
| Use case         | Data fetching, subscriptions, logging, timers               | Measuring DOM layout (`getBoundingClientRect`), preventing visual flicker |

### Example

```js
useLayoutEffect(() => {
  // Measure element height before paint so tooltip positions without flickering
  const { height } = ref.current.getBoundingClientRect();
  setTooltipHeight(height);
}, []);
```

## 29. What advantage is there for using the JavaScript arrow syntax for a method in a constructor?

**Meta:** JavaScript · Medium

### Answer & Detail

Arrow functions **lexically bind `this`** to the class/constructor instance at creation time. Passing the method around as a callback (e.g., to `setTimeout` or a DOM event listener) won't lose its `this` context.

_Trade-off:_ Each instance gets its own copy of the arrow function in memory, rather than sharing a single method on the prototype.

### Example

```js
class Counter {
  constructor() {
    this.count = 0;
    this.inc = () => {
      this.count++;
    };
  }
}
const c = new Counter();
setTimeout(c.inc, 100); // `this` is still `c`!
```

## 30. What is the purpose of callback function argument format of `setState()` in React and when should it be used?

**Meta:** React · Medium

### Answer & Detail

Passing an updater function `setCount(prev => prev + 1)` gives you access to the **latest queued state**, even when multiple state updates are batched in the same event handler. Use it whenever the **next state depends on the previous state**.

### Example

```js
// Bad: both read the same stale `count` (increments by 1, not 2)
setCount(count + 1);
setCount(count + 1);

// Good: queues functional updates (increments by 2)
setCount((prev) => prev + 1);
setCount((prev) => prev + 1);
```

## 31. Explain how prototypal inheritance works in JavaScript

**Meta:** JavaScript, OOP · Medium

### Answer & Detail

Every JavaScript object has an internal `[[Prototype]]` link referencing another object (or `null`). When you access a property or method on an object:

1. JS checks if the object itself owns that property.
2. If not, it walks up the **prototype chain** (`obj.__proto__` → `proto.__proto__` → ...) until it finds the property or hits `null` (returning `undefined`).

### Example

```js
const animal = {
  speak() {
    return `${this.name} makes a noise.`;
  },
};
const dog = Object.create(animal);
dog.name = "Rex";
dog.speak(); // "Rex makes a noise." (found on `animal`)
```

## 32. What does the dependency array of `useEffect` affect?

**Meta:** React · Medium

### Answer & Detail

The dependency array tells React **when to re-run** the effect (and its previous cleanup function):

- **Omitted:** Runs after **every** render.
- **Empty array `[]`:** Runs **once** after the initial mount (cleanup runs on unmount).
- **Populated `[a, b]`:** Runs on mount, and again whenever any dependency fails an `Object.is(prev, next)` comparison.

### Example

```js
useEffect(() => {
  document.title = `Count: ${count}`;
}, [count]); // Re-runs only when `count` changes
```

## 33. Difference between: `function Person(){}`, `const person = Person()`, and `const person = new Person()` in JavaScript

**Meta:** JavaScript, OOP · Medium

### Answer & Detail

- **`function Person() {}`:** A **function declaration** defining `Person`.
- **`const person = Person()`:** Invokes `Person` as a **regular function**. `this` is `undefined` (strict) or `window` (sloppy), and `person` holds the explicit return value (`undefined` if none).
- **`const person = new Person()`:** Invokes `Person` as a **constructor**. It creates a new empty object linked to `Person.prototype`, binds `this` to it, executes the body, and returns the new object (unless the constructor explicitly returns another object).

### Example

```js
function Person(name) {
  this.name = name;
}
const p1 = new Person("Ada"); // Person { name: 'Ada' }
const p2 = Person("Grace"); // undefined (throws in strict mode)
```

## 34. What is the `useRef` hook in React and when should it be used?

**Meta:** React · Medium

### Answer & Detail

`useRef(initialValue)` returns a mutable ref object `{ current: initialValue }` that **persists across renders** without triggering a re-render when mutated.

**Common use cases:**

1. Accessing DOM elements directly (focusing an input, scrolling, measuring dimensions).
2. Storing mutable values that don't affect rendered UI (timer IDs, previous values, WebSocket instances).

### Example

```js
function TextInput() {
  const inputRef = useRef(null);
  return (
    <>
      <input ref={inputRef} />
      <button onClick={() => inputRef.current?.focus()}>Focus</button>
    </>
  );
}
```

## 35. Explain the differences on the usage of `foo` between `function foo() {}` and `var foo = function() {}` in JavaScript

**Meta:** JavaScript · Medium

### Answer & Detail

- **`function foo() {}` (Function Declaration):** Hoisted **with its full body**, so `foo()` can be called _before_ it appears in the code.
- **`var foo = function() {}` (Function Expression):** Only the variable `var foo` is hoisted (initialized to `undefined`). Calling `foo()` before the assignment line throws `TypeError: foo is not a function`.

### Example

```js
foo(); // Works! "declared"
function foo() {
  return "declared";
}

bar(); // TypeError: bar is not a function
var bar = function () {
  return "expressed";
};
```

## 36. What is the `useCallback` hook in React and when should it be used?

**Meta:** React · Medium

### Answer & Detail

`useCallback(fn, deps)` memoizes a **function reference** between renders until one of its dependencies changes.

**When to use it:**

- Passing callbacks to child components wrapped in `React.memo`.
- Using a function inside another hook's dependency array (`useEffect`).

_Note:_ Avoid overusing it for simple event handlers on native DOM elements where the memoization cost outweighs the benefit.

### Example

```js
const handleSave = useCallback(
  (id) => {
    saveItem(id, userId);
  },
  [userId],
);
```

## 37. What's a typical use case for anonymous functions in JavaScript?

**Meta:** JavaScript · Medium

### Answer & Detail

Anonymous functions are functions without a name, typically used for short, one-off logic passed directly where needed:

- Callbacks to array methods (`.map`, `.filter`, `.reduce`).
- Event listeners and timers (`setTimeout`).
- Immediately Invoked Function Expressions (IIFEs) to create a private scope.

### Example

```js
const doubled = [1, 2, 3].map((n) => n * 2);
```

## 38. What is the `useMemo` hook in React and when should it be used?

**Meta:** React · Medium

### Answer & Detail

`useMemo(() => compute(), deps)` caches the **return value** of a calculation between renders until its dependencies change.

**When to use it:**

- Expensive computations (filtering/sorting large arrays).
- Stabilizing object/array references passed to `React.memo` children or `useEffect` dependencies.

### Example

```js
const filtered = useMemo(() => {
  return items.filter((item) => item.name.includes(query));
}, [items, query]);
```

## 39. What are the various ways to create objects in JavaScript?

**Meta:** JavaScript · Medium

### Answer & Detail

1. **Object literal:** `const obj = { a: 1 };`
2. **Constructor function with `new`:** `function User(name) { this.name = name; } new User('Ada');`
3. **ES6 Class syntax:** `class User { constructor(name) { this.name = name; } } new User('Ada');`
4. **`Object.create(proto)`:** Creates a new object with the specified prototype.
5. **Factory function:** `const createUser = (name) => ({ name });`
6. **`new Object()`:** Equivalent to `{}` (rarely used).

## 40. What is the `useReducer` hook in React and when should it be used?

**Meta:** React · Medium

### Answer & Detail

`useReducer(reducer, initialState)` is an alternative to `useState` for managing **complex state logic** through dispatched action objects and a pure reducer function `(state, action) => nextState`.

**When to use it:**

- Multiple related sub-values change together.
- The next state depends on the previous state in non-trivial ways.
- You want to centralize state transitions for easier testing and predictability.

### Example

```js
function reducer(state, action) {
  switch (action.type) {
    case "inc":
      return { count: state.count + 1 };
    case "dec":
      return { count: state.count - 1 };
    default:
      return state;
  }
}

const [state, dispatch] = useReducer(reducer, { count: 0 });
```
