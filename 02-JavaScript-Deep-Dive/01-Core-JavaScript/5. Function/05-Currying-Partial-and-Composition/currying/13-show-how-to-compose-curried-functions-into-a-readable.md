Combining curried utility functions with `pipe()` allows you to build declarative, point-free data pipelines where the target data flows from left to right (top to bottom) without intermediate variable clutter.

---

### 1. The Core Primitives (`curry` and `pipe`)

- **`pipe(...fns)`**: Takes functions and chains them left-to-right (`x => f(g(x))`).
- **`curry(fn)`**: Allows configuring operations ahead of time so the data target can be supplied last ("data-last" style).

```javascript
// Universal curry
const curry = (fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }
    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  };
};

// Left-to-right function composition
const pipe =
  (...fns) =>
  (initialValue) =>
    fns.reduce((acc, fn) => fn(acc), initialValue);
```

---

### 2. Building "Data-Last" Curried Utility Helpers

In functional pipelines, utility helpers should receive their **configuration arguments first** and the **actual data last**.

```javascript
// filter :: (a -> Boolean) -> [a] -> [a]
const filter = curry((predicate, array) => array.filter(predicate));

// map :: (a -> b) -> [a] -> [b]
const map = curry((transform, array) => array.map(transform));

// prop :: String -> Object -> Any
const prop = curry((key, obj) => (obj ? obj[key] : undefined));

// eq :: Any -> Any -> Boolean
const eq = curry((expected, actual) => actual === expected);

// sortBy :: (Object -> Number|String) -> [Object] -> [Object]
const sortBy = curry((getter, array) =>
  [...array].sort((a, b) => {
    const valA = getter(a);
    const valB = getter(b);
    return valA > valB ? 1 : valA < valB ? -1 : 0;
  }),
);

// reduce :: ((b, a) -> b) -> b -> [a] -> b
const reduce = curry((reducer, initial, array) =>
  array.reduce(reducer, initial),
);
```

---

### 3. Assembling the Pipeline

Suppose we have an e-commerce order dataset. We want to:

1. Filter orders that have been **delivered**.
2. Filter for transactions from the year **2026**.
3. Sort them in ascending order of **total amount**.
4. Extract only the **customer name** and the **formatted total**.

```javascript
// Raw input dataset
const rawOrders = [
  {
    id: "A1",
    customer: "Alice",
    status: "delivered",
    date: "2026-03-15",
    total: 120,
  },
  {
    id: "A2",
    customer: "Bob",
    status: "pending",
    date: "2026-04-10",
    total: 450,
  },
  {
    id: "A3",
    customer: "Carol",
    status: "delivered",
    date: "2025-11-20",
    total: 85,
  },
  {
    id: "A4",
    customer: "Dave",
    status: "delivered",
    date: "2026-01-08",
    total: 310,
  },
  {
    id: "A5",
    customer: "Eve",
    status: "delivered",
    date: "2026-06-22",
    total: 195,
  },
];

// Composed pipeline: each function is pre-configured and waiting for the array
const processDeliveredOrders2026 = pipe(
  // 1. Keep only delivered orders
  filter((order) => order.status === "delivered"),

  // 2. Keep only 2026 orders
  filter((order) => order.date.startsWith("2026")),

  // 3. Sort by total ascending
  sortBy(prop("total")),

  // 4. Transform into clean customer report summaries
  map((order) => ({
    client: order.customer,
    amount: `$${order.total.toFixed(2)}`,
  })),
);

// Run the pipeline
const report = processDeliveredOrders2026(rawOrders);

console.log(report);
/*
Output:
[
  { client: 'Alice', amount: '$120.00' },
  { client: 'Eve',   amount: '$195.00' },
  { client: 'Dave',  amount: '$310.00' }
]
*/
```

---

### 4. Aggregating to a Single Value

Because `pipe()` simply threads the output of each function into the next, your pipeline can terminate in any data structure, such as a single numeric summary:

```javascript
const calculate2026DeliveredRevenue = pipe(
  filter((order) => order.status === "delivered"),
  filter((order) => order.date.startsWith("2026")),
  map(prop("total")),
  reduce((sum, amount) => sum + amount, 0),
);

console.log(calculate2026DeliveredRevenue(rawOrders));
// Output: 625 (120 + 195 + 310)
```

---

### 5. Debugging Intermediate Steps (`trace`)

A common question with point-free pipelines is: _"How do I inspect intermediate values without breaking the chain?"_

Use a curried `trace` tap:

```javascript
const trace = curry((label, data) => {
  console.log(`=== [${label}] ===`, data);
  return data; // Always pass the data unchanged to the next pipe step
});

const debuggedPipeline = pipe(
  filter((order) => order.status === "delivered"),
  trace("After Delivered Filter"),
  map(prop("total")),
  trace("Extracted Totals"),
);

debuggedPipeline(rawOrders);
```

---

### Why This Pattern Works Well

- **Point-Free Readability:** Logic is stated in terms of actions (`filter`, `sortBy`, `map`) rather than loop bookkeeping (`for`, `i++`, temporary variables).
- **Reusability:** Curried predicates like `filter(order => order.status === 'delivered')` or `sortBy(prop('total'))` can be exported and reused across multiple routes, services, or UI components.
- **Testability:** Each stage is an isolated, pure function that can be unit-tested independently without mocking the rest of the flow.

---

# **Combining Currying, Pipe, and Functional Programming in JavaScript**

This is an important **senior JavaScript interview topic** because it combines several functional programming concepts:

1. Currying
2. Higher-order functions
3. Function composition
4. `pipe()` — left-to-right execution
5. Point-free programming
6. Data-last utility functions
7. Pure functions and immutability
8. Debugging functional pipelines

The main idea is to create reusable utility functions, configure them with arguments, and then pass data through a sequence of operations.

## **1. Understanding the architecture**

Consider this pipeline:

```javascript
const result = pipe(filter(isDelivered), sortBy(getTotal), map(formatOrder));

result(orders);
```

The data flows through each function from left to right:

**Input data**

Orders array

**filter()**

Keep delivered orders

**sortBy()**

Sort by total amount

**map()**

Format order details

**Output data**

Formatted orders array

The important advantage is that each operation handles one responsibility.

## **2. Core primitive: **`curry()`

Your implementation:

```javascript
const curry = (fn) => {
  return function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  };
};
```

### **How does it work?**

Suppose we have:

```javascript
const filter = curry((predicate, array) => array.filter(predicate));
```

The original function expects two arguments:

```javascript
(predicate, array);
```

But currying lets us supply them separately:

```javascript
const filterDelivered = filter((order) => order.status === "delivered");
```

At this point, the function has received only one argument, so it returns another function.

We can supply the array later:

```javascript
const result = filterDelivered(orders);
```

The execution is:

| Invocation                 | Arguments collected | Result                 |
| -------------------------- | ------------------- | ---------------------- |
| `filter(predicate)`        | 1                   | Returns function       |
| `filter(predicate)(array)` | 2                   | Returns filtered array |

**Why is this useful?**

We can configure an operation once and reuse it with different datasets.

## **3. Understanding **`pipe()`

Your implementation:

```javascript
const pipe =
  (...fns) =>
  (initialValue) =>
    fns.reduce((acc, fn) => fn(acc), initialValue);
```

This is function composition from left to right.

Consider:

```javascript
const double = (x) => x * 2;
const addTen = (x) => x + 10;
const square = (x) => x * x;

const calculate = pipe(double, addTen, square);

console.log(calculate(5)); // 400
```

Execution:

| Step    | Operation    | Result |
| ------- | ------------ | ------ |
| Initial | Input        | 5      |
| 1       | `double(5)`  | 10     |
| 2       | `addTen(10)` | 20     |
| 3       | `square(20)` | 400    |

Mathematically:

\\[ pipe(f,g,h)(x)=h(g(f(x))) \\]

Notice that execution order is left to right, even though the nested mathematical expression is written from the inside out.

### **Difference between **`pipe()`** and **`compose()`

| Feature        | `pipe()`                | `compose()`                      |
| -------------- | ----------------------- | -------------------------------- |
| Execution      | Left to right           | Right to left                    |
| First function | Receives original input | Receives result of next function |
| Readability    | Natural workflow order  | Reverse workflow order           |

For example:

```javascript
const pipe =
  (...fns) =>
  (value) =>
    fns.reduce((acc, fn) => fn(acc), value);

const compose =
  (...fns) =>
  (value) =>
    fns.reduceRight((acc, fn) => fn(acc), value);
```

## **4. Building curried, data-last utility functions**

The most important design principle in your example is **data-last function design**.

A data-last function receives configuration first and the actual data last.

For example:

```javascript
filter(predicate, array);
```

becomes:

```javascript
filter(predicate)(array);
```

This allows us to configure the operation before passing it into `pipe()`.

Let's understand each utility.

### **A. **`filter()`

```javascript
const filter = curry((predicate, array) => array.filter(predicate));
```

Example:

```javascript
const isDelivered = (order) => order.status === "delivered";

const filterDelivered = filter(isDelivered);

const result = filterDelivered(orders);
```

`filterDelivered` is a reusable function waiting for an array.

### **B. **`map()`

```javascript
const map = curry((transform, array) => array.map(transform));
```

Example:

```javascript
const getCustomerNames = map((order) => order.customer);

console.log(getCustomerNames(orders));
```

### **C. **`prop()`

```javascript
const prop = curry((key, obj) => (obj == null ? undefined : obj[key]));
```

Example:

```javascript
const getTotal = prop("total");

console.log(getTotal({ total: 120 })); // 120
```

This is particularly useful when composing utility functions:

```javascript
sortBy(prop("total"));
```

Here:

1. `prop("total")` creates a function that retrieves the total from an object.
2. `sortBy()` receives that function as its sorting key selector.

### **D. **`eq()`

```javascript
const eq = curry((expected, actual) => actual === expected);
```

Example:

```javascript
const isDelivered = eq("delivered");

console.log(isDelivered("delivered")); // true
console.log(isDelivered("pending")); // false
```

This is useful for creating reusable predicates.

### **E. **`sortBy()`

```javascript
const sortBy = curry((getter, array) =>
  [...array].sort((a, b) => {
    const valA = getter(a);
    const valB = getter(b);

    return valA > valB ? 1 : valA < valB ? -1 : 0;
  }),
);
```

Example:

```javascript
const sortByTotal = sortBy(prop("total"));

const sortedOrders = sortByTotal(orders);
```

Important detail:

```javascript
[...array].sort(...)
```

The spread operator creates a shallow copy before sorting. This prevents mutation of the original array's order.

### **F. **`reduce()`

```javascript
const reduce = curry((reducer, initial, array) =>
  array.reduce(reducer, initial),
);
```

Example:

```javascript
const calculateTotal = reduce((total, amount) => total + amount, 0);

console.log(calculateTotal([100, 200, 300])); // 600
```

It collects the reducer and initial value first, then accepts the array.

## **5. Understanding the complete e-commerce pipeline**

Let's examine your original example.

```javascript
const processDeliveredOrders2026 = pipe(
  filter((order) => order.status === "delivered"),
  filter((order) => order.date.startsWith("2026")),
  sortBy(prop("total")),
  map((order) => ({
    client: order.customer,
    amount: `$${order.total.toFixed(2)}`,
  })),
);
```

The pipeline contains four independently configured functions.

| Stage | Function   | Responsibility          |
| ----- | ---------- | ----------------------- |
| 1     | `filter()` | Select delivered orders |
| 2     | `filter()` | Select orders from 2026 |
| 3     | `sortBy()` | Sort by total amount    |
| 4     | `map()`    | Format the output       |

### **Execution walkthrough**

Input:

```javascript
const rawOrders = [
  {
    id: "A1",
    customer: "Alice",
    status: "delivered",
    date: "2026-03-15",
    total: 120,
  },
  {
    id: "A2",
    customer: "Bob",
    status: "pending",
    date: "2026-04-10",
    total: 450,
  },
  {
    id: "A3",
    customer: "Carol",
    status: "delivered",
    date: "2025-11-20",
    total: 85,
  },
  {
    id: "A4",
    customer: "Dave",
    status: "delivered",
    date: "2026-01-08",
    total: 310,
  },
  {
    id: "A5",
    customer: "Eve",
    status: "delivered",
    date: "2026-06-22",
    total: 195,
  },
];
```

**Stage 1 — Delivered orders**

Bob is removed because his order is pending.

**Stage 2 — Orders from 2026**

Carol is removed because her order belongs to 2025.

**Stage 3 — Sort by total**

The remaining orders are sorted:

```javascript
[
  { customer: "Alice", total: 120 },
  { customer: "Eve", total: 195 },
  { customer: "Dave", total: 310 },
];
```

**Stage 4 — Transform the data**

The final output becomes:

```javascript
[
  { client: "Alice", amount: "$120.00" },
  { client: "Eve", amount: "$195.00" },
  { client: "Dave", amount: "$310.00" },
];
```

The original `rawOrders` array remains unchanged.

## **6. Aggregation using **`reduce()`

A pipeline does not have to return an array. It can return a number, object, string, or any other value.

Your revenue calculation:

```javascript
const calculate2026DeliveredRevenue = pipe(
  filter((order) => order.status === "delivered"),
  filter((order) => order.date.startsWith("2026")),
  map(prop("total")),
  reduce((sum, amount) => sum + amount, 0),
);

console.log(calculate2026DeliveredRevenue(rawOrders));
// 625
```

Execution:

**Revenue calculation**

| Customer  | Amount   |
| --------- | -------- |
| Alice     | $120     |
| Eve       | $195     |
| Dave      | $310     |
| **Total** | **$625** |

# **$625**

Total delivered revenue for 2026

Notice that `reduce()` is the final function in the pipeline, so it receives the array of totals and returns a single number.

## **7. Debugging with **`trace()`** or **`tap()`

Functional pipelines can sometimes be difficult to debug because intermediate results are not assigned to variables.

A common solution is a `tap()` utility, also called a trace function.

```javascript
const trace = curry((label, data) => {
  console.log(`[${label}]`, data);
  return data;
});
```

Example:

```javascript
const debuggedPipeline = pipe(
  filter((order) => order.status === "delivered"),

  trace("After delivered filter"),

  map(prop("total")),

  trace("Extracted totals"),
);

debuggedPipeline(rawOrders);
```

### **Why return **`data`**?**

This is the most important line:

```javascript
return data;
```

`pipe()` passes the return value of each function to the next function.

If `trace()` returned nothing, the next stage would receive `undefined`.

For example, this implementation is incorrect for a pipeline:

```javascript
const trace = curry((label, data) => {
  console.log(label, data);
  // Missing return data
});
```

**Interview point:** `tap()` is a side-effect utility. It observes a value without changing the value flowing through the pipeline.

## **8. Important concept: Point-free programming**

Your example describes point-free programming, but there is a small distinction worth knowing for interviews.

**Point-free programming** means defining functions without explicitly mentioning the data argument that they operate on.

For example, this is not strictly point-free:

```javascript
const getTotals = (orders) => orders.map((order) => order.total);
```

Here, we explicitly mention `orders` and `order`.

A more point-free version using your utilities:

```javascript
const getTotals = map(prop("total"));
```

Usage:

```javascript
getTotals(rawOrders);
```

The data is supplied only when the composed function is executed.

Another example:

```javascript
const isDelivered = (order) => order.status === "delivered";
```

This is a predicate, but it is not point-free because it explicitly names its argument.

We can create it using `prop()` and `eq()`:

```javascript
const isDelivered = pipe(prop("status"), eq("delivered"));
```

Now the function describes what to do without explicitly naming the order parameter.

## **9. Important corrections and limitations in your implementation**

Your original code is good for demonstrating functional composition, but a senior-level interview should cover these limitations.

### **A. **`fn.length`** limitations in curry**

Your curry implementation relies on:

```javascript
args.length >= fn.length;
```

However, JavaScript's `Function.length` has limitations.

```javascript
function example(a, b = 10, c) {}

console.log(example.length); // 1
```

Parameters after the first default parameter are not counted.

Rest parameters are also excluded:

```javascript
function example(...args) {}

console.log(example.length); // 0
```

For production utilities, explicit arity or a carefully designed curry implementation may be preferable.

### **B. **`sortBy()`** expects comparable values**

Your comparator works well for numbers and strings, but missing values, mixed types, and `NaN` require an explicit sorting policy.

For example:

```javascript
const orders = [{ total: 100 }, { total: undefined }, { total: 50 }];
```

You should decide where missing values belong rather than relying on implicit comparisons.

### **C. Multiple filters create multiple array traversals**

This pipeline:

```javascript
pipe(filter(isDelivered), filter(is2026), map(prop("total")));
```

Traverses the data separately for each operation.

You can combine predicates:

```javascript
const filterDelivered2026 = filter(
  (order) => order.status === "delivered" && order.date.startsWith("2026"),
);
```

Then:

```javascript
pipe(filterDelivered2026, map(prop("total")));
```

This reduces the number of filtering passes.

However, separate stages can be easier to read, test, and maintain. Performance should be measured before optimizing.

### **D. Your **`pipe()`** is synchronous**

Your implementation:

```javascript
const pipe =
  (...fns) =>
  (value) =>
    fns.reduce((acc, fn) => fn(acc), value);
```

Works for synchronous functions.

If a stage returns a Promise, the next function receives that Promise rather than its resolved value.

For asynchronous pipelines, use:

```javascript
const pipeAsync =
  (...fns) =>
  (initialValue) =>
    fns.reduce(
      (promise, fn) => promise.then(fn),
      Promise.resolve(initialValue),
    );
```

Example:

```javascript
const fetchUser = (id) =>
  fetch(`/api/users/${id}`).then((response) => response.json());

const getUserName = (user) => user.name;

const processUser = pipeAsync(fetchUser, getUserName);

processUser(101).then(console.log);
```

This is useful when composing API calls and asynchronous data transformations.

## **10. Improved complete implementation**

Here is a consolidated version of your utilities with clearer null handling and a synchronous pipeline.

```javascript
// 1. Generic curry
const curry = (fn) => {
  function curried(...args) {
    if (args.length >= fn.length) {
      return fn.apply(this, args);
    }

    return (...nextArgs) => curried.apply(this, [...args, ...nextArgs]);
  }

  return curried;
};

// 2. Left-to-right composition
const pipe =
  (...fns) =>
  (initialValue) =>
    fns.reduce((value, fn) => fn(value), initialValue);

// 3. Data-last utilities
const filter = curry((predicate, array) => array.filter(predicate));

const map = curry((transform, array) => array.map(transform));

const prop = curry((key, obj) => (obj == null ? undefined : obj[key]));

const reduce = curry((reducer, initialValue, array) =>
  array.reduce(reducer, initialValue),
);

// 4. Sorting utility
const sortBy = curry((getter, array) =>
  [...array].sort((a, b) => {
    const first = getter(a);
    const second = getter(b);

    if (first === second) return 0;
    if (first == null) return 1;
    if (second == null) return -1;

    return first > second ? 1 : -1;
  }),
);

// 5. Debugging utility
const trace = curry((label, value) => {
  console.log(label, value);
  return value;
});

// 6. Business predicates
const isDelivered2026 = (order) =>
  order.status === "delivered" && order.date.startsWith("2026");

// 7. Complete pipeline
const processOrders = pipe(
  filter(isDelivered2026),
  sortBy(prop("total")),
  map((order) => ({
    client: order.customer,
    amount: `$${order.total.toFixed(2)}`,
  })),
);

// 8. Execute
const report = processOrders(rawOrders);

console.log(report);
```

This version combines the filtering operations into one pass and keeps the original data array unchanged during sorting.

It still assumes valid order objects, date strings, and numeric totals. Production code should validate these fields.

## **11. Real-world React application use case**

Imagine an enterprise order-management dashboard.

The application receives thousands of orders from an API. Different components need different views:

- Delivered orders
- Pending orders
- High-value orders
- Revenue reports
- Customer summaries

Instead of duplicating business logic in multiple React components, create reusable pipelines.

```js
import { useMemo } from "react";

function OrderDashboard({ orders }) {
  const deliveredOrders = useMemo(() => processOrders(orders), [orders]);

  return (
    <div>
      <h2>Delivered Orders</h2>

      {deliveredOrders.map((order) => (
        <div key={order.client}>
          {order.client}: {order.amount}
        </div>
      ))}
    </div>
  );
}
```

**Why is this useful in React?**

1. Business logic remains outside the UI component.
2. Utility functions can be reused across components.
3. Each transformation can be unit-tested independently.
4. `useMemo` can avoid recalculating the pipeline when the `orders` reference has not changed.

One important caveat: `useMemo` is a performance optimization, not a guarantee of correctness. The input data should also be updated immutably so React can detect reference changes.

## **12. Senior JavaScript interview questions and answers**

| Question                                               | Interview answer                                                                                                        |
| ------------------------------------------------------ | ----------------------------------------------------------------------------------------------------------------------- |
| What is function composition?                          | Combining multiple functions so the output of one becomes the input of another.                                         |
| What is `pipe()`?                                      | A higher-order function that composes functions from left to right.                                                     |
| What is currying?                                      | Transforming a function that accepts multiple arguments into a sequence of functions accepting arguments incrementally. |
| Why combine curry with pipe?                           | To configure reusable operations before passing data through a pipeline.                                                |
| What is data-last programming?                         | Supplying configuration arguments first and the target data as the final argument.                                      |
| What is point-free programming?                        | Defining functions without explicitly mentioning the data argument.                                                     |
| Why use spread in `sortBy()`?                          | To avoid mutating the original array.                                                                                   |
| Why does `trace()` return the input?                   | To preserve the value flowing through the pipeline.                                                                     |
| What is the difference between `map()` and `reduce()`? | `map()` transforms each element; `reduce()` accumulates elements into a single result or another structure.             |
| Is `pipe()` suitable for API calls?                    | Yes, but asynchronous operations require Promise-aware composition.                                                     |
| Are these utilities pure?                              | They are pure when their callbacks are pure and they do not mutate external state.                                      |
| Does `pipe()` execute functions immediately?           | No. It returns a new function that executes the stages when called.                                                     |

## **13. Quick revision notes**

| Concept             | Remember                                   |
| ------------------- | ------------------------------------------ |
| `curry()`           | Collects arguments across function calls   |
| `pipe()`            | Executes functions left to right           |
| `compose()`         | Executes functions right to left           |
| `filter()`          | Selects matching elements                  |
| `map()`             | Transforms elements                        |
| `reduce()`          | Accumulates values                         |
| `prop()`            | Retrieves an object property               |
| `sortBy()`          | Sorts using a selector function            |
| `trace()` / `tap()` | Logs intermediate data and returns it      |
| Data-last           | Configuration first, data last             |
| Point-free          | Avoids explicitly naming the data argument |
| `pipeAsync()`       | Composes Promise-based operations          |

**Senior interview takeaway:** Currying makes utility functions configurable and reusable; data-last design allows those functions to fit naturally into `pipe()`; and function composition creates readable, testable data-transformation pipelines. Together, these patterns help separate business logic from application UI and reduce duplicated transformation code.
