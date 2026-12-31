# **Part 1: JavaScript engine and event loop (1–10)**

## **1. Why does **`await`** inside a loop sometimes block UI responsiveness even though JavaScript is single-threaded?**

Consider:

```javascript
async function processItems(items) {
  for (const item of items) {
    await Promise.resolve();
    calculate(item);
  }
}
```

A common misconception is that `await` always gives the browser an opportunity to render.

It doesn't.

When an awaited Promise is already fulfilled, the continuation is scheduled as a microtask. The event loop processes microtasks before moving on to another task and its next rendering opportunity.

If the loop processes thousands of immediately fulfilled Promises, it can keep generating microtasks and delay rendering.

**Example of the problem:**

```javascript
async function processLargeArray(items) {
  for (const item of items) {
    await Promise.resolve();
    expensiveCalculation(item);
  }
}
```

Although each iteration yields to a microtask, it doesn't necessarily yield to browser rendering.

**Better approach: yield to a future task periodically.**

```javascript
const yieldToBrowser = () => new Promise((resolve) => setTimeout(resolve, 0));

async function processInChunks(items) {
  const chunkSize = 100;

  for (let i = 0; i < items.length; i += chunkSize) {
    const chunk = items.slice(i, i + chunkSize);

    for (const item of chunk) {
      expensiveCalculation(item);
    }

    await yieldToBrowser();
  }
}
```

For CPU-heavy processing, Web Workers are often better because they move computation off the main thread.

**Senior interview takeaway:** `await` suspends an async function, but it does not guarantee that the browser paints before the function resumes.

## **2. Explain a real production issue caused by microtask starvation.**

Imagine a financial dashboard receiving real-time portfolio updates.

A WebSocket event triggers Promise-based processing. Each update schedules another microtask.

```javascript
function processUpdates() {
  Promise.resolve().then(() => {
    updateDashboard();
    processUpdates();
  });
}

processUpdates();
```

This creates an endless chain of microtasks.

Consequences:

- Browser rendering opportunities are delayed.
- User interactions become unresponsive.
- Animations stop progressing smoothly.
- Timers and other tasks can be delayed.
- CPU usage may remain high.

**How to debug:**

1. Open Chrome DevTools Performance.
2. Record the unresponsive period.
3. Look for long JavaScript execution and repeated microtask activity.
4. Identify recursive Promise scheduling.
5. Check whether rendering opportunities are being starved.

**Fix:**

- Batch incoming updates.
- Process bounded chunks.
- Yield to tasks or use Workers.
- Avoid recursively scheduling unbounded microtasks.

```javascript
let queue = [];
let scheduled = false;

function enqueueUpdate(update) {
  queue.push(update);

  if (!scheduled) {
    scheduled = true;
    setTimeout(flushUpdates, 0);
  }
}

function flushUpdates() {
  const batch = queue.splice(0, 100);

  applyUpdates(batch);

  scheduled = false;

  if (queue.length) {
    scheduled = true;
    setTimeout(flushUpdates, 0);
  }
}
```

The important distinction is that a large number of small callbacks can collectively create a long period of main-thread unavailability.

## **3. What happens internally when a Promise resolves before **`.then()`** gets attached?**

Example:

```javascript
const promise = new Promise((resolve) => {
  resolve("Success");
});

console.log("A");

promise.then((value) => {
  console.log(value);
});

console.log("B");
```

Output:

```plaintext
A
B
Success
```

Why?

1. The Promise executor runs synchronously.
2. `resolve()` fulfills the Promise.
3. No reaction handler is attached yet.
4. Later, `.then()` registers a fulfillment reaction.
5. Since the Promise is already fulfilled, the reaction is scheduled as a microtask.
6. The synchronous code completes.
7. The microtask executes.

A Promise remembers its settled state and result.

It does not lose the result simply because `.then()` was attached later.

**Interview distinction:**

- Promise state transitions happen once: pending → fulfilled or rejected.
- `.then()` callbacks execute asynchronously through Promise reaction jobs.
- Multiple `.then()` handlers can independently observe the same settled Promise.

## **4. How does V8 optimize hot functions, and what causes de-optimization?**

V8 uses multiple execution tiers and optimization techniques.

A simplified explanation:

1. JavaScript is parsed and compiled to bytecode.
2. Frequently executed code becomes a candidate for optimization.
3. V8 gathers runtime feedback about types and object shapes.
4. Optimizing compiler tiers generate faster machine code when assumptions are sufficiently stable.
5. If assumptions become invalid, optimized code may be deoptimized.

Example:

```javascript
function add(a, b) {
  return a + b;
}

for (let i = 0; i < 100000; i++) {
  add(10, 20);
}
```

The function repeatedly receives numbers, so V8 may optimize the numeric path.

Now introduce inconsistent types:

```javascript
add(10, 20);
add("Hello", "World");
add({}, {});
```

The function has to support different addition semantics.

This can make optimization harder or invalidate previous assumptions.

Other potential causes:

- Unstable object shapes.
- Unexpected types.
- Complex dynamic property access.
- Certain reflective operations.
- Unpredictable call targets.

**Important:** Don't assume every mixed-type function will necessarily deoptimize. V8 behavior depends on engine version, profiling and generated code.

**Senior takeaway:** Write clear, predictable code, but profile before changing code for presumed JIT optimizations.

## **5. Why can **`delete obj.key`** negatively impact performance in JavaScript engines?**

JavaScript engines optimize ordinary objects by tracking their property layouts.

Example:

```javascript
const user = {
  name: "Alex",
  age: 30,
  city: "Pune",
};

delete user.age;
```

Deleting a property can make an object harder to optimize because its shape changes.

In V8, ordinary objects often use hidden classes (also called Maps internally). Certain property deletion patterns can lead to dictionary-style property storage instead of efficient fixed-layout storage.

This can affect property access and optimization.

**Alternative when designing frequently changing records:**

```javascript
const user = {
  name: "Alex",
  age: 30,
  city: "Pune",
  active: false,
};

user.age = undefined;
```

But this isn't semantically equivalent to deletion:

```javascript
"age" in user; // true
```

If the property must be removed, use `delete`. Don't sacrifice correctness for a theoretical performance improvement.

**Interview takeaway:** Stable object shapes can help engine optimization, but measure actual performance rather than avoiding `delete` universally.

## **6. Explain hidden classes and inline caching in V8 with a real example.**

Consider:

```javascript
function createUser(name, age) {
  return {
    name,
    age,
  };
}

const user1 = createUser("Alex", 25);
const user2 = createUser("John", 30);
```

Both objects have the same property structure and insertion order.

V8 can associate them with compatible hidden classes.

Now consider:

```javascript
const user1 = {
  name: "Alex",
  age: 25,
};

const user2 = {
  age: 30,
  name: "John",
};
```

These objects have different property insertion orders and may have different shapes.

**Inline caching (IC):**

When the engine repeatedly accesses:

```javascript
function getName(user) {
  return user.name;
}
```

It can cache information about the object shape and property location.

Depending on observed shapes, the IC can be:

- Monomorphic: one shape observed.
- Polymorphic: a small number of shapes observed.
- Megamorphic: many shapes observed.

**Why it matters:**

Stable object construction patterns can make property access easier to optimize.

For example, consistently initializing optional properties can help:

```javascript
function createUser(name, age) {
  return {
    name,
    age,
    city: null,
  };
}
```

The benefit depends on the actual access patterns and engine implementation.

## **7. Why does spreading large arrays (**`...arr`**) sometimes crash production apps?**

The spread operator expands array elements into individual arguments or elements.

Example:

```javascript
const numbers = new Array(1000000).fill(1);

Math.max(...numbers);
```

This may throw a `RangeError` because engines impose practical limits on the number of arguments a function call can receive.

Another example:

```javascript
array.push(...largeArray);
```

This can also exceed argument limits.

**Better approach:**

```javascript
function maxValue(array) {
  let max = -Infinity;

  for (const value of array) {
    if (value > max) {
      max = value;
    }
  }

  return max;
}
```

For appending large arrays:

```javascript
const combined = array.concat(largeArray);
```

For mutation, use bounded chunks rather than expanding an enormous array into one function call.

**Senior takeaway:** Spread is convenient, but it is not a substitute for iteration when processing very large datasets.

## **8. What happens in the event loop during heavy React re-renders?**

React rendering runs JavaScript on the main thread in the browser for ordinary client-side rendering.

A simplified sequence:

1. An event handler updates state.
2. React schedules an update.
3. React renders affected component trees.
4. JavaScript executes component functions and reconciliation work.
5. React commits necessary DOM changes.
6. The browser performs style calculation, layout, paint and compositing as needed.

If rendering and commit work are expensive, the main thread has less time for input and rendering.

Example:

```javascript
function Dashboard({ transactions }) {
  const filtered = transactions.filter(
    (transaction) => transaction.amount > 1000,
  );

  return (
    <div>
      {filtered.map((transaction) => (
        <div key={transaction.id}>{transaction.amount}</div>
      ))}
    </div>
  );
}
```

With 100,000 transactions, filtering and creating many elements may consume substantial CPU time.

**Optimization:**

- Virtualize large lists.
- Move expensive data processing to a Worker.
- Avoid unnecessary state updates.
- Use selectors and memoization where profiling justifies them.
- Split non-urgent updates using `useTransition`.
- Reduce DOM size.

Important: React concurrent rendering can yield between units of React work, but it doesn't make an individual long-running JavaScript calculation interruptible.

## **9. Why are **`for...in`** loops slower in some cases compared to normal loops?**

`for...in` iterates over enumerable string-keyed properties, including inherited enumerable properties.

```javascript
const user = {
  name: "Alex",
  age: 30,
};

for (const key in user) {
  console.log(key);
}
```

A normal indexed loop:

```javascript
const numbers = [10, 20, 30];

for (let i = 0; i < numbers.length; i++) {
  console.log(numbers[i]);
}
```

Why `for...in` can be slower:

- Property enumeration is required.
- Inherited enumerable properties may be considered.
- Property enumeration behavior is more general.
- Array iteration using `for...in` may not behave as expected for sparse arrays or custom properties.

For arrays, use `for...of`, indexed loops or array methods depending on requirements.

For object own keys:

```javascript
for (const key of Object.keys(user)) {
  console.log(user[key]);
}
```

**Important:** Modern engines optimize many loop forms. Benchmark the real workload rather than treating one loop type as universally faster.

## **10. How would you detect memory leaks caused by detached DOM nodes?**

A detached DOM node is no longer connected to the document but is still referenced by JavaScript.

Example:

```javascript
let savedElement;

function createElement() {
  const element = document.createElement("div");

  document.body.appendChild(element);

  savedElement = element;

  element.remove();
}
```

The element has been removed from the document, but the global reference keeps it reachable.

**How to investigate in Chrome DevTools:**

1. Open the Memory panel.
2. Take a heap snapshot.
3. Perform the action suspected of leaking.
4. Repeat the action several times.
5. Take another heap snapshot.
6. Compare retained objects.
7. Search for detached DOM nodes.
8. Inspect their retaining paths.

Look for:

- Global references.
- Event listeners.
- Closures retaining DOM nodes.
- Unremoved subscriptions.
- Cached component instances.

**Fix:**

```javascript
function cleanup() {
  savedElement = null;
}
```

In a React component, clean up subscriptions and references when the component unmounts.

