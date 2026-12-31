# **JavaScript Internals – 45 Why-Based Interview Questions and Answers**

These questions test whether you understand **why JavaScript behaves the way it does**, not just definitions.

For senior React developer interviews, focus especially on the event loop, closures, references, memory management, asynchronous programming, and rendering performance.

# **1. JavaScript Runtime and Event Loop**

## **1. Why does JavaScript use a single-threaded model?**

JavaScript traditionally executes application code on a single main thread with one call stack.

This simplifies execution because two pieces of JavaScript code don't simultaneously modify the same objects on that thread.

For example:

```javascript
let count = 0;

function increment() {
  count++;
}

increment();
increment();

console.log(count); // 2
```

JavaScript executes these statements sequentially.

**Why is this useful?**

- Simpler execution model.
- Avoids many shared-memory synchronization problems.
- Makes DOM manipulation easier to coordinate.

However, JavaScript environments can use multiple threads internally, including browser workers and Node.js worker threads.

**Interview point:** Single-threaded JavaScript execution does not mean the entire browser or Node.js runtime is single-threaded.

## **2. Why does the event loop exist?**

JavaScript needs to handle asynchronous operations without blocking the main execution thread while waiting for them.

The event loop coordinates:

- Call stack.
- Microtask queue.
- Task queue.
- Browser rendering opportunities.

Example:

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer");
}, 0);

Promise.resolve().then(() => {
  console.log("Promise");
});

console.log("End");
```

Output:

```plaintext
Start
End
Promise
Timer
```

The event loop allows asynchronous callbacks to execute after the current synchronous work finishes.

## **3. Why do microtasks execute before macrotasks?**

Microtasks are designed for promptly continuing asynchronous work after the current JavaScript execution completes.

Examples:

- Promise `.then()`.
- `catch()`.
- `finally()`.
- `queueMicrotask()`.

After a task completes, the runtime normally drains the microtask queue before proceeding to another task or rendering opportunity.

```javascript
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

Output:

```plaintext
A
D
C
B
```

**Important:** A continuously replenished microtask queue can delay rendering and other tasks.

## **4. Why can Promise chains block rendering?**

Promise callbacks execute as microtasks.

If a Promise chain continuously schedules more microtasks, the browser may not get an opportunity to render.

```javascript
function blockWithMicrotasks() {
  Promise.resolve().then(() => {
    blockWithMicrotasks();
  });
}

blockWithMicrotasks();
```

This continuously schedules microtasks and can starve rendering.

Better approach for large workloads:

```javascript
function processItems(items) {
  let index = 0;

  function processChunk() {
    const end = Math.min(index + 100, items.length);

    while (index < end) {
      processItem(items[index]);
      index++;
    }

    if (index < items.length) {
      setTimeout(processChunk, 0);
    }
  }

  processChunk();
}
```

For production applications, consider a Web Worker for CPU-intensive work.

## **5. Why does setTimeout not guarantee exact timing?**

`setTimeout` specifies a minimum delay before a callback becomes eligible to run, not an exact execution time.

```javascript
setTimeout(() => {
  console.log("Executed");
}, 1000);
```

The callback can execute later because:

- The call stack is busy.
- Microtasks are pending.
- Other tasks are executing.
- Browser background-tab throttling applies.

For accurate elapsed-time measurements, use:

```javascript
const start = performance.now();
```

Don't use timer callbacks as a precise clock.

## **6. Why can long-running tasks freeze the UI?**

JavaScript and browser rendering often share the main thread.

A long-running synchronous function prevents the browser from processing input and rendering updates.

```javascript
function expensiveCalculation() {
  const start = Date.now();

  while (Date.now() - start < 5000) {
    // Blocks the main thread
  }
}
```

During execution:

- Buttons may not respond.
- Scrolling becomes unresponsive.
- Animations can freeze.
- Rendering is delayed.

Solutions:

- Break work into smaller chunks.
- Use Web Workers.
- Virtualize large lists.
- Optimize algorithms.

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

## **8. Why are closures powerful in JavaScript?**

A closure allows a function to retain access to variables from its lexical environment even after the outer function finishes.

```javascript
function createCounter() {
  let count = 0;

  return function increment() {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

Why useful?

- Private state.
- Data encapsulation.
- Memoization.
- Debouncing.
- Event handlers.
- Custom hooks.

## **9. Why can stale closures create bugs?**

A closure captures access to the variables from the lexical environment in which it was created.

In React, each render creates its own state and callback environment.

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      console.log(count);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <button onClick={() => setCount((c) => c + 1)}>Increment</button>;
}
```

The interval continues to see the initial `count` value because the effect runs only once.

Fix:

```javascript
useEffect(() => {
  const timer = setInterval(() => {
    setCount((c) => c + 1);
  }, 1000);

  return () => clearInterval(timer);
}, []);
```

The functional state update uses the latest queued state.

## **10. Why does lexical scope matter?**

Lexical scope determines variable accessibility based on where code is written.

```javascript
const name = "Global";

function outer() {
  const name = "Outer";

  function inner() {
    console.log(name);
  }

  inner();
}

outer(); // Outer
```

JavaScript resolves variables by looking through the lexical scope chain.

It does not determine scope based on where the function is called.

This is important for closures, callbacks, modules, and React components.

## **11. Why does hoisting happen?**

JavaScript creates execution environments before executing code.

During environment creation, declarations are registered.

```javascript
console.log(name);

var name = "React";
```

Output:

```plaintext
undefined
```

Conceptually:

```javascript
var name;

console.log(name);

name = "React";
```

Function declarations are also available before their textual position:

```javascript
sayHello();

function sayHello() {
  console.log("Hello");
}
```

This is a result of declaration instantiation, not literal source-code movement.

## **12. Why are variables hoisted differently with var, let, and const?**

Because they have different declaration and initialization rules.

| Feature                        | var         | let   | const |
| ------------------------------ | ----------- | ----- | ----- |
| Scope                          | Function    | Block | Block |
| Hoisted                        | Yes         | Yes   | Yes   |
| Initialized before declaration | `undefined` | No    | No    |
| Reassignment                   | Yes         | Yes   | No    |
| Redeclaration in same scope    | Yes         | No    | No    |

Example:

```javascript
console.log(a); // undefined
var a = 10;

console.log(b); // ReferenceError
let b = 20;

console.log(c); // ReferenceError
const c = 30;
```

`let` and `const` are registered during environment creation but cannot be accessed before initialization.

## **13. Why does temporal dead zone exist?**

The temporal dead zone (TDZ) prevents accessing a `let` or `const` variable before its declaration is evaluated.

```javascript
{
  console.log(value);

  let value = 100;
}
```

Result:

```plaintext
ReferenceError
```

Why useful?

- Prevents accidental access to uninitialized variables.
- Encourages predictable declaration order.
- Helps catch programming mistakes early.

## **14. Why does this behave differently in arrow functions?**

Normal functions determine `this` based on how they are called.

Arrow functions inherit `this` lexically from their surrounding scope.

```javascript
const user = {
  name: "React",

  normalFunction() {
    console.log(this.name);
  },

  arrowFunction: () => {
    console.log(this.name);
  },
};

user.normalFunction(); // React
user.arrowFunction(); // Usually undefined in a module
```

Arrow functions don't have their own `this`, `arguments`, or `prototype` property.

Use arrow functions for callbacks that should preserve surrounding `this`.

## **15. Why does bind change function context?**

`bind()` creates a new function with a predetermined `this` value and optionally prefilled arguments.

```javascript
const user = {
  name: "React",
};

function greet() {
  console.log(this.name);
}

const boundGreet = greet.bind(user);

boundGreet(); // React
```

Unlike `call()` and `apply()`, `bind()` doesn't execute the function immediately.

It returns a new function.

## **16. Why do functions behave like objects in JavaScript?**

Functions are first-class objects.

They can:

- Be assigned to variables.
- Be passed as arguments.
- Be returned from other functions.
- Have properties.
- Be stored in arrays and objects.

```javascript
function greet() {
  return "Hello";
}

greet.message = "Welcome";

console.log(greet.message);
```

This makes higher-order functions, callbacks, closures, and functional programming possible.

# **3. Prototypes and Data Structures**

## **17. Why does prototype inheritance exist?**

Prototype inheritance allows objects to reuse properties and methods from other objects.

```javascript
const animal = {
  eat() {
    console.log("Eating");
  },
};

const dog = Object.create(animal);

dog.bark = function () {
  console.log("Barking");
};

dog.eat(); // Eating
dog.bark(); // Barking
```

Instead of copying methods into every object, JavaScript can look up properties through the prototype chain.

This supports code reuse and delegation.

## **18. Why is&#x20;**`__proto__`**&#x20;different from&#x20;**`prototype`**?**

They serve different purposes.

| `prototype`                                | `__proto__`                                  |
| ------------------------------------------ | -------------------------------------------- |
| Property on constructor functions          | Legacy accessor for an object's prototype    |
| Used when creating objects with `new`      | Reads or sets an object's prototype          |
| Exists on ordinary constructible functions | Usually inherited through `Object.prototype` |

Example:

```javascript
function User() {}

const user = new User();

console.log(User.prototype === Object.getPrototypeOf(user));
// true
```

Important:

- `User.prototype` is the object used as the prototype for instances created by `new User()`.
- `Object.getPrototypeOf(user)` returns the actual prototype of `user`.
- Prefer `Object.getPrototypeOf()` over `__proto__`.

## **19. Why do arrays perform differently from objects?**

Arrays are specialized objects designed for indexed collections.

They provide:

- Ordered indexed elements.
- A `length` property.
- Array iteration methods.
- Specialized engine optimizations for common array layouts.

```javascript
const arr = [10, 20, 30];

console.log(arr.length); // 3
```

An ordinary object is primarily designed for key-value properties:

```javascript
const user = {
  name: "React",
  age: 5,
};
```

JavaScript engines optimize arrays differently depending on their element types and layout. Don't assume every array operation is always \\(O(1)\\).

## **20. Why are sparse arrays problematic?**

Sparse arrays contain empty slots rather than actual values.

```javascript
const arr = [];

arr[3] = "React";

console.log(arr.length); // 4
console.log(arr); // [empty × 3, 'React']
```

Problems:

- Some array methods skip empty slots.
- Iteration behavior can be surprising.
- Memory and performance characteristics differ.
- Developers may confuse empty slots with `undefined`.

```javascript
const arr = new Array(3);

console.log(arr.map((x) => x)); // Empty array slots remain
```

Prefer explicit initialization when appropriate:

```javascript
const arr = Array.from({ length: 3 }, () => undefined);
```

# **4. Objects, References and Immutability**

## **21. Why does deep cloning become difficult in JavaScript?**

Because JavaScript objects can contain many different kinds of values and relationships.

Examples:

- Nested objects.
- Circular references.
- Functions.
- Symbols.
- Maps and Sets.
- Dates.
- DOM nodes.
- Class instances.
- Getters and setters.

```javascript
const user = {};
user.self = user;
```

This circular reference cannot be processed by a naive recursive clone without cycle detection.

There is no universal cloning strategy that preserves every possible object behavior.

## **22. Why can JSON.parse(JSON.stringify()) fail for cloning?**

JSON only supports a limited set of data types.

```javascript
const original = {
  date: new Date(),
  value: undefined,
  fn: () => {},
  amount: NaN,
};

const cloned = JSON.parse(JSON.stringify(original));

console.log(cloned);
```

Problems:

| Value                       | JSON behavior              |
| --------------------------- | -------------------------- |
| `undefined` object property | Removed                    |
| Function                    | Removed                    |
| `NaN`                       | Converted to `null`        |
| Date                        | Converted to string        |
| Circular reference          | Throws error               |
| Map / Set                   | Not preserved as Map / Set |

For supported structured values, prefer:

```javascript
const cloned = structuredClone(original);
```

`structuredClone()` supports many built-in types and circular references, but not functions or arbitrary prototype behavior.

## **23. Why does reference equality matter?**

Objects are compared by identity, not by their contents.

```javascript
const a = { name: "React" };
const b = { name: "React" };

console.log(a === b); // false
```

They contain the same data but refer to different objects.

This matters in React because:

- `React.memo` compares props.
- `useEffect` compares dependencies.
- `useMemo` tracks dependencies.
- State updates may be ignored when the new state is `Object.is`-equal to the previous state.

## **24. Why does mutation create hidden bugs?**

Mutation changes an existing object rather than creating a new reference.

```javascript
const user = {
  name: "React",
};

user.name = "JavaScript";
```

Any code holding a reference to `user` now sees the changed value.

In React:

```javascript
const [user, setUser] = useState({
  name: "React",
});

// Incorrect
user.name = "JavaScript";
setUser(user);
```

React may skip the update because the reference hasn't changed.

Correct:

```javascript
setUser((previous) => ({
  ...previous,
  name: "JavaScript",
}));
```

## **25. Why are immutable patterns important in frontend applications?**

Immutability makes state changes easier to detect and reason about.

Benefits:

- Predictable rendering.
- Easier debugging.
- Efficient reference comparisons.
- Easier memoization.
- Easier state history and time-travel debugging.

Example:

```javascript
const updatedCart = cart.map((item) =>
  item.id === selectedId ? { ...item, quantity: item.quantity + 1 } : item,
);
```

Only the changed item receives a new object reference.

**Senior interview point:** Immutability doesn't mean every object must be deeply cloned. Use structural sharing to preserve unchanged references.

# **5. Memory Management and Performance**

## **26. Why can memory leaks happen in JavaScript?**

A memory leak happens when objects are no longer needed but remain reachable.

Common causes:

- Global references.
- Unbounded caches.
- Event listeners.
- Timers.
- Closures retaining large objects.
- Unclosed subscriptions and sockets.

JavaScript uses garbage collection, but garbage collection cannot remove objects that are still reachable through references.

## **27. Why do detached DOM nodes leak memory?**

A detached DOM node is removed from the document but still referenced by JavaScript.

```javascript
let savedNode = document.createElement("div");

document.body.appendChild(savedNode);

document.body.removeChild(savedNode);

// Node is detached but still referenced.
console.log(savedNode);
```

The garbage collector cannot reclaim the node while `savedNode` still references it.

Fix:

```javascript
savedNode = null;
```

This makes the object eligible for collection if no other references exist.

## **28. Why can timers and intervals cause leaks?**

Timer callbacks can retain references to variables and objects.

```javascript
const largeData = new Array(1000000).fill("data");

const timer = setInterval(() => {
  console.log(largeData.length);
}, 1000);
```

The callback references `largeData`, keeping it reachable while the timer remains active.

Cleanup:

```javascript
clearInterval(timer);
```

In React, always clean up timers inside effect cleanup functions.

## **29. Why does garbage collection not clean everything instantly?**

Garbage collection is managed by the JavaScript runtime.

The runtime decides when collection should occur based on memory pressure, allocation patterns, and other implementation details.

Important concepts:

- Reachability.
- Mark-and-sweep.
- Generational collection.
- Incremental and concurrent collection.

Example:

```javascript
let data = {
  name: "React",
};

data = null;
```

The original object may become eligible for collection, but it is not necessarily removed immediately.

**Important:** Garbage collection is not a mechanism for cleaning up external resources such as WebSocket connections, event listeners, or subscriptions. Those need explicit lifecycle management.

## **30. Why does debounce improve performance?**

Debouncing delays execution until events stop occurring for a specified duration.

Example: Search box.

Without debounce:

```plaintext
r
re
rea
reac
react

5 API requests
```

With 400 ms debounce:

```plaintext
react

1 API request
```

Implementation:

```javascript
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(this, args);
    }, delay);
  };
}
```

Useful for:

- Search.
- Autosave.
- Form validation.
- Resize handling.

## **31. Why is throttle useful for heavy events?**

Throttling limits how frequently a function executes.

Example:

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;
      fn.apply(this, args);
    }
  };
}
```

Useful for:

- Scroll events.
- Mouse movement.
- Window resizing.
- Analytics.
- Frequent user interactions.

Difference:

| Debounce             | Throttle                                  |
| -------------------- | ----------------------------------------- |
| Waits for inactivity | Limits execution frequency                |
| Search               | Scroll tracking                           |
| Autosave             | Mouse movement                            |
| Executes after pause | Executes periodically according to policy |

There are multiple throttle variants, including leading, trailing, and leading-plus-trailing behavior.

# **6. Promises and Asynchronous JavaScript**

## **32. Why does async/await still use Promises internally?**

`async` functions always return a Promise.

```javascript
async function getUser() {
  return { name: "React" };
}

console.log(getUser());
```

The returned value is wrapped in a fulfilled Promise.

Equivalent conceptual behavior:

```javascript
function getUser() {
  return Promise.resolve({
    name: "React",
  });
}
```

`await` pauses the surrounding async function until the Promise settles. It does not block the JavaScript main thread.

## **33. Why can async functions create race conditions?**

Because asynchronous operations may complete in a different order from the order in which they started.

Example:

```javascript
async function search(query) {
  const response = await fetch(`/api/search?q=${query}`);

  return response.json();
}
```

Imagine:

```plaintext
Request 1: React
Request 2: Redux

Request 2 finishes first.
Request 1 finishes later.
```

The old React response might overwrite the newer Redux result.

Fix with `AbortController`:

```javascript
let controller;

async function search(query) {
  controller?.abort();

  controller = new AbortController();

  const response = await fetch(`/api/search?q=${encodeURIComponent(query)}`, {
    signal: controller.signal,
  });

  return response.json();
}
```

In production, also protect state updates with request identity or query keys.

## **34. Why does Promise.all fail fast?**

`Promise.all()` rejects when one of its input Promises rejects.

```javascript
const result = await Promise.all([
  Promise.resolve("A"),
  Promise.reject("Failed"),
  Promise.resolve("C"),
]);
```

The aggregate Promise rejects with the first rejection it observes.

It is useful when all operations are required for success.

Important: It does not automatically cancel the remaining operations.

## **35. Why does Promise.allSettled behave differently?**

Sometimes an application needs every operation's outcome, even if some fail.

```javascript
const results = await Promise.allSettled([
  Promise.resolve("Restaurant"),
  Promise.reject("Menu API failed"),
  Promise.resolve("Cart"),
]);

console.log(results);
```

Result conceptually:

```javascript
[
  { status: "fulfilled", value: "Restaurant" },
  { status: "rejected", reason: "Menu API failed" },
  { status: "fulfilled", value: "Cart" },
];
```

Use it when independent API calls should be handled separately.

Example: A dashboard can display restaurant information even if recommendations fail.

## **36. Why are generators useful?**

Generators can pause and resume execution.

They use `function*` and `yield`.

```javascript
function* numbers() {
  yield 1;
  yield 2;
  yield 3;
}

const iterator = numbers();

console.log(iterator.next());
console.log(iterator.next());
console.log(iterator.next());
```

Generators are useful for:

- Lazy iteration.
- Custom iterators.
- Processing large sequences.
- Controlling execution flow.
- Some state-machine implementations.

Unlike ordinary functions, they don't execute their entire body immediately when called.

# **7. JavaScript Language Features and Type System**

## **37. Why does optional chaining improve reliability?**

Optional chaining safely accesses properties when an intermediate value might be `null` or `undefined`.

Without it:

```javascript
const city = user && user.address && user.address.city;
```

With it:

```javascript
const city = user?.address?.city;
```

It prevents a TypeError caused by accessing a property on `null` or `undefined`.

Important: It doesn't validate whether the returned value is meaningful.

## **38. Why can destructuring create undefined errors?**

Destructuring expects the source value to have the required structure.

```javascript
const { name } = undefined;
```

This throws a TypeError.

Default values help:

```javascript
const { name } = user || {};
```

For nested structures:

```javascript
const { address: { city = "Unknown" } = {} } = user || {};
```

However, API responses should ideally be validated at runtime rather than relying only on destructuring defaults.

## **39. Why do floating-point precision issues happen?**

JavaScript uses IEEE 754 binary floating-point numbers for ordinary `Number` values.

Some decimal fractions cannot be represented exactly in binary.

```javascript
console.log(0.1 + 0.2);
```

Output:

```plaintext
0.30000000000000004
```

For money calculations, use integer minor units:

```javascript
const price = 1000; // ₹10.00 in paise
const tax = 180; // ₹1.80

const total = price + tax;

console.log(total); // 1180
```

For more complex financial calculations, use an appropriate decimal arithmetic library.

## **40. Why is NaN not equal to itself?**

`NaN` represents an invalid or unrepresentable numeric result.

Its equality semantics are unusual:

```javascript
console.log(NaN === NaN); // false
```

Use:

```javascript
Number.isNaN(NaN); // true
```

Or:

```javascript
Object.is(NaN, NaN); // true
```

This behavior follows JavaScript's numeric equality rules.

## **41. Why does == behave differently from ===?**

`==` performs type coercion when comparing values of different types.

`===` compares without coercing types.

```javascript
console.log(5 == "5"); // true
console.log(5 === "5"); // false
```

Another example:

```javascript
console.log(false == 0); // true
console.log(false === 0); // false
```

Prefer `===` for predictable comparisons.

One useful exception is intentional nullish comparison:

```javascript
if (value == null) {
  // Matches null or undefined
}
```

## **42. Why are type coercion bugs common in JavaScript?**

JavaScript is dynamically typed and performs implicit conversions in several operations.

```javascript
console.log("5" + 2); // "52"
console.log("5" - 2); // 3
console.log(true + 1); // 2
```

The same values can behave differently depending on the operator.

Prevention:

- Use strict equality.
- Validate external inputs.
- Convert types explicitly.
- Use TypeScript for static checking.
- Use runtime validation libraries for API responses.

# **8. Objects, Recursion and Rendering**

## **43. Why does Object.freeze not create deep immutability?**

`Object.freeze()` freezes only the immediate object's properties.

Nested objects can still be mutated.

```javascript
const user = Object.freeze({
  name: "React",
  address: {
    city: "Pune",
  },
});

user.address.city = "Mumbai";

console.log(user.address.city); // Mumbai
```

The outer object is frozen, but its nested address object is not.

For nested immutable data, use:

- Immutable update patterns.
- Recursive freezing where appropriate.
- Immutable data libraries.
- Controlled state updates.

## **44. Why can recursion become dangerous?**

Recursion can create excessive call-stack usage.

It can also:

- Cause stack overflow.
- Repeat work unnecessarily.
- Create exponential time complexity.
- Become difficult to debug.

Example:

```javascript
function fibonacci(n) {
  if (n <= 1) return n;

  return fibonacci(n - 1) + fibonacci(n - 2);
}
```

This naive implementation has exponential time complexity.

Use memoization:

```javascript
function fibonacci(n, memo = {}) {
  if (n <= 1) return n;

  if (memo[n] !== undefined) {
    return memo[n];
  }

  memo[n] = fibonacci(n - 1, memo) + fibonacci(n - 2, memo);

  return memo[n];
}
```

This reduces the time complexity to \\(O(n)\\), although recursion still uses stack space.

## **45. Why do synchronous loops block rendering?**

Because JavaScript runs synchronous code to completion before the browser can process another task or get a rendering opportunity.

Example:

```javascript
function processLargeArray() {
  for (let i = 0; i < 1000000000; i++) {
    // Heavy calculation
  }
}
```

React cannot make the browser paint while this synchronous function occupies the main thread.

Solutions:

**Option 1: Chunk processing**

```javascript
function processInChunks(items) {
  let index = 0;

  function run() {
    const end = Math.min(index + 500, items.length);

    while (index < end) {
      processItem(items[index]);
      index++;
    }

    if (index < items.length) {
      setTimeout(run, 0);
    }
  }

  run();
}
```

**Option 2: Web Worker**

Move CPU-heavy calculations away from the main thread.

**Option 3: Virtualization**

Render only visible list items instead of thousands of DOM nodes.

# **Quick revision – 45 concepts**

| Topic | Key concept to remember                                   |
| ----- | --------------------------------------------------------- |
| 1–7   | Single-threaded execution, event loop, queues, call stack |
| 8–16  | Closures, lexical scope, hoisting, `this`, functions      |
| 17–20 | Prototype chain, arrays, sparse arrays                    |
| 21–25 | Cloning, references, mutation, immutability               |
| 26–31 | Garbage collection, memory leaks, debounce, throttle      |
| 32–36 | Promises, async/await, races, generators                  |
| 37–42 | Optional chaining, destructuring, coercion, precision     |
| 43–45 | Freeze, recursion, main-thread blocking                   |

# **Test your understanding**

Try these senior-level output questions before revealing the answers.

**JavaScript output challenge**

**Question 1**

What is the output?

console.log('A');\
setTimeout(() => console.log('B'), 0);\
Promise.resolve().then(() => console.log('C'));\
console.log('D');

Correct output

**A, D, C, B**

Synchronous statements run first, then microtasks, then the timer task.

Hide answer

**Question 2**

What is the output?

let a = { value: 10 };\
let b = a;\
b.value = 20;\
console.log(a.value);

Correct output

**20**

Both variables reference the same object.

Hide answer

**Question 3**

What is the output?

console.log(typeof NaN);\
console.log(NaN === NaN);

Correct output

**number, false**

NaN is a special numeric value and is not equal to itself under strict equality.

Hide answer

**Question 4**

What is the output?

for (var i = 0; i < 3; i++) {\
&#x20; setTimeout(() => console.log(i), 0);\
}

Correct output

**3, 3, 3**

var is function-scoped. All callbacks reference the same final i binding.

Hide answer

**Question 5**

What is the output?

const obj = Object.freeze({ nested: { x: 1 } });\
obj.nested.x = 5;\
console.log(obj.nested.x);

Correct output

**5**

Object.freeze is shallow; the nested object remains mutable.

Hide answer

**My recommendation for senior React interviews:** Give extra study time to questions 1–7, 8–10, 23–29, and 32–35. These concepts frequently appear in real production debugging scenarios involving React rendering, stale state, API races, memory leaks, and application performance.

# **React Performance & Rendering Internals – 45 Why-Based Interview Questions**

These are senior React developer interview questions. The important thing is to understand what happens internally, why performance problems occur, and how to solve them in real applications.

We'll use practical examples from a restaurant application, including restaurant listings, cart updates, search, and live order tracking.

# **1. React Rendering and Reconciliation**

## **1. Why does a component re-render?**

A React component can re-render when:

1. Its state changes.
2. Its parent re-renders.
3. A Context value it consumes changes.
4. An external store subscription notifies it.
5. Its props change as part of a parent render.

Example:

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  return <button onClick={() => setCount(count + 1)}>{count}</button>;
}
```

When `count` changes, React schedules an update and renders the component again.

**Important:** A re-render does not necessarily mean the DOM changes. React compares the rendered result and commits necessary DOM updates.

## **2. Why do state updates feel asynchronous?**

React state behaves as a snapshot for each render.

Calling a state setter requests another render; it doesn't change the state variable inside the currently executing function.

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  function increment() {
    setCount(count + 1);

    console.log(count); // 0
  }

  return <button onClick={increment}>{count}</button>;
}
```

The current handler still sees `count = 0`.

For updates based on previous state:

```javascript
setCount((previous) => previous + 1);
```

This is particularly important when several updates are queued.

## **3. Why can stale closures create bugs?**

Functions retain access to variables from the render in which they were created.

```javascript
function Counter() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCount(count + 1);
    }, 1000);

    return () => clearInterval(timer);
  }, []);

  return <h2>{count}</h2>;
}
```

The interval captures the initial `count`, so it repeatedly requests the same update.

Fix:

```javascript
setCount((previous) => previous + 1);
```

Alternatively, synchronize the effect with the necessary dependencies or use a ref when the callback needs access to the latest value without resubscribing.

## **4. Why does React batch updates?**

React batches multiple state updates to reduce unnecessary rendering work.

```javascript
function handleClick() {
  setName("React");
  setAge(20);
  setActive(true);
}
```

Instead of rendering separately for every setter, React can process these updates together.

Benefits:

- Fewer render passes.
- Less reconciliation work.
- Better UI responsiveness.

React 18 and later support automatic batching in more situations, including Promise callbacks and timers when using modern roots.

## **5. Why are keys important in list rendering?**

Keys help React identify which list item corresponds to which previous item.

```javascript
restaurants.map((restaurant) => (
  <RestaurantCard key={restaurant.id} restaurant={restaurant} />
));
```

Keys allow React to match items when lists are inserted, deleted, or reordered.

They should be:

- Unique among siblings.
- Stable between renders.
- Associated with the actual data item.

## **6. Why can wrong keys break reconciliation?**

Consider using array indexes as keys:

```javascript
items.map((item, index) => <input key={index} defaultValue={item.name} />);
```

Suppose the first item is removed.

React may reuse the component instance previously associated with index 0 for a different item.

This can cause:

- Incorrect input values.
- State appearing on the wrong row.
- Unexpected component reuse.
- Incorrect focus or selection behavior.

Better:

```javascript
items.map((item) => <input key={item.id} defaultValue={item.name} />);
```

**Senior interview point:** Keys define identity within a parent's list, not simply uniqueness across the entire application.

# **2. Memory, Context and Large Lists**

## **7. Why do memory leaks happen?**

A memory leak occurs when objects that are no longer needed remain reachable.

Common React causes:

- Unremoved event listeners.
- Unclosed WebSockets.
- Uncleaned timers.
- Subscriptions without cleanup.
- Unbounded caches.
- Closures retaining large objects.

Example:

```javascript
useEffect(() => {
  const socket = new WebSocket(url);

  return () => {
    socket.close();
  };
}, [url]);
```

The cleanup ensures the old connection is closed when the effect is replaced or the component unmounts.

## **8. Why does unnecessary Context usage hurt performance?**

When a Context provider's value changes, components consuming that Context are updated.

Example:

```javascript
<AuthContext.Provider
  value={{
    user,
    theme,
    cart,
    notifications,
  }}
>
  {children}
</AuthContext.Provider>
```

A cart update creates a new provider value and can cause all consumers of that Context to update, even consumers only interested in the theme.

Better:

```javascript
<AuthContext.Provider value={authValue}>
  <ThemeContext.Provider value={themeValue}>
    <CartContext.Provider value={cartValue}>{children}</CartContext.Provider>
  </ThemeContext.Provider>
</AuthContext.Provider>
```

Split Context by responsibility and update frequency.

For more complex shared state, consider Redux Toolkit or a selector-based external store.

## **9. Why does rendering large lists become slow?**

Rendering thousands of elements creates substantial work for:

- React reconciliation.
- DOM node creation.
- Style calculation.
- Layout.
- Painting.
- Memory allocation.

Example:

```javascript
restaurants.map((item) => <RestaurantCard key={item.id} item={item} />);
```

If there are 50,000 restaurants, rendering all of them is unnecessary when only a small portion is visible.

## **10. Why does virtualization improve performance?**

Virtualization renders only the visible items plus a small overscan region.

**Normal list**

All 10,000 records represented in the DOM

**Virtualized list**

Only visible rows and overscan rendered

Illustrative visualization: green represents the visible region.

Popular libraries:

- `react-window`
- TanStack Virtual

Virtualization reduces DOM and rendering work, but it doesn't automatically reduce the amount of data fetched from the server.

Use server-side pagination and virtualization together for very large datasets.

# **3. Browser Rendering and Animation**

## **11. Why does layout thrashing happen?**

Layout thrashing happens when JavaScript repeatedly alternates between changing layout-related styles and reading layout measurements.

Bad example:

```javascript
elements.forEach((element) => {
  element.style.width = "200px";

  console.log(element.offsetWidth);
});
```

Each measurement may force the browser to calculate layout after a style change.

Better: Batch writes and reads.

```javascript
elements.forEach((element) => {
  element.style.width = "200px";
});

const widths = elements.map((element) => element.offsetWidth);
```

## **12. Why are repaint and reflow expensive?**

They represent different stages of browser rendering.

- **Reflow/layout:** Calculates element geometry and positions.
- **Repaint:** Updates visual appearance such as colors and shadows.
- **Composite:** Combines rendered layers into the final frame.

A layout change can trigger more downstream work.

For example:

```javascript
element.style.width = "500px";
```

This may require layout and repaint.

Whereas:

```javascript
element.style.backgroundColor = "red";
```

Usually requires repaint but not layout.

The exact rendering work depends on the browser and element.

## **13. Why do animations lag?**

Animations can lag when the browser cannot produce frames within the available frame budget.

At 60 Hz, the target is approximately 16.67 ms per frame.

Common reasons:

- Expensive JavaScript.
- Forced layouts.
- Large paint areas.
- Excessive DOM nodes.
- Heavy shadows and filters.
- Too many simultaneously animated elements.

Use Chrome DevTools Performance to inspect dropped frames and long tasks.

## **14. Why is transform smoother than top/left?**

Changing `top` or `left` can require layout calculations.

Transforms generally change visual position without changing normal document flow.

Less ideal:

```css
.card {
  position: relative;
  animation: move 1s infinite;
}

@keyframes move {
  to {
    left: 100px;
  }
}
```

Often better:

```css
.card {
  animation: move 1s infinite;
}

@keyframes move {
  to {
    transform: translateX(100px);
  }
}
```

Transforms can often be handled by compositing, avoiding repeated layout.

## **15. Why does requestAnimationFrame improve animations?**

`requestAnimationFrame()` schedules a callback before the browser's next repaint opportunity.

```javascript
function animate() {
  element.style.transform = `translateX(${position}px)`;

  position += 2;

  requestAnimationFrame(animate);
}

requestAnimationFrame(animate);
```

Benefits:

- Synchronizes updates with browser rendering.
- Avoids unnecessary timer-based updates.
- Can adapt to display refresh rates.
- Usually pauses or gets throttled in background tabs.

For production animation, calculate movement using the callback's timestamp rather than assuming every frame takes the same amount of time.

# **4. Event Loop and JavaScript Execution**

## **16. Why do microtasks execute before macrotasks?**

Microtasks are processed after the current JavaScript execution completes, before the runtime proceeds to another task.

```javascript
console.log("A");

setTimeout(() => console.log("B"), 0);

Promise.resolve().then(() => console.log("C"));

console.log("D");
```

Output:

```plaintext
A
D
C
B
```

This ordering allows Promise continuations to execute promptly.

However, excessive microtasks can starve rendering and other tasks.

## **17. Why does the event loop matter so much?**

JavaScript needs to coordinate synchronous code and asynchronous operations.

The event loop allows the runtime to process:

- User input.
- Timer callbacks.
- Promise continuations.
- Network callbacks.
- Rendering opportunities.

Without it, applications would need to block while waiting for asynchronous operations.

## **18. Why can long JavaScript tasks freeze the UI?**

Because the browser main thread cannot process input and rendering while executing a long synchronous task.

```javascript
for (let i = 0; i < 1_000_000_000; i++) {
  // Expensive work
}
```

Solutions:

- Chunk processing.
- Web Workers.
- Better algorithms.
- Virtualization.
- Avoid expensive synchronous computations during rendering.

# **5. SSR, Hydration and Code Splitting**

## **19. Why does hydration fail in SSR applications?**

Hydration connects React's client-side behavior to HTML already rendered on the server.

React expects the initial client render to match the server-generated HTML.

If they differ, React can report hydration errors.

Example:

```javascript
function Clock() {
  return <p>{new Date().toLocaleTimeString()}</p>;
}
```

The server and browser may produce different times.

This can create a hydration mismatch.

## **20. Why do hydration mismatches happen?**

Common reasons:

- Current timestamps.
- Random values.
- Different locale formatting.
- Browser-only APIs used during initial rendering.
- Different server and client data.
- Invalid HTML nesting.
- Environment-dependent rendering.

Example:

```javascript
function Component() {
  const isBrowser = typeof window !== "undefined";

  return <p>{isBrowser ? "Browser" : "Server"}</p>;
}
```

The initial HTML differs.

Better: Render deterministic initial content and move browser-only behavior into an effect when appropriate.

```javascript
function Component() {
  const [isBrowser, setIsBrowser] = useState(false);

  useEffect(() => {
    setIsBrowser(true);
  }, []);

  return <p>{isBrowser ? "Browser" : "Loading"}</p>;
}
```

## **21. Why does code splitting improve performance?**

Code splitting divides a large JavaScript bundle into smaller chunks.

Instead of downloading every feature initially, the application loads only the required code.

```javascript
const CartPage = lazy(() => import("./CartPage"));
```

Benefits:

- Smaller initial JavaScript.
- Reduced parsing and compilation.
- Faster initial loading.
- Features can load on demand.

## **22. Why does lazy loading reduce bundle size?**

Lazy loading defers downloading and evaluating code until it is needed.

For example, users viewing a restaurant page don't necessarily need the order-tracking map code immediately.

```javascript
const OrderMap = lazy(() => import("./OrderMap"));
```

Lazy loading doesn't necessarily reduce the total application code. It reduces the initial code required for a particular route or interaction.

# **6. React Hooks and API Integration**

## **23. Why can useEffect create infinite loops?**

An effect can repeatedly trigger state updates that change one of its dependencies.

```javascript
function Component() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    setCount(count + 1);
  }, [count]);

  return <p>{count}</p>;
}
```

Sequence:

```plaintext
Effect executes
     ↓
State updates
     ↓
Component renders
     ↓
Dependency changes
     ↓
Effect executes again
```

Solutions:

- Remove unnecessary effects.
- Derive values during rendering.
- Correct dependencies.
- Avoid unconditional state updates that change dependencies.

## **24. Why do stale dependencies create bugs?**

An effect or callback may continue using values captured from an earlier render if dependencies are missing.

```javascript
useEffect(() => {
  console.log(userId);
}, []); // Missing userId
```

If `userId` changes, the effect won't rerun.

Correct:

```javascript
useEffect(() => {
  console.log(userId);
}, [userId]);
```

The dependency array tells React when the synchronization needs to be repeated.

## **25. Why can async requests update unmounted components?**

An asynchronous request can finish after the component that started it has unmounted or changed its inputs.

The request itself is independent of the component lifecycle.

Use cleanup:

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadData() {
    try {
      const response = await fetch(url, {
        signal: controller.signal,
      });

      const data = await response.json();
      setData(data);
    } catch (error) {
      if (error instanceof Error && error.name !== "AbortError") {
        setError(error.message);
      }
    }
  }

  loadData();

  return () => controller.abort();
}, [url]);
```

This also prevents an old request from updating the component after the URL changes.

## **26. Why do race conditions happen?**

Because independent asynchronous operations can finish in a different order from their starting order.

Example:

```plaintext
Search: React
Request A starts

Search: Redux
Request B starts

Request B completes
Request A completes
```

Without protection, Request A might overwrite the latest Redux results.

Solutions:

- AbortController.
- Request IDs.
- Latest-query checks.
- Query libraries with query-key isolation.

# **7. DOM and React Architecture**

## **27. Why does excessive DOM depth hurt performance?**

Deep DOM trees can increase the work involved in:

- Style calculation.
- Layout.
- Accessibility-tree processing.
- DOM traversal.
- Browser memory management.

Example:

```html
<div>
  <div>
    <div>
      <div>
        <div>Restaurant</div>
      </div>
    </div>
  </div>
</div>
```

Prefer simpler markup with meaningful semantic elements.

However, depth alone isn't a reliable performance metric. DOM size, selector complexity, layout dependencies, and actual browser work matter more.

## **28. Why is memoization not always beneficial?**

Memoization introduces its own costs:

- Memory usage.
- Dependency comparisons.
- Cache management.
- Code complexity.

Example:

```javascript
const total = useMemo(() => {
  return price * quantity;
}, [price, quantity]);
```

For such a cheap calculation, memoization may provide no meaningful benefit.

Use memoization for expensive calculations or to stabilize references when there is a demonstrated need.

## **29. Why does prop drilling become problematic?**

Prop drilling happens when values are passed through several components that don't actually need them.

```plaintext
App
 |
Header
 |
Navigation
 |
CartButton
 |
CartCount
```

If every component needs to pass `cartCount`, the component APIs become harder to maintain.

Solutions:

- Context.
- Redux Toolkit.
- Component composition.
- External stores with selectors.

Prop drilling isn't always bad. For short component chains, explicit props are often simpler.

# **8. React Fiber and Concurrent Rendering**

## **30. Why does React Fiber exist?**

React Fiber is the internal reconciliation architecture introduced to make rendering work more flexible.

It allows React to:

- Break rendering work into units.
- Prioritize updates.
- Pause and resume render work.
- Abandon outdated render work.
- Support concurrent features.

Fiber represents units of work in React's internal tree.

## **31. Why did React move away from stack reconciliation?**

Traditional stack reconciliation performed rendering work synchronously and recursively.

Large rendering operations could monopolize the main thread.

Fiber introduced a more flexible work model that supports scheduling and prioritization.

It helps React coordinate rendering work rather than treating the entire tree as one indivisible operation.

## **32. Why does concurrent rendering improve UX?**

Concurrent rendering allows React to prepare UI updates without always blocking more urgent interactions.

For example, typing in a search box should remain responsive while a large result list updates.

```javascript
const [query, setQuery] = useState("");
const [isPending, startTransition] = useTransition();

function handleChange(event) {
  const value = event.target.value;

  setQuery(value);

  startTransition(() => {
    setFilteredQuery(value);
  });
}
```

React can prioritize urgent updates over non-urgent transition updates.

**Important:** Concurrent rendering does not mean JavaScript is running on multiple main threads. React can interrupt and restart rendering work between suitable boundaries.

# **9. Advanced Browser Rendering**

## **33. Why does compositing improve animation performance?**

Compositing combines independently rendered layers into the final screen image.

Some animations can update a composited layer without requiring layout or repaint of the entire page.

For example:

```css
.card {
  transform: translateX(100px);
}
```

This can often be handled efficiently by the compositor.

Not every transform automatically creates a separate layer, and excessive layers can also consume memory.

## **34. Why are browser rendering pipelines important?**

They explain how browser content becomes pixels.

**JavaScript / DOM / CSS**

**Style Calculation**

**Layout**

**Paint**

**Composite**

**Screen**

Understanding this pipeline helps diagnose:

- Layout shifts.
- Slow animations.
- Forced synchronous layout.
- Excessive painting.
- Rendering bottlenecks.

## **35. Why can unnecessary re-renders destroy performance?**

Unnecessary rendering becomes costly when many components repeatedly perform expensive work.

Example:

```plaintext
Cart count changes
       ↓
App renders
       ↓
Header renders
       ↓
Restaurant list renders
       ↓
10,000 restaurant rows render
```

Possible solutions:

- Localize state.
- Split components.
- Use Context selectively.
- Apply React.memo where beneficial.
- Virtualize large lists.
- Use selector-based state subscriptions.

Remember: a component rendering doesn't automatically mean the browser repaints its entire DOM.

# **10. Caching, Effects and Long-Running Applications**

## **36. Why does caching improve frontend speed?**

Caching avoids repeating expensive work or downloading the same data unnecessarily.

Examples:

- Browser HTTP cache.
- CDN cache.
- TanStack Query cache.
- Service Worker cache.
- Memoized calculations.

Example:

```javascript
useQuery({
  queryKey: ["restaurant", restaurantId],
  queryFn: fetchRestaurant,
  staleTime: 60_000,
});
```

The query cache can reuse previously fetched data.

However, caching introduces invalidation and stale-data concerns.

## **37. Why can excessive useEffect usage become unpredictable?**

Effects synchronize React with external systems.

Using effects for ordinary calculations and derived state creates unnecessary render cycles and more dependencies to maintain.

Avoid:

```javascript
const [total, setTotal] = useState(0);

useEffect(() => {
  setTotal(price * quantity);
}, [price, quantity]);
```

Prefer:

```javascript
const total = price * quantity;
```

Use effects for:

- Subscriptions.
- Event listeners.
- Timers.
- External APIs.
- Browser integrations.

## **38. Why do frontend applications slow down over time?**

Common causes:

- Memory leaks.
- Unbounded caches.
- Growing DOM trees.
- Too many event listeners.
- Excessive background polling.
- Large application state.
- WebSocket message accumulation.
- Repeated expensive calculations.

For the restaurant application, an order-tracking page could become slower if every WebSocket event is added to an unbounded array.

Solutions:

- Bound historical event storage.
- Clean up connections.
- Batch frequent updates.
- Profile heap usage.
- Virtualize long histories.

## **39. Why should profiling happen before optimization?**

Because performance problems are not always where developers expect them to be.

For example:

- The API might be slow, not React.
- JavaScript execution might be blocking rendering.
- Images might be too large.
- The DOM might be too large.
- A third-party library might dominate bundle size.

Tools:

| Tool                    | Purpose                       |
| ----------------------- | ----------------------------- |
| React DevTools Profiler | Component rendering           |
| Chrome Performance      | Main-thread and browser work  |
| Chrome Memory           | Heap and memory leaks         |
| Chrome Network          | Requests and resource loading |
| Lighthouse              | Page performance audits       |
| Coverage                | Unused CSS and JavaScript     |

**Senior principle:** Measure, identify the bottleneck, optimize, and measure again.

## **40. Why do browsers optimize scrolling separately?**

Scrolling needs to feel responsive even when JavaScript is busy.

Browsers can use compositor-based scrolling for eligible content, allowing some scrolling work to happen without waiting for main-thread JavaScript.

However, certain event handlers, layout dependencies, and scrolling effects can force additional main-thread work.

Keep scroll handlers lightweight and avoid unnecessary synchronous layout measurements.

# **11. Advanced Browser and React Concepts**

## **41. Why are passive event listeners important?**

A touch or wheel event listener may call `preventDefault()` to cancel scrolling.

The browser may need to wait to determine whether the event handler will cancel the default behavior.

A passive listener tells the browser that the handler won't call `preventDefault()`.

```javascript
window.addEventListener("scroll", handleScroll, { passive: true });
```

This can improve scrolling responsiveness for applicable input listeners.

Note: `scroll` events themselves are not cancelable; passive listeners are particularly relevant to touch and wheel listeners.

## **42. Why can synchronous code block rendering?**

JavaScript executes synchronous functions to completion.

The browser cannot process another task or perform the next rendering opportunity while the main thread is occupied by long-running JavaScript.

```javascript
function calculate() {
  for (let i = 0; i < 100000000; i++) {
    // CPU-heavy work
  }
}
```

Use:

- Web Workers.
- Chunked processing.
- Efficient algorithms.
- `requestIdleCallback` for suitable background work.
- Virtualization.

## **43. Why does React schedule updates differently?**

Not all UI updates have equal importance.

For example:

- Typing into an input should be urgent.
- Updating a large filtered list can be non-urgent.
- Showing a navigation response should be prioritized over background rendering.

React uses a scheduling model with priorities and lanes to manage update work.

Example:

```javascript
const [input, setInput] = useState("");
const [search, setSearch] = useState("");

const [isPending, startTransition] = useTransition();

function handleChange(value) {
  setInput(value);

  startTransition(() => {
    setSearch(value);
  });
}
```

The input stays responsive while the larger search update is treated as a transition.

## **44. Why can Context updates trigger unnecessary renders?**

Context consumers subscribe to the provider value.

When that value changes, consumers using that Context are updated even if they only need a field that didn't change.

Example:

```javascript
const value = {
  cart,
  theme,
  user,
};
```

If `cart` changes, the provider value changes too.

Solutions:

1. Split Contexts.
2. Stabilize provider values where appropriate.
3. Separate state and dispatch Contexts.
4. Use selector-based stores for fine-grained subscriptions.

`React.memo` alone does not prevent a component from updating when a Context it consumes changes.

## **45. Why does SSR improve SEO?**

Server-side rendering sends HTML containing meaningful page content before the browser executes all client-side JavaScript.

This can help search engines and other crawlers discover page content.

Example:

**Client-side rendering:**

```html
<div id="root"></div>
```

The page content appears after JavaScript executes.

**Server-side rendering:**

```html
<div id="root">
  <h1>Pizza House</h1>
  <p>Italian restaurant</p>
</div>
```

Benefits:

- Earlier meaningful HTML.
- Better initial content availability.
- Potentially improved search indexing.
- Better sharing previews when metadata is rendered correctly.

SSR does not automatically guarantee better SEO or faster interaction. Metadata, crawlability, content quality, server response time, and hydration performance all matter.

# **Final revision table**

| Questions | Main interview topic                    |
| --------- | --------------------------------------- |
| 1–6       | React rendering and reconciliation      |
| 7–10      | Memory, Context, virtualization         |
| 11–15     | Browser rendering and animation         |
| 16–18     | Event loop and JavaScript execution     |
| 19–22     | SSR, hydration, code splitting          |
| 23–26     | Hooks, effects, async requests          |
| 27–29     | DOM architecture and prop drilling      |
| 30–32     | Fiber and concurrent rendering          |
| 33–35     | Compositing and rendering pipeline      |
| 36–40     | Caching, effects, profiling             |
| 41–45     | Browser optimization and advanced React |

# **Senior React interview challenge**

Try these five practical scenarios:

**Senior interview practice**

5/5 answers revealed

**1. A cart count changes, and all 10,000 restaurant cards render again. How would you fix it?**

Move cart state away from the restaurant-list subtree, split Context by update frequency, use selector-based subscriptions where necessary, and profile expensive cards before applying React.memo.

Hide answer

**2. The UI freezes while filtering 50,000 restaurant records. What architecture would you choose?**

Server-side filtering and pagination for large datasets. If client-side computation is required, use a Web Worker, deferred updates, and virtualized rendering.

Hide answer

**3. An animation drops frames while scrolling. How do you debug it?**

Record a Chrome Performance trace, inspect long tasks, layout and paint activity, check scroll handlers, avoid forced layout, and use transforms or requestAnimationFrame where appropriate.

Hide answer

**4. Your SSR page works in development but reports hydration mismatches in production.**

Compare server and initial client output. Look for timestamps, random values, locale differences, browser-only APIs, different data and invalid HTML nesting. Make initial rendering deterministic.

Hide answer

**5. The order-tracking page gets slower after 30 minutes.**

Inspect heap snapshots, WebSocket subscriptions, event listeners, timers and retained messages. Bound event history, clean up subscriptions, and profile repeated rendering.

Hide answer

**Key takeaway:** A senior React developer should understand three layers together:

1. **React:** Rendering, reconciliation, state, Fiber, scheduling.
2. **JavaScript:** Closures, event loop, asynchronous execution, memory.
3. **Browser:** DOM, layout, paint, compositing, networking.

Most real-world frontend performance problems happen at the boundaries between these three layers.
