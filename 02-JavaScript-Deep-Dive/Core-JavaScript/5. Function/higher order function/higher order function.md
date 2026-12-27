***higher order function.md***

Here's the explanation and implementation for understanding higher-order functions with examples in JavaScript:

### Higher-Order Functions

A **higher-order function** is a function that does at least one of the following:

1. Takes another function as an argument.
2. Returns a function as a result.

This is possible because functions in JavaScript are **first-class citizens**, meaning they can be treated like any other value (assigned to variables, passed as arguments, or returned from other functions).

---

### Example 1: Passing a Function as an Argument

Here’s an example using higher-order functions:

```javascript
const firstOrderFunc = () => console.log("Hello, I am a First order function");
const higherOrder = (callback) => callback(); // Takes a function as an argument
higherOrder(firstOrderFunc);
```

**Output:**

```
Hello, I am a First order function
```

In this example:

- `higherOrder` is a higher-order function because it takes `firstOrderFunc` as an argument and executes it.

---

### Example 2: Returning a Function from Another Function

Higher-order functions can also return other functions:

```javascript
const multiplier = (factor) => (num) => num * factor;

const double = multiplier(2); // Creates a function that doubles a number
const triple = multiplier(3); // Creates a function that triples a number

console.log(double(5)); // 10
console.log(triple(5)); // 15
```

Here:

- `multiplier` is a higher-order function because it returns a function that multiplies a number by a given `factor`.

---

### Example 3: Using Higher-Order Functions with Arrays

JavaScript's array methods like `filter`, `map`, and `reduce` are examples of higher-order functions.

```javascript
const add = (a, b) => a + b;
const isEven = (num) => num % 2 === 0;

const data = [2, 3, 1, 5, 4, 6];

// Get even values
const evenValues = data.filter(isEven); // [2, 4, 6]

// Get the sum of even values
const evenSum = data.filter(isEven).reduce(add); // 12

console.log(evenValues); // [2, 4, 6]
console.log(evenSum); // 12
```

**Explanation:**

- `filter` takes `isEven` as a callback to filter the array.
- `reduce` takes `add` as a callback to accumulate the sum of even values.

---

### Benefits of Higher-Order Functions

1. **Abstraction:** Hide implementation details and focus on what the function does.
2. **Reusability:** Functions like `add` or `isEven` can be reused in different contexts.
3. **Readability:** Clear separation of concerns enhances readability.
4. **Composition:** Create more complex behavior by combining small, reusable functions.

---

### Example 4: Composing Functions

Using higher-order functions for composition:

```javascript
const compose = (...fns) => (arg) => fns.reduce((acc, fn) => fn(acc), arg);

const increment = (num) => num + 1;
const square = (num) => num * num;

const incrementAndSquare = compose(increment, square);

console.log(incrementAndSquare(3)); // 16 -> (3 + 1)^2
```

**Explanation:**

- `compose` is a higher-order function that takes multiple functions and creates a new function that applies them in sequence.

---

Higher-order functions are foundational in functional programming and are used extensively in modern JavaScript development for their abstraction and reusability.

The React training material in your environment discusses currying, Redux middleware, and React-Redux's `connect()` API as examples of functions that receive and/or return other functions—core characteristics of **Higher-Order Functions (HOFs)**.

# 1. What is a Higher-Order Function (HOF)?

A **Higher-Order Function** is a function that:

```text
✅ Takes one or more functions as arguments
OR
✅ Returns a function
```

***

## Example 1: Function as Argument

```javascript
function greet(name) {
  return `Hello ${name}`;
}

function execute(fn, value) {
  return fn(value);
}

console.log(
  execute(greet, "Sudhir")
);
```

Output:

```text
Hello Sudhir
```

Here:

```javascript
execute()
```

is a Higher-Order Function.

***

## Example 2: Function Returning Function

```javascript
function multiplier(x) {

  return function(y) {
    return x * y;
  };
}

const double =
  multiplier(2);

console.log(
  double(10)
);
```

Output:

```text
20
```

This uses:

```text
Higher-Order Functions
+
Closures
```

***

# 2. Common JavaScript Higher-Order Functions

## map()

```javascript
const nums =
  [1, 2, 3];

const doubled =
  nums.map(
    num => num * 2
  );

console.log(doubled);
```

Output:

```javascript
[2, 4, 6]
```

***

## filter()

```javascript
const nums =
  [1, 2, 3, 4];

const even =
  nums.filter(
    num => num % 2 === 0
  );

console.log(even);
```

Output:

```javascript
[2, 4]
```

***

## reduce()

```javascript
const nums =
  [1, 2, 3, 4];

const sum =
  nums.reduce(
    (acc, num) =>
      acc + num,
    0
  );

console.log(sum);
```

Output:

```text
10
```

***

# 3. React Example Using First-Class Functions

Because JavaScript has **first-class functions**, functions can be passed around like variables.

### Parent Component

```jsx
function Parent() {

  const handleSave =
    data => {

      console.log(
        "Saved:",
        data
      );

    };

  return (
    <Child
      onSave={handleSave}
    />
  );
}
```

***

### Child Component

```jsx
function Child({
  onSave
}) {

  return (
    <button
      onClick={() =>
        onSave("React")
      }
    >
      Save
    </button>
  );
}
```

Here:

```javascript
handleSave
```

is:

```text
✅ Assigned to variable
✅ Passed as prop
✅ Executed later
```

This is possible because functions are first-class citizens.

***

# 4. React Example: HOF Event Handler

```jsx
function App() {

  const createClickHandler =
    id =>
      () => {

        console.log(
          "Clicked:",
          id
        );

      };

  return (
    <button
      onClick={
        createClickHandler(
          101
        )
      }
    >
      Edit
    </button>
  );
}
```

Output:

```text
Clicked: 101
```

Here:

```javascript
createClickHandler()
```

returns another function.

***

# 5. Real React Examples

## React.memo

```jsx
const UserCard =
  React.memo(
    function UserCard({
      user
    }) {
      return (
        <div>
          {user.name}
        </div>
      );
    }
  );
```

`React.memo()` is a Higher-Order Function because it takes a component and returns an enhanced component.

***

## Redux Middleware

The training material contains a middleware example:

```javascript
const myLogger =
  store =>
    next =>
      action => {

        console.log(action);

        next(action);
      };
```

This is a classic Higher-Order Function and currying pattern.

***

# 6. First-Class Functions vs Higher-Order Functions

## First-Class Function

Functions can be treated like values.

```javascript
const fn = () => {};
```

***

## Higher-Order Function

A function that uses functions as arguments or return values.

```javascript
function execute(fn) {
  fn();
}
```

***

# Common Interview Questions

### Q1. What are First-Class Functions?

**Answer:**

Functions can be:

```text
✅ Assigned to variables
✅ Passed as arguments
✅ Returned from functions
✅ Stored in arrays/objects
```

***

### Q2. What is a Higher-Order Function?

**Answer:**

A function that:

```text
Receives a function
OR
Returns a function
```

***

### Q3. Are `map()`, `filter()`, and `reduce()` Higher-Order Functions?

✅ Yes

Because they accept callback functions.

***

### Q4. Why are First-Class Functions Important?

They enable:

```text
✅ Callbacks
✅ Closures
✅ Currying
✅ Event Handlers
✅ Promises
✅ Functional Programming
✅ React Component Patterns
```

***

### Q5. Is `React.memo()` a Higher-Order Function?

✅ Yes

It takes a component and returns an optimised component.

***

# Senior React Interview Answer

> JavaScript supports first-class functions, meaning functions can be treated like any other value—they can be assigned, passed, returned, and stored. Higher-order functions build upon this capability by accepting functions as parameters or returning functions. Common examples include `map`, `filter`, `reduce`, React event handlers, `React.memo`, currying, Redux middleware, and custom hooks. These concepts form the foundation of modern React and functional programming patterns.

## Higher-Order Functions (HOF) in React

A **Higher-Order Function** is a function that:

```text
✅ Accepts a function as an argument
✅ Returns a function
✅ Or both
```

Examples in JavaScript:

```javascript
map()
filter()
reduce()
forEach()
setTimeout()
```

***

# React Example 1: Event Handler HOF

Very common interview question.

```jsx
function UserList() {

  const handleClick =
    (id) =>
      () => {

        console.log(
          "User Id:",
          id
        );

      };

  return (
    <>
      <button onClick={handleClick(101)}>
        Edit User 101
      </button>

      <button onClick={handleClick(102)}>
        Edit User 102
      </button>
    </>
  );
}
```

### Output

```text
Edit User 101
→ User Id: 101

Edit User 102
→ User Id: 102
```

Here:

```javascript
handleClick(id)
```

returns another function.

Therefore:

```text
Higher-Order Function ✅
```

***

# React Example 2: Authentication HOF

```jsx
const withAuth =
  (Component) => {

    return function(props) {

      const isAuthenticated =
        true;

      if (!isAuthenticated) {

        return (
          <h2>
            Access Denied
          </h2>
        );
      }

      return (
        <Component
          {...props}
        />
      );
    };
  };
```

Usage:

```jsx
function Dashboard() {
  return <h1>Dashboard</h1>;
}

const SecureDashboard =
  withAuth(Dashboard);
```

This is a classic HOF pattern.

***

# React Example 3: Logging Wrapper

```jsx
function withLogger(fn) {

  return (...args) => {

    console.log(
      "Arguments:",
      args
    );

    return fn(...args);
  };
}

function add(a, b) {
  return a + b;
}

const loggedAdd =
  withLogger(add);

console.log(
  loggedAdd(10, 20)
);
```

Output:

```text
Arguments: [10,20]
30
```

***

# React Example 4: Array Methods

### map()

```jsx
const users = [
  "Sudhir",
  "John",
  "Apoorva"
];

function App() {

  return (
    <ul>
      {users.map(user => (
        <li key={user}>
          {user}
        </li>
      ))}
    </ul>
  );
}
```

Because:

```javascript
map()
```

accepts a function.

It is a Higher-Order Function.

***

# Most Asked Higher-Order Function Interview Questions

### 1. What is a Higher-Order Function?

**Answer**

A function that accepts another function as an argument or returns a function.

***

### 2. Difference Between First-Class Function and Higher-Order Function?

#### First-Class Function

Functions can:

```text
Store
Pass
Return
```

like normal values.

```javascript
const fn = () => {};
```

***

#### Higher-Order Function

```javascript
function execute(fn) {
  fn();
}
```

Uses functions as input/output.

***

### 3. Is `map()` a Higher-Order Function?

✅ Yes

```javascript
arr.map(item => item * 2);
```

Because it accepts a callback function.

***

### 4. Is `filter()` a Higher-Order Function?

✅ Yes

```javascript
arr.filter(
  item => item.age > 18
);
```

***

### 5. Is `reduce()` a Higher-Order Function?

✅ Yes

```javascript
arr.reduce(
  (acc, item) =>
    acc + item,
  0
);
```

***

### 6. Give Real React Examples of HOF

```text
React.memo()

Event Handlers

Custom Hooks

Redux Middleware

Array Methods

Authentication Wrappers
```

***

### 7. What is a Higher-Order Component (HOC)?

```jsx
const Enhanced =
  withAuth(Component);
```

A function that:

```text
Accepts Component
Returns New Component
```

***

### 8. Why Are HOFs Important?

They enable:

```text
✅ Code Reuse

✅ Composition

✅ Currying

✅ Closures

✅ Functional Programming

✅ React Optimisations
```

***

### 9. Is `setTimeout()` a Higher-Order Function?

✅ Yes

```javascript
setTimeout(
  () => console.log("Hi"),
  1000
);
```

It accepts a callback.

***

### 10. Implement a Custom map()

```javascript
Array.prototype.customMap =
  function(callback) {

    const result = [];

    for (
      let i = 0;
      i < this.length;
      i++
    ) {

      result.push(
        callback(
          this[i],
          i,
          this
        )
      );
    }

    return result;
  };
```

***

# Senior React Interview Answer

> Higher-Order Functions are functions that either accept other functions as arguments or return functions. JavaScript's first-class function support makes HOFs possible. Common examples include `map`, `filter`, `reduce`, `setTimeout`, currying functions, React event handlers, `React.memo`, custom hooks, and higher-order components. HOFs are widely used in React because they promote code reuse, composition, and cleaner application architecture.

***********************

# **Higher-Order Functions (HOF) in JavaScript – Senior Developer Interview Guide**

Your notes cover the fundamentals correctly. Let's refine them with some important interview-level distinctions, practical examples, execution flow, common mistakes, and coding exercises.

## **1. What is a Higher-Order Function?**

A **Higher-Order Function (HOF)** is a function that satisfies at least one condition:

1. Accepts another function as an argument.
2. Returns another function.

JavaScript supports this because functions are **first-class citizens**.

```javascript
function execute(callback) {
  return callback();
}

function greet() {
  return "Hello JavaScript";
}

console.log(execute(greet));
```

Output:

```plaintext
Hello JavaScript
```

Execution flow:

1. `greet` is passed as a callback.
2. `execute` receives the function.
3. `callback()` executes `greet`.
4. The result is returned.

**Important:** Passing `greet` and passing `greet()` are different.

```javascript
execute(greet);   // Passes the function
execute(greet()); // Passes the result of calling the function
```

## **2. HOF vs First-Class Functions**

| First-class functions             | Higher-order functions               |
| --------------------------------- | ------------------------------------ |
| A JavaScript language capability  | A function pattern                   |
| Functions behave like values      | Functions accept or return functions |
| Can assign functions to variables | Can accept callbacks                 |
| Can return functions              | Can create functions dynamically     |

Example of first-class functions:

```javascript
const greet = () => "Hello";

const anotherFunction = greet;

console.log(anotherFunction());
```

Example of a higher-order function:

```javascript
function execute(callback) {
  return callback();
}
```

Remember: First-class functions make higher-order functions possible.

## **3. HOF Returning a Function – Closures**

This is one of the most important interview concepts.

```javascript
function multiplier(factor) {
  return function (number) {
    return number * factor;
  };
}

const double = multiplier(2);
const triple = multiplier(3);

console.log(double(5));
console.log(triple(5));
```

Output:

```plaintext
10
15
```

**Execution flow:**

```plaintext

multiplier(2)
      |
      v
Returns inner function
      |
      v
double = inner function
      |
      v
double(5)
      |
      v
5 * 2 = 10

```

Why does the inner function remember `factor`?

Because of **closures**. The returned function retains access to the lexical environment where it was created.

Real-world applications:

- Configurable API clients.
- Reusable validation functions.
- Permission checks.
- Logging utilities.
- Debounce and throttle implementations.

## **4. Array Methods Are HOFs**

JavaScript array methods accept callback functions.

### **map()**

Transforms every element and returns a new array.

```javascript
const numbers = [1, 2, 3];

const result = numbers.map(num => num * 2);

console.log(result);
```

Output: `[2, 4, 6]`

### **filter()**

Returns elements that satisfy a condition.

```javascript
const numbers = [1, 2, 3, 4, 5];

const result = numbers.filter(num => num % 2 === 0);

console.log(result);
```

Output: `[2, 4]`

### **reduce()**

Combines elements into a single accumulated result.

```javascript
const numbers = [1, 2, 3, 4];

const result = numbers.reduce(
  (acc, num) => acc + num,
  0
);

console.log(result);
```

Output: `10`

### **Real-world example: E-commerce cart**

```javascript
const cart = [
  { name: "Laptop", price: 50000, quantity: 1 },
  { name: "Mouse", price: 1000, quantity: 2 },
  { name: "Keyboard", price: 2000, quantity: 1 }
];

const total = cart.reduce((acc, item) => {
  return acc + item.price * item.quantity;
}, 0);

console.log(total);
```

Output:

```plaintext
54000
```

## **5. Function Composition**

Function composition combines smaller functions to create a larger operation.

Your original `compose` implementation works as a left-to-right pipeline, but conventional mathematical `compose` applies functions from right to left.

**Left-to-right:&#x20;**`pipe()`

```javascript
const pipe = (...functions) => {
  return initialValue =>
    functions.reduce(
      (value, fn) => fn(value),
      initialValue
    );
};

const increment = num => num + 1;
const square = num => num * num;

const result = pipe(increment, square)(3);

console.log(result); // 16
```

**Right-to-left:&#x20;**`compose()`

```javascript
const compose = (...functions) => {
  return initialValue =>
    functions.reduceRight(
      (value, fn) => fn(value),
      initialValue
    );
};

const increment = num => num + 1;
const square = num => num * num;

const result = compose(square, increment)(3);

console.log(result); // 16
```

Both calculate:

\\[ (3+1)^2=16 \\]

## **6. HOF in React**

### **Example 1: Event handler factory**

```javascript
function UserList() {
  const createClickHandler = (id) => {
    return () => {
      console.log("Clicked user:", id);
    };
  };

  return (
    <>
      <button onClick={createClickHandler(101)}>
        Edit User 101
      </button>

      <button onClick={createClickHandler(102)}>
        Edit User 102
      </button>
    </>
  );
}
```

Here, `createClickHandler` returns a function.

React receives the returned function and executes it when the user clicks.

**Interview distinction:**

```javascript
<button onClick={handleClick}>
  Click
</button>
```

Passes a function reference.

```javascript
<button onClick={handleClick()}>
  Click
</button>
```

Calls the function during rendering and passes its return value. This is usually incorrect for event handlers unless the function intentionally returns another function.

### **Example 2: Higher-Order Component**

```javascript
function withAuth(Component) {
  return function ProtectedComponent(props) {
    const isAuthenticated = true;

    if (!isAuthenticated) {
      return <h2>Access Denied</h2>;
    }

    return <Component {...props} />;
  };
}

function Dashboard() {
  return <h1>Dashboard</h1>;
}

const SecureDashboard = withAuth(Dashboard);
```

A Higher-Order Component (HOC) is a React-specific pattern that accepts a component and returns an enhanced component.

### **Example 3: React.memo**

```javascript
const UserCard = React.memo(function UserCard({ user }) {
  return <h2>{user.name}</h2>;
});
```

`React.memo` accepts a component and returns a memoized component. It is commonly described as a HOC.

It can skip rendering when its props are unchanged according to its comparison behavior.

### **Example 4: Redux middleware**

```javascript
const loggerMiddleware = store => next => action => {
  console.log("Action:", action.type);

  const result = next(action);

  console.log("Updated state:", store.getState());

  return result;
};
```

This is a chain of higher-order functions:

- First function receives `store`.
- Second function receives `next`.
- Third function receives `action`.

This is also an example of currying.

## **7. Important corrections for senior interviews**

| Example        | Is it a HOF?       | Reason                                                                                                          |
| -------------- | ------------------ | --------------------------------------------------------------------------------------------------------------- |
| `map()`        | Yes                | Accepts a callback                                                                                              |
| `filter()`     | Yes                | Accepts a callback                                                                                              |
| `reduce()`     | Yes                | Accepts a callback                                                                                              |
| `setTimeout()` | Yes                | Accepts a callback                                                                                              |
| `React.memo()` | Yes                | Accepts and returns a component                                                                                 |
| `withAuth()`   | Yes                | Accepts and returns a component                                                                                 |
| `multiplier()` | Yes                | Returns a function                                                                                              |
| `useState()`   | No, not inherently | It returns a state value and setter, not a function that accepts or returns a function as its defining behavior |
| `useEffect()`  | Yes                | Accepts a callback function                                                                                     |
| Custom hooks   | Not necessarily    | They are HOFs only if they accept or return functions                                                           |

A useful distinction: **Not every function that returns an object containing a function is automatically a HOF.** The defining behavior must be accepting a function or returning a function.

# **8. Senior JavaScript Interview Questions**

### **Q1. Is a callback always a higher-order function?**

No. A callback is a function passed to another function. The function receiving it is the higher-order function.

### **Q2. Is every HOF a closure?**

No. A HOF can accept a callback without creating a closure.

```javascript
function execute(fn) {
  return fn();
}
```

This is a HOF, but it does not necessarily create a closure.

### **Q3. What is the difference between currying and HOF?**

- HOF: Accepts or returns functions.
- Currying: Transforms a function with multiple arguments into a sequence of functions, each typically accepting one argument.

```javascript
const add = a => b => a + b;

console.log(add(10)(20)); // 30
```

Currying is implemented using higher-order functions.

### **Q4. Why use HOFs in React?**

- Reusable event handlers.
- Component enhancement.
- Middleware.
- Functional composition.
- Reusable callback logic.
- Separation of concerns.

### **Q5. Can a HOF return multiple functions?**

Yes. It can return an object containing multiple functions or an array of functions.

```javascript
function createCounter() {
  let count = 0;

  return {
    increment: () => ++count,
    decrement: () => --count,
    getValue: () => count
  };
}

const counter = createCounter();

console.log(counter.increment()); // 1
console.log(counter.increment()); // 2
console.log(counter.decrement()); // 1
console.log(counter.getValue());  // 1
```

# **9. Senior-level coding practice**

Try these exercises without looking up solutions.

**Coding exercises**

6/6 hints viewed

**1. Implement a custom map() method that returns a new array.**

Hide hint

Accept a callback and pass value, index, and original array.

**2. Create a function that accepts a discount percentage and returns a discount calculator.**

Hide hint

Use a function that returns another function and retains the discount.

**3. Implement a withLogger() HOF that logs arguments and the returned result.**

Hide hint

Use rest parameters and return the original function's result.

**4. Create a function that executes another function only once.**

Hide hint

Use a closure variable to track whether it has executed.

**5. Implement a pipe() function that accepts multiple functions.**

Hide hint

Use reduce() to pass each result to the next function.

**6. Create a retry HOF that retries an asynchronous function a specified number of times.**

Hide hint

Return an async function and use try/catch inside a loop.

**My recommendation for senior React interviews:** Focus particularly on the relationship between HOFs, closures, currying, function composition, HOCs, middleware, and callback execution. Interviewers often combine these concepts into one practical coding problem.

# **Higher-Order Functions – Solutions to All 6 Coding Exercises**

Below are interview-ready JavaScript solutions with explanations, execution examples, edge cases, and time complexity.

## **1. Implement a custom&#x20;**`map()`**&#x20;method**

**Requirement:** Create a custom map method that returns a new array without modifying the original array.

```javascript
function customMap(array, callback) {
  if (!Array.isArray(array)) {
    throw new TypeError("Expected an array");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const result = [];

  for (let i = 0; i < array.length; i++) {
    if (Object.hasOwn(array, i)) {
      result[i] = callback(array[i], i, array);
    }
  }

  return result;
}

const numbers = [1, 2, 3, 4];

const result = customMap(numbers, (num, index, arr) => {
  return num * 2;
});

console.log(result);
console.log(numbers);
```

Output:

```plaintext
[2, 4, 6, 8]
[1, 2, 3, 4]
```

**Execution flow:**

| Iteration | Value | Index | Result |
| --------- | ----- | ----- | ------ |
| 1         | 1     | 0     | 2      |
| 2         | 2     | 1     | 4      |
| 3         | 3     | 2     | 6      |
| 4         | 4     | 3     | 8      |

Important interview points:

- `callback` receives value, index, and original array.
- The original array is not modified.
- Sparse array holes are preserved, as with native `map()`.
- Native `map()` also supports an optional `thisArg`, which this simplified implementation does not implement.

**Complexity:** O(n) time and O(n) output space.

## **2. Create a discount calculator using HOF**

**Requirement:** Accept a discount percentage and return a function that calculates the discounted price.

```javascript
function createDiscount(discountPercentage) {
  if (
    typeof discountPercentage !== "number" ||
    discountPercentage < 0 ||
    discountPercentage > 100
  ) {
    throw new RangeError("Discount must be between 0 and 100");
  }

  return function (price) {
    if (typeof price !== "number" || price < 0) {
      throw new TypeError("Price must be a non-negative number");
    }

    return price - (price * discountPercentage / 100);
  };
}

const festivalDiscount = createDiscount(20);
const premiumDiscount = createDiscount(30);

console.log(festivalDiscount(1000));
console.log(premiumDiscount(1000));
```

Output:

```plaintext
800
700
```

**Execution flow:**

```plaintext
createDiscount(20)
        |
        v
Returns inner function
        |
        v
festivalDiscount(1000)
        |
        v
1000 - (1000 * 20 / 100)
        |
        v
800
```

**Important concept: Closure**

The inner function remembers `discountPercentage`, even after `createDiscount()` has completed execution.

Real-world use cases:

- E-commerce discount engines.
- Tax calculators.
- Configurable pricing.
- Banking interest calculators.

**Complexity:** O(1) time and O(1) additional space per calculation.

## **3. Implement&#x20;**`withLogger()`**&#x20;HOF**

**Requirement:** Log function arguments and the returned result.

```javascript
function withLogger(fn) {
  if (typeof fn !== "function") {
    throw new TypeError("Expected a function");
  }

  return function (...args) {
    console.log("Arguments:", args);

    const result = fn.apply(this, args);

    console.log("Result:", result);

    return result;
  };
}

function add(a, b) {
  return a + b;
}

const loggedAdd = withLogger(add);

console.log(loggedAdd(10, 20));
```

Output:

```plaintext
Arguments: [10, 20]
Result: 30
30
```

**Why use&#x20;**`apply()`**?**

```javascript
fn.apply(this, args);
```

It:

- Passes all arguments to the original function.
- Preserves the calling `this` value.
- Supports functions with different numbers of arguments.

Real-world applications:

- API request logging.
- Debugging.
- Performance monitoring.
- Audit logging.

**Senior-level follow-up:** What if the original function is asynchronous?

```javascript
function withAsyncLogger(fn) {
  return async function (...args) {
    console.log("Arguments:", args);

    try {
      const result = await fn.apply(this, args);
      console.log("Result:", result);
      return result;
    } catch (error) {
      console.error("Error:", error);
      throw error;
    }
  };
}
```

This version logs resolved values and rejected errors. It also returns a Promise, so it is intended for asynchronous functions.

## **4. Create a function that executes another function only once**

**Requirement:** Even if the returned function is called multiple times, execute the original function only once.

```javascript
function once(fn) {
  let executed = false;
  let result;

  return function (...args) {
    if (!executed) {
      executed = true;
      result = fn.apply(this, args);
    }

    return result;
  };
}

function initializeApp() {
  console.log("Application initialized");
  return "Initialized";
}

const initializeOnce = once(initializeApp);

console.log(initializeOnce());
console.log(initializeOnce());
console.log(initializeOnce());
```

Output:

```plaintext
Application initialized
Initialized
Initialized
Initialized
```

**Execution flow:**

| Call   | executed before call | Original function runs? |
| ------ | -------------------- | ----------------------- |
| First  | false                | Yes                     |
| Second | true                 | No                      |
| Third  | true                 | No                      |

Why does it work?

The closure remembers the `executed` variable between calls.

**Real-world applications:**

- Application initialization.
- Registering global event listeners.
- Loading configuration once.
- Preventing duplicate initialization.

**Senior-level edge case:** This implementation does not retry if the original function throws. The `executed` flag is set before invocation, so an exception still consumes the one allowed execution.

If you want retry-on-error behavior:

```javascript
function onceSuccessful(fn) {
  let executed = false;
  let result;

  return function (...args) {
    if (!executed) {
      result = fn.apply(this, args);
      executed = true;
    }

    return result;
  };
}
```

Here, if `fn` throws, `executed` remains false.

## **5. Implement a&#x20;**`pipe()`**&#x20;function**

**Requirement:** Accept multiple functions and execute them from left to right.

```javascript
function pipe(...functions) {
  return function (initialValue) {
    return functions.reduce(
      (result, fn) => fn(result),
      initialValue
    );
  };
}

const increment = num => num + 1;
const double = num => num * 2;
const square = num => num * num;

const calculate = pipe(
  increment,
  double,
  square
);

console.log(calculate(3));
```

Output:

```plaintext
64
```

**Execution flow:**

```plaintext

Input: 3
  |
  v
increment(3) = 4
  |
  v
double(4) = 8
  |
  v
square(8) = 64
  |
  v
Output: 64

```

Why is `pipe()` a HOF?

1. It accepts multiple functions.
2. It returns a new function.

**Senior-level follow-up: What about asynchronous functions?**

For asynchronous operations, use an async pipeline:

```javascript
function asyncPipe(...functions) {
  return initialValue =>
    functions.reduce(
      (promise, fn) => promise.then(fn),
      Promise.resolve(initialValue)
    );
}

const getUser = async id => ({ id, name: "John" });

const getUserName = user => user.name;

const greet = name => `Hello ${name}`;

const pipeline = asyncPipe(
  getUser,
  getUserName,
  greet
);

pipeline(101).then(console.log);
```

Output:

```plaintext
Hello John
```

## **6. Implement a retry HOF for asynchronous functions**

**Requirement:** Retry an asynchronous operation a specified number of times when it fails.

```javascript
function retry(fn, maxRetries = 3) {
  if (typeof fn !== "function") {
    throw new TypeError("Expected a function");
  }

  if (!Number.isInteger(maxRetries) || maxRetries < 0) {
    throw new RangeError("maxRetries must be a non-negative integer");
  }

  return async function (...args) {
    let attempts = 0;

    while (true) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        attempts++;

        if (attempts > maxRetries) {
          throw error;
        }

        console.log(`Retry attempt: ${attempts}`);
      }
    }
  };
}
```

### **Example: API request retry**

```javascript
let apiCallCount = 0;

async function fetchUser() {
  apiCallCount++;

  if (apiCallCount < 3) {
    throw new Error("API temporarily unavailable");
  }

  return {
    id: 101,
    name: "John"
  };
}

const fetchUserWithRetry = retry(fetchUser, 3);

fetchUserWithRetry()
  .then(user => console.log(user))
  .catch(error => console.error(error.message));
```

Expected output:

```plaintext
Retry attempt: 1
Retry attempt: 2
{ id: 101, name: "John" }
```

### **How retry works**

| Attempt | API result | Action      |
| ------- | ---------- | ----------- |
| 1       | Failure    | Retry       |
| 2       | Failure    | Retry       |
| 3       | Success    | Return data |

Note: `maxRetries = 3` means one initial attempt plus up to three additional attempts, for a maximum of four calls.

### **Senior-level improvement: Add retry delay**

In production, immediate retries can overload an API. Use a delay between attempts.

```javascript
const delay = ms =>
  new Promise(resolve => setTimeout(resolve, ms));

function retryWithDelay(fn, maxRetries = 3, delayMs = 1000) {
  return async function (...args) {
    let attempts = 0;

    while (true) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        if (attempts >= maxRetries) {
          throw error;
        }

        attempts++;

        await delay(delayMs * 2 ** (attempts - 1));
      }
    }
  };
}
```

This uses exponential backoff:

| Retry | Delay     |
| ----- | --------- |
| 1     | 1 second  |
| 2     | 2 seconds |
| 3     | 4 seconds |

In real applications, also consider:

- Retrying only transient errors (timeouts, rate limits, selected server errors).
- Not retrying most client errors such as HTTP 400 or 401.
- Respecting `Retry-After` headers.
- Adding a maximum delay and cancellation support.
- Avoiding automatic retries for non-idempotent operations unless they have an idempotency mechanism.

## **10. Interview revision table**

| Exercise            | Main concept         | Important JavaScript feature |
| ------------------- | -------------------- | ---------------------------- |
| Custom map          | HOF                  | Callback                     |
| Discount calculator | HOF                  | Closure                      |
| withLogger          | Function wrapping    | Rest parameters, `apply()`   |
| once                | HOF                  | Closure                      |
| pipe                | Function composition | `reduce()`                   |
| retry               | Async HOF            | Promise, async/await         |

## **11. Additional senior interview questions**

1. How would you implement `once()` for an asynchronous function so concurrent calls share the same Promise?
2. How would you implement a custom `filter()` that preserves sparse array behavior?
3. How would you implement `compose()` with multiple arguments to the innermost function?
4. How would you prevent a retry mechanism from retrying HTTP 400 errors?
5. What is the difference between a HOF, callback, closure, and currying?
6. How would you implement a memoization HOF for expensive API calculations?

**Recommended next topic:** Implementing `memoize()`, `debounce()`, `throttle()`, and `once()` as reusable HOFs. These are especially valuable practical coding questions for senior JavaScript and React interviews.

# **6 Senior JavaScript Interview Questions – Solutions and Explanations**

These questions test advanced understanding of **Higher-Order Functions, Closures, Promises, Array Internals, Function Composition, and Async Programming**.

Let's solve each with production-oriented examples.

## **1. Implement&#x20;**`once()`**&#x20;for an asynchronous function so concurrent calls share the same Promise**

**Scenario:** Your React application loads user configuration from an API. Multiple components call the same initialization function simultaneously.

You want:

- The API to execute only once.
- All concurrent callers to receive the same Promise.
- All callers to receive the same result.
- Failed requests to be retryable (we'll make this configurable through the implementation).

### **Solution**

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

### **Example**

```javascript
let apiCallCount = 0;

async function fetchUserConfig() {
  apiCallCount++;

  console.log("API called");

  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    theme: "dark",
    language: "en"
  };
}

const initializeConfig = onceAsync(fetchUserConfig);

const request1 = initializeConfig();
const request2 = initializeConfig();
const request3 = initializeConfig();

Promise.all([request1, request2, request3])
  .then(results => {
    console.log(results);
    console.log("API calls:", apiCallCount);
  });
```

Output:

```plaintext
API called

[
  { theme: "dark", language: "en" },
  { theme: "dark", language: "en" },
  { theme: "dark", language: "en" }
]

API calls: 1
```

### **How does it work?**

```plaintext

initializeConfig() - Call 1
        |
        v
     No Promise
        |
        v
Create Promise and call API
        |
        +----------------+
        |                |
        v                v
initializeConfig()   initializeConfig()
     Call 2               Call 3
        |                    |
        v                    v
Return same Promise     Return same Promise
        |                    |
        +----------+---------+
                   |
                   v
             Same API result

```

**Important interview point:** The Promise is cached immediately, before the API function executes. `Promise.resolve().then(...)` also converts a synchronous exception thrown by `fn` into a rejected Promise.

### **What if the API fails?**

The implementation above caches the rejected Promise permanently.

If you want retry-on-failure behavior, reset the cached Promise:

```javascript
function onceAsyncRetryOnFailure(fn) {
  let promise;

  return function (...args) {
    if (!promise) {
      promise = Promise.resolve()
        .then(() => fn.apply(this, args))
        .catch(error => {
          promise = undefined;
          throw error;
        });
    }

    return promise;
  };
}
```

Now:

- Concurrent calls share one Promise.
- Successful results are cached.
- Failed requests clear the cache.
- A later call can retry.

**Complexity:** O(1) additional state, excluding the underlying asynchronous operation.

## **2. Implement custom&#x20;**`filter()`**&#x20;that preserves sparse array behavior**

**Scenario:** You receive an array containing missing elements (holes). You need to implement your own filter method with behavior similar to native `Array.prototype.filter()`.

### **What is a sparse array?**

```javascript
const numbers = [10, 20, , 40, 50];

console.log(numbers.length); // 5
console.log(2 in numbers);   // false
```

Index `2` is missing. It is not the same as an explicit `undefined`.

```javascript
const numbers = [10, 20, , 40];

console.log(numbers[2]); // undefined
console.log(2 in numbers); // false
```

### **Solution**

```javascript
function customFilter(array, callback, thisArg) {
  if (array == null) {
    throw new TypeError("Array cannot be null or undefined");
  }

  if (typeof callback !== "function") {
    throw new TypeError("Callback must be a function");
  }

  const source = Object(array);
  const length = source.length >>> 0;
  const result = [];

  for (let i = 0; i < length; i++) {
    if (i in source) {
      const value = source[i];

      if (callback.call(thisArg, value, i, source)) {
        result.push(value);
      }
    }
  }

  return result;
}
```

### **Example**

```javascript
const numbers = [10, 20, , 40, 50];

const result = customFilter(
  numbers,
  num => num >= 30
);

console.log(result);
```

Output:

```plaintext
[40, 50]
```

### **Important: Why use&#x20;**`i in source`**?**

Because it checks whether the property exists, including inherited properties.

Native `filter()` uses property existence checks, so inherited indexed properties can also be visited.

Compare:

```javascript
const numbers = [10, 20, , 40];

console.log(2 in numbers);
console.log(Object.hasOwn(numbers, 2));
```

Output:

```plaintext
false
false
```

For ordinary arrays, both checks behave identically for existing indexes. But if an indexed property is inherited from the prototype, `in` returns true while `Object.hasOwn()` returns false.

### **More interview points**

| Behavior                           | Native filter |
| ---------------------------------- | ------------- |
| Returns new array                  | Yes           |
| Modifies original array            | No            |
| Visits sparse holes                | No            |
| Preserves holes in result          | No            |
| Preserves matching values in order | Yes           |
| Passes value, index, array         | Yes           |

**Complexity:** O(n) time and O(k) output space, where `k` is the number of matching elements.

Note: This is an interview implementation, not a complete specification-level polyfill. It simplifies array-like length handling and some edge cases involving proxies and mutation.

## **3. Implement&#x20;**`compose()`**&#x20;with multiple arguments to the innermost function**

**Scenario:** You have multiple functions, but the first function in the execution pipeline needs two or more arguments.

For example:

```javascript
add(10, 20)
double(30)
square(60)
```

You want to compose them into one function.

### **Solution**

```javascript
function compose(...functions) {
  return function (...args) {
    if (functions.length === 0) {
      return args[0];
    }

    const lastIndex = functions.length - 1;

    const result = functions[lastIndex](...args);

    return functions
      .slice(0, lastIndex)
      .reduceRight(
        (value, fn) => fn(value),
        result
      );
  };
}
```

### **Example**

```javascript
const add = (a, b) => a + b;
const double = num => num * 2;
const square = num => num * num;

const calculate = compose(
  square,
  double,
  add
);

console.log(calculate(10, 20));
```

Output:

```plaintext
3600
```

### **Execution flow**

```plaintext

calculate(10, 20)
       |
       v
add(10, 20)
       |
       v
30
       |
       v
double(30)
       |
       v
60
       |
       v
square(60)
       |
       v
3600

```

Remember:

- `compose()` executes right to left.
- The rightmost function receives all initial arguments.
- Every subsequent function receives the previous function's result.

### **Comparison: pipe vs compose**

| Feature           | compose                              | pipe                                |
| ----------------- | ------------------------------------ | ----------------------------------- |
| Execution order   | Right to left                        | Left to right                       |
| Initial arguments | Usually passed to rightmost function | Usually passed to leftmost function |
| Main use          | Functional composition               | Sequential transformation           |

## **4. Prevent retry mechanism from retrying HTTP 400 errors**

**Scenario:** Your application calls a backend API. Sometimes it fails because of network issues, and sometimes because the request is invalid.

You should retry temporary failures, not permanent client errors.

### **Important HTTP status codes**

| Status | Meaning               | Usually retry?                       |
| ------ | --------------------- | ------------------------------------ |
| 400    | Bad Request           | No                                   |
| 401    | Unauthorized          | No, unless credentials are refreshed |
| 403    | Forbidden             | No                                   |
| 404    | Not Found             | Usually no                           |
| 408    | Request Timeout       | Often yes                            |
| 429    | Too Many Requests     | Yes, respecting Retry-After          |
| 500    | Internal Server Error | Often yes                            |
| 502    | Bad Gateway           | Often yes                            |
| 503    | Service Unavailable   | Often yes                            |
| 504    | Gateway Timeout       | Often yes                            |

### **Solution**

```javascript
function shouldRetry(error) {
  const status = error?.response?.status;

  if (status === 400 || status === 401 ||
      status === 403 || status === 404) {
    return false;
  }

  return (
    status === undefined ||
    status === 408 ||
    status === 429 ||
    status >= 500
  );
}

function retryApi(fn, maxRetries = 3) {
  return async function (...args) {
    let attempts = 0;

    while (true) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        if (
          !shouldRetry(error) ||
          attempts >= maxRetries
        ) {
          throw error;
        }

        attempts++;

        console.log(`Retrying: ${attempts}`);
      }
    }
  };
}
```

### **Example**

```javascript
async function getUser() {
  const response = await fetch("/api/users/101");

  if (!response.ok) {
    const error = new Error("API request failed");

    error.response = {
      status: response.status
    };

    throw error;
  }

  return response.json();
}

const getUserWithRetry = retryApi(getUser, 3);

getUserWithRetry()
  .then(console.log)
  .catch(console.error);
```

### **Interview explanation**

The retry mechanism:

1. Executes the API call.
2. Catches any error.
3. Checks the HTTP status.
4. Stops immediately for non-retryable errors.
5. Retries temporary failures up to the configured limit.
6. Throws the final error if all attempts fail.

**Senior-level considerations:**

- Add exponential backoff.
- Respect the `Retry-After` header for 429 and 503 responses.
- Use request timeouts and cancellation.
- Retry only operations that are safe to retry. For POST requests, consider idempotency keys.
- A native `fetch()` does not reject for HTTP 400 or 500 responses. You must check `response.ok` yourself.

## **5. Difference between HOF, Callback, Closure, and Currying**

This is a very common senior JavaScript interview question.

### **A. Higher-Order Function (HOF)**

A function that accepts another function or returns another function.

```javascript
function execute(callback) {
  return callback();
}

function greet() {
  return "Hello";
}

console.log(execute(greet));
```

Here, `execute` is a HOF.

### **B. Callback**

A function passed to another function to be executed later or as part of that function's operation.

```javascript
function processUser(callback) {
  callback("John");
}

processUser(function (name) {
  console.log(name);
});
```

Here, the anonymous function is the callback.

### **C. Closure**

A function that retains access to variables from its lexical scope, even after the outer function has finished executing.

```javascript
function counter() {
  let count = 0;

  return function () {
    return ++count;
  };
}

const increment = counter();

console.log(increment()); // 1
console.log(increment()); // 2
console.log(increment()); // 3
```

The inner function remembers `count`.

### **D. Currying**

Transforming a function that accepts multiple arguments into a sequence of functions, each accepting one argument.

```javascript
function add(a, b, c) {
  return a + b + c;
}

const curriedAdd = a => b => c => a + b + c;

console.log(curriedAdd(10)(20)(30));
```

Output:

```plaintext
60
```

### **Complete comparison**

| Concept  | Meaning                                                 | Example                      |
| -------- | ------------------------------------------------------- | ---------------------------- |
| HOF      | Accepts or returns functions                            | `map()`                      |
| Callback | Function passed as an argument                          | `setTimeout(callback, 1000)` |
| Closure  | Function retains lexical variables                      | `counter()`                  |
| Currying | Converts multi-argument function into chained functions | `add(1)(2)`                  |

### **How are they connected?**

**Higher-Order Functions**

A function accepts or returns another function.

**Callback**

A function passed as an argument.

**Closure**

A returned function can retain variables from its outer scope.

**Currying**

A technique that uses functions returning functions.

**Interview tip:** These concepts are related, but they are not interchangeable. A callback does not have to create a closure, and a HOF does not have to use currying.

## **6. Implement a memoization HOF for expensive API calculations**

**Scenario:** Your application repeatedly requests the same user details or performs expensive calculations using the same input.

Instead of executing the operation every time, cache the result and reuse it.

### **Basic implementation**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      console.log("Cache hit");
      return cache.get(key);
    }

    console.log("Cache miss");

    const result = fn.apply(this, args);

    cache.set(key, result);

    return result;
  };
}
```

### **Example**

```javascript
function expensiveCalculation(a, b) {
  console.log("Calculating...");

  return a * b;
}

const memoizedMultiply = memoize(expensiveCalculation);

console.log(memoizedMultiply(10, 20));
console.log(memoizedMultiply(10, 20));
console.log(memoizedMultiply(10, 20));
```

Output:

```plaintext
Cache miss
Calculating...
200

Cache hit
200

Cache hit
200
```

### **How does memoization work?**

```plaintext

memoizedMultiply(10, 20)
          |
          v
      Check cache
          |
      +---+---+
      |       |
    Found   Not found
      |       |
      v       v
 Return     Execute
 cached     original
 result     function
              |
              v
          Store result
              |
              v
          Return result

```

### **Advanced: Memoization for asynchronous API calls**

For API requests, cache the Promise itself. This also prevents duplicate concurrent requests.

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = Promise.resolve()
      .then(() => fn.apply(this, args))
      .catch(error => {
        cache.delete(key);
        throw error;
      });

    cache.set(key, promise);

    return promise;
  };
}
```

### **Example: Fetch user API**

```javascript
let apiCalls = 0;

async function fetchUser(userId) {
  apiCalls++;

  console.log("Calling API...");

  await new Promise(resolve => setTimeout(resolve, 1000));

  return {
    id: userId,
    name: "John"
  };
}

const memoizedFetchUser = memoizeAsync(fetchUser);

async function test() {
  const [user1, user2, user3] = await Promise.all([
    memoizedFetchUser(101),
    memoizedFetchUser(101),
    memoizedFetchUser(101)
  ]);

  console.log(user1);
  console.log(user2);
  console.log(user3);

  console.log("Total API calls:", apiCalls);
}

test();
```

Expected result:

```plaintext
Calling API...

{ id: 101, name: "John" }
{ id: 101, name: "John" }
{ id: 101, name: "John" }

Total API calls: 1
```

### **Important production considerations**

The basic implementation is an interview-level example. For production API caching, consider:

1. **Cache expiration (TTL):** Remove old results after a defined duration.
2. **Cache size:** Avoid unlimited memory growth.
3. **Error handling:** Remove rejected Promises so later requests can retry.
4. **Cache keys:** `JSON.stringify()` can have collisions or fail with circular structures and does not handle all types reliably.
5. **User isolation:** Include authentication context or user identity in cache keys where relevant.
6. **Invalidation:** Clear cached data after updates.
7. **Cancellation:** Avoid sharing one caller's abort signal across unrelated callers.

For many API applications, a dedicated data-fetching/cache library is preferable to building all these behaviors yourself.

# **Final interview revision**

| Question                               | Core concept                        | Difficulty            |
| -------------------------------------- | ----------------------------------- | --------------------- |
| Async once                             | Promise caching + closure           | Advanced              |
| Custom filter                          | Array iteration + sparse arrays     | Advanced              |
| Compose multiple arguments             | Function composition + reduceRight  | Advanced              |
| Retry HTTP errors                      | Async/await + error handling        | Advanced              |
| HOF vs callback vs closure vs currying | Functional programming fundamentals | Intermediate–Advanced |
| Memoization                            | Closure + Map + caching             | Advanced              |

## **Test your senior-level understanding**

**Senior JavaScript quiz**

6/6 answered

**1. Three components call the same onceAsync function simultaneously. How many API calls should happen?**

Three

Two

One

Incorrect – One

All callers receive the same cached Promise.

**2. Why does native filter skip sparse array holes?**

It checks whether each indexed property exists

It checks whether values are undefined

It uses JSON.stringify

Correct

The callback is invoked only for indexes that exist on the array or its prototype chain.

**3. Which function executes first in compose(square, double, add)?**

square

double

add

Incorrect – add

Composition executes right to left, so add receives the initial arguments.

**4. Should HTTP 400 normally be retried?**

Yes, always

No, it usually indicates an invalid request

Only after five seconds

Incorrect – No, it usually indicates an invalid request

Correct the request rather than retrying the same invalid input.

**5. Which concept explains why a counter function remembers its count?**

Currying

Closure

Callback

Incorrect – Closure

A closure retains access to its lexical environment.

**6. Why cache a Promise in memoizeAsync?**

To prevent duplicate concurrent requests

To convert the response to JSON

To avoid using async/await

Correct

Concurrent callers share the pending Promise rather than starting duplicate requests.

# **2/6 correct**

Try again

**Next recommended topic:** JavaScript `debounce`, `throttle`, `memoize`, and `deepClone` implementation challenges. These are particularly useful for senior frontend interviews.

# **Implementing&#x20;**`memoize()`**,&#x20;**`debounce()`**,&#x20;**`throttle()`**, and&#x20;**`once()`**&#x20;as Reusable HOFs**

These are four important JavaScript coding challenges for senior React and JavaScript developer interviews.

All four are Higher-Order Functions because they accept a function and return an enhanced function.

**Four important HOF patterns**

**memoize()**

Caches results to avoid repeated calculations.

**debounce()**

Executes after calls stop for a specified duration.

**throttle()**

Limits execution frequency.

**once()**

Executes a function only once.

# **1. Implement&#x20;**`memoize()`

## **What is memoization?**

Memoization is a technique where we store the result of a function call and reuse it when the same input is provided again.

**Real-world scenario:** A financial planning application repeatedly calculates investment projections using the same inputs.

Instead of recalculating every time, reuse the cached result.

### **Implementation**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      console.log("Cache hit");
      return cache.get(key);
    }

    console.log("Cache miss");

    const result = fn.apply(this, args);

    cache.set(key, result);

    return result;
  };
}
```

### **Example**

```javascript
function calculateInvestment(principal, rate) {
  console.log("Calculating investment...");

  return principal * (1 + rate / 100);
}

const memoizedInvestment = memoize(calculateInvestment);

console.log(memoizedInvestment(10000, 10));
console.log(memoizedInvestment(10000, 10));
console.log(memoizedInvestment(20000, 10));
```

Output:

```plaintext
Cache miss
Calculating investment...
11000

Cache hit
11000

Cache miss
Calculating investment...
22000
```

### **Execution flow**

```plaintext

memoizedInvestment(10000, 10)
           |
           v
       Check Map
           |
      +----+----+
      |         |
   Cache hit  Cache miss
      |         |
      v         v
 Return       Execute
 cached       function
 result         |
                v
             Store result
                |
                v
             Return result

```

### **Senior-level improvement**

`JSON.stringify()` is not a universally safe cache-key strategy. It can produce collisions or fail with circular objects.

For functions with primitive arguments, use nested Maps:

```javascript
function memoizePrimitive(fn) {
  const root = new Map();

  return function (...args) {
    let current = root;

    for (const arg of args) {
      if (!current.has(arg)) {
        current.set(arg, new Map());
      }

      current = current.get(arg);
    }

    if (current.has(memoizePrimitive.RESULT)) {
      return current.get(memoizePrimitive.RESULT);
    }

    const result = fn.apply(this, args);

    current.set(memoizePrimitive.RESULT, result);

    return result;
  };
}

memoizePrimitive.RESULT = Symbol("result");
```

This avoids stringifying arguments and distinguishes values such as `1` and `"1"`.

**Complexity:** Average O(k) lookup, where `k` is the number of arguments, excluding the original function's computation.

**Interview follow-up:** How would you implement memoization for asynchronous API calls?

Cache the Promise itself so concurrent requests with identical arguments share the same pending request. Delete rejected Promises to allow retries.

# **2. Implement&#x20;**`debounce()`

## **What is debounce?**

Debounce delays function execution until a specified amount of time has passed without another call.

**Real-world React scenario:** Search API integration.

When a user types:

```plaintext
R
Re
Rea
Reac
React
```

You don't want to call the search API five times.

You want to call it once after the user stops typing.

### **Implementation**

```javascript
function debounce(fn, delay) {
  let timer;

  return function (...args) {
    const context = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}
```

### **Example**

```javascript
function searchAPI(searchText) {
  console.log("API called:", searchText);
}

const debouncedSearch = debounce(searchAPI, 500);

debouncedSearch("R");
debouncedSearch("Re");
debouncedSearch("Rea");
debouncedSearch("Reac");
debouncedSearch("React");
```

Output after 500 ms without another call:

```plaintext
API called: React
```

### **Execution flow**

```plaintext

User types R
     |
     v
Start 500ms timer
     |
User types Re
     |
     v
Cancel previous timer
Start new timer
     |
User types React
     |
     v
Cancel previous timer
Start new timer
     |
500ms without typing
     |
     v
Execute searchAPI("React")

```

### **React example**

```javascript
import { useMemo, useEffect } from "react";

function SearchBox() {
  const search = useMemo(
    () =>
      debounce((value) => {
        console.log("Searching:", value);
      }, 500),
    []
  );

  useEffect(() => {
    return () => {
      clearTimeout(search.timer);
    };
  }, [search]);

  return (
    <input
      placeholder="Search products"
      onChange={(event) => search(event.target.value)}
    />
  );
}
```

The preceding example needs an exposed cancellation method to clear the timer properly. Here is the improved implementation:

```javascript
function debounce(fn, delay) {
  let timer;

  function debounced(...args) {
    const context = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      timer = undefined;
      fn.apply(context, args);
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
  };

  return debounced;
}
```

Now cleanup works:

```javascript
useEffect(() => {
  return () => search.cancel();
}, [search]);
```

**Important:** In production React applications, also consider aborting an in-flight search request when a newer search begins. Debouncing prevents excess request starts; it does not automatically cancel requests already sent.

### **Senior-level follow-up: Leading and trailing debounce**

- Leading: Execute immediately on the first call.
- Trailing: Execute after calls stop.
- Leading + trailing: Support both behaviors.

These options are common in utility libraries such as Lodash.

**Complexity:** O(1) additional state and O(1) work per invocation, excluding the callback.

# **3. Implement&#x20;**`throttle()`

## **What is throttle?**

Throttle ensures a function executes at most once during a specified time interval.

**Real-world scenario:** A user scrolls a long dashboard.

The scroll event can fire many times per second. You don't want to run expensive calculations for every event.

### **Implementation – Leading throttle**

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;

  return function (...args) {
    const now = Date.now();

    if (now - lastExecution >= delay) {
      lastExecution = now;

      return fn.apply(this, args);
    }
  };
}
```

### **Example**

```javascript
function handleScroll() {
  console.log("Scroll event executed");
}

const throttledScroll = throttle(handleScroll, 1000);

window.addEventListener("scroll", throttledScroll);
```

The function executes at most once per 1000 ms, while events continue arriving.

### **Execution flow**

```plaintext

Scroll event 1
      |
      v
Execute immediately
      |
Scroll event 2
      |
      v
Ignore (within 1000ms)
      |
Scroll event 3
      |
      v
Ignore (within 1000ms)
      |
1000ms interval passed
      |
      v
Next scroll event executes

```

### **Improved throttle with leading and trailing behavior**

The previous version can drop the final event. A more complete implementation supports a trailing call:

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;
  let timer;
  let lastArgs;
  let lastThis;

  function throttled(...args) {
    const now = Date.now();
    const remaining = delay - (now - lastExecution);

    lastArgs = args;
    lastThis = this;

    if (remaining <= 0) {
      clearTimeout(timer);
      timer = undefined;
      lastExecution = now;

      fn.apply(lastThis, lastArgs);
      lastArgs = lastThis = undefined;
    } else if (!timer) {
      timer = setTimeout(() => {
        lastExecution = Date.now();
        timer = undefined;

        fn.apply(lastThis, lastArgs);
        lastArgs = lastThis = undefined;
      }, remaining);
    }
  }

  throttled.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    lastExecution = 0;
    lastArgs = lastThis = undefined;
  };

  return throttled;
}
```

This version:

- Executes the first call immediately.
- Limits executions during the interval.
- Retains the latest arguments for a trailing execution.
- Provides a cancellation method.

**Complexity:** O(1) additional state and O(1) work per invocation, excluding the callback.

# **4. Implement&#x20;**`once()`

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

# **5. Comparison: Memoize vs Debounce vs Throttle vs Once**

| Feature        | Memoize                | Debounce        | Throttle        | Once                |
| -------------- | ---------------------- | --------------- | --------------- | ------------------- |
| Main purpose   | Cache result           | Delay execution | Limit frequency | Execute once        |
| Uses closure   | Yes                    | Yes             | Yes             | Yes                 |
| Uses timer     | No                     | Yes             | Yes             | No                  |
| Repeated calls | Reuse result           | Reset timer     | Limit calls     | Return first result |
| Common use     | Expensive calculations | Search input    | Scroll/resize   | Initialization      |

## **Real-world React use cases**

| Scenario                               | Best technique            |
| -------------------------------------- | ------------------------- |
| Search input API                       | Debounce                  |
| Window scroll handler                  | Throttle                  |
| Expensive calculations                 | Memoize                   |
| One-time initialization                | Once                      |
| Prevent duplicate concurrent API calls | Async memoize / onceAsync |

# **6. Important interview differences**

**Debounce vs Throttle**

**Debounce**

[Debouncing and Throttling in Javascript | by ArhamChowdhury | Medium](https://images.openai.com/static-rsc-4/1mw2QRWxpfGH8DaQH8rrEy-WmfJP4Y0CCj2dyZXmtemm_WSvDlmIfpoAuZ4CjYUFEvlBDHHRvw63Hiumo2vBVdF8VBBoVDky5chkz8DeoqLSecVMNJ9ZYp6IgXGb-nOblyjjNTmRRcRM7sOUXQnMScIQWCk6-CueSN-my8h9ufs?purpose=inline)

Wait until activity stops.

**Throttle**

[Debouncing and Throttling in Javascript | by ArhamChowdhury | Medium](https://images.openai.com/static-rsc-4/T1PCuWzqWjqkgumJ9Omdr1xJzO6pO_Hq4PU5gUqlN2rY2JyIyxVU9qe3MHTfwtyASnsf5w0MCgYqB4ocXFgYNDhldZFJkMTRySSr0RJKByLT72bMAffRiP5Jw_tXa6v9NMbh5jJKFbXM4U7zyErm5ITwrKcQKKF9DnFt9J7gpe0?purpose=inline)

Execute at controlled intervals.

Example:

- Search typing: Debounce.
- Scrolling: Throttle.
- Expensive calculation: Memoize.
- Application initialization: Once.

# **7. Senior-level coding practice**

Try these additional variations:

**Advanced HOF exercises**

6/6 hints viewed

**1. Implement memoize() with a maximum cache size of 100 entries.**

Hide hint

Use Map and evict the oldest entry when the limit is reached.

**2. Implement debounce() with leading and trailing options.**

Hide hint

Track the timer and whether the first call in a burst has executed.

**3. Implement throttle() with a cancel() and flush() method.**

Hide hint

Store pending arguments and expose methods on the returned function.

**4. Implement once() so that a failed function call can be retried.**

Hide hint

Set the called flag only after successful execution.

**5. Implement async memoization with a TTL of 5 seconds.**

Hide hint

Store the Promise and its expiration timestamp.

**6. Implement a debounce function that returns a Promise for the eventual callback result.**

Hide hint

Maintain pending callers and resolve or reject them when the scheduled execution finishes.

**Senior interview advice:** Don't just write the basic implementation. Explain closures, execution timing, `this` preservation, cancellation, memory management, async behavior, error handling, and edge cases. Those details distinguish a senior-level answer from a basic implementation.

# **Advanced Higher-Order Function Exercises – Solutions**

These six exercises test important senior JavaScript concepts: **cache eviction, closures, timers, execution control, Promise handling, and error recovery**.

## **1. Implement&#x20;**`memoize()`**&#x20;with a maximum cache size of 100 entries**

**Requirement:** Store function results in a `Map`. When the cache reaches 100 entries, remove the oldest entry.

```javascript
function memoize(fn, maxSize = 100) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    // Cache hit: move entry to the newest position
    if (cache.has(key)) {
      const value = cache.get(key);

      cache.delete(key);
      cache.set(key, value);

      return value;
    }

    const result = fn.apply(this, args);

    // Evict oldest entry if cache is full
    if (cache.size >= maxSize) {
      const oldestKey = cache.keys().next().value;
      cache.delete(oldestKey);
    }

    cache.set(key, result);

    return result;
  };
}
```

**Usage:**

```javascript
const calculateSquare = memoize(number => {
  console.log("Calculating...");
  return number * number;
});

console.log(calculateSquare(5)); // Calculates: 25
console.log(calculateSquare(5)); // Cached: 25
console.log(calculateSquare(10)); // Calculates: 100
```

**How it works:**

1. First call calculates the result and stores it.
2. Repeated calls retrieve the cached result.
3. Cache hits move entries to the newest position.
4. When the cache is full, the oldest entry is removed.

This is an **LRU (Least Recently Used)** cache strategy.

**Complexity:** Average O(1) cache lookup, insertion and eviction.

> Interview note: `JSON.stringify(args)` is a simplified cache-key strategy. It can fail with circular references and produce incorrect or ambiguous keys for some values. A production implementation needs a deliberate key strategy.

## **2. Implement&#x20;**`debounce()`**&#x20;with leading and trailing options**

**Requirement:**

- Leading: Execute immediately on the first call.
- Trailing: Execute after the calls stop for the specified delay.
- Both options should be configurable.

```javascript
function debounce(fn, delay, options = {}) {
  const { leading = false, trailing = true } = options;

  let timer;
  let lastArgs;
  let lastThis;
  let leadingExecuted = false;

  function debounced(...args) {
    lastArgs = args;
    lastThis = this;

    const isFirstCall = timer === undefined;

    if (timer !== undefined) {
      clearTimeout(timer);
    }

    if (leading && isFirstCall && !leadingExecuted) {
      fn.apply(lastThis, lastArgs);
      leadingExecuted = true;
    }

    timer = setTimeout(() => {
      if (trailing && (!leading || !isFirstCall || !leadingExecuted)) {
        fn.apply(lastThis, lastArgs);
      }

      timer = undefined;
      leadingExecuted = false;
      lastArgs = lastThis = undefined;
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
    leadingExecuted = false;
    lastArgs = lastThis = undefined;
  };

  return debounced;
}
```

**Usage:**

```javascript
const search = debounce(
  value => console.log("Searching:", value),
  500,
  {
    leading: true,
    trailing: true
  }
);

search("R");
search("Re");
search("React");
```

**Expected behavior:**

- `"R"` executes immediately.
- `"Re"` and `"React"` reset the timer.
- `"React"` executes after 500 ms of inactivity.

**Real-world use cases:**

- Search input with immediate feedback.
- Autosave functionality.
- Form validation.
- Window resize handling.

**Important:** This implementation treats a single call with both options enabled as one leading execution, without a duplicate trailing execution.

## **3. Implement&#x20;**`throttle()`**&#x20;with&#x20;**`cancel()`**&#x20;and&#x20;**`flush()`

**Requirement:**

- Execute immediately on the first call.
- Limit subsequent executions to once per interval.
- `cancel()` removes pending execution.
- `flush()` executes pending work immediately.

```javascript
function throttle(fn, delay) {
  let lastExecution = 0;
  let timer;
  let lastArgs;
  let lastThis;

  function invoke() {
    lastExecution = Date.now();

    const args = lastArgs;
    const context = lastThis;

    lastArgs = lastThis = undefined;

    return fn.apply(context, args);
  }

  function throttled(...args) {
    const now = Date.now();
    const remaining = delay - (now - lastExecution);

    lastArgs = args;
    lastThis = this;

    if (remaining <= 0) {
      if (timer) {
        clearTimeout(timer);
        timer = undefined;
      }

      return invoke();
    }

    if (!timer) {
      timer = setTimeout(() => {
        timer = undefined;
        invoke();
      }, remaining);
    }
  }

  throttled.cancel = () => {
    clearTimeout(timer);

    timer = undefined;
    lastExecution = 0;
    lastArgs = lastThis = undefined;
  };

  throttled.flush = () => {
    if (!timer) return;

    clearTimeout(timer);
    timer = undefined;

    return invoke();
  };

  return throttled;
}
```

**Usage:**

```javascript
const handleScroll = throttle(() => {
  console.log("Scroll event executed");
}, 1000);

window.addEventListener("scroll", handleScroll);

// Cancel pending execution
handleScroll.cancel();

// Execute pending callback immediately
handleScroll.flush();
```

**Understanding the methods:**

| Method       | Behavior                              |
| ------------ | ------------------------------------- |
| `throttle()` | Controls execution frequency          |
| `cancel()`   | Cancels pending execution             |
| `flush()`    | Immediately executes pending callback |

**Real-world use cases:**

- Scroll event handling.
- Mouse movement tracking.
- Window resizing.
- Continuous user interactions.

**Interview distinction:** Debounce waits for inactivity; throttle controls how frequently a function can execute.

## **4. Implement&#x20;**`once()`**&#x20;so that a failed function call can be retried**

**Requirement:** Execute the function only once after a successful execution. If it throws an error, allow another attempt.

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) {
      return result;
    }

    const value = fn.apply(this, args);

    // Mark successful only after execution
    called = true;
    result = value;

    return result;
  };
}
```

**Usage:**

```javascript
let attempts = 0;

const initialize = once(() => {
  attempts++;

  if (attempts === 1) {
    throw new Error("Initialization failed");
  }

  return "Initialized successfully";
});

try {
  initialize();
} catch (error) {
  console.log(error.message);
}

console.log(initialize()); // Initialized successfully
console.log(initialize()); // Initialized successfully

console.log(attempts); // 2
```

**Execution flow:**

1. First call throws an error.
2. `called` remains `false`.
3. Second call executes again.
4. Second call succeeds and stores the result.
5. Further calls return the stored result.

**Real-world use cases:**

- Application initialization.
- Database connection setup.
- Configuration loading.
- One-time event registration.

**Important:** This version handles synchronous functions. For asynchronous functions, cache the Promise so concurrent calls share the same execution.

## **5. Implement async memoization with a TTL of 5 seconds**

**Requirement:**

- Cache asynchronous results.
- Store the Promise.
- Cache entries expire after 5 seconds.
- Concurrent calls with the same key share the same Promise.
- Remove rejected Promises so they can be retried.

```javascript
function memoizeAsync(fn, ttl = 5000) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);
    const now = Date.now();

    const cached = cache.get(key);

    if (cached && cached.expiry > now) {
      return cached.promise;
    }

    const promise = Promise.resolve()
      .then(() => fn.apply(this, args))
      .catch(error => {
        // Remove only if this Promise is still the cached one
        if (cache.get(key)?.promise === promise) {
          cache.delete(key);
        }

        throw error;
      });

    cache.set(key, {
      promise,
      expiry: now + ttl
    });

    return promise;
  };
}
```

**Usage:**

```javascript
const fetchUser = memoizeAsync(async userId => {
  console.log("API called");

  const response = await fetch(`/api/users/${userId}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}, 5000);

fetchUser(101).then(console.log);
fetchUser(101).then(console.log);
```

**Execution flow:**

**First call**

API executes and Promise is stored.

**Second call within 5 seconds**

Returns the same cached Promise. No additional API call.

**After 5 seconds**

Cache entry expires. Next call executes the API again.

**Real-world use cases:**

- User profile API caching.
- Product details API.
- Dashboard data fetching.
- Avoiding duplicate concurrent API requests.

**Senior interview considerations:**

- Add a maximum cache size to prevent memory growth.
- Include user or authentication context in the cache key when required.
- Consider invalidation when data changes.
- Decide whether TTL starts when the request begins or when it succeeds. This implementation starts TTL when the request begins.

## **6. Implement debounce that returns a Promise for the eventual callback result**

**Requirement:**

- Every call returns a Promise.
- Only the final callback executes after the delay.
- All pending callers receive the eventual result.
- Callback errors reject all pending Promises.

```javascript
function debouncePromise(fn, delay) {
  let timer;
  let pendingCalls = [];

  return function (...args) {
    const context = this;

    return new Promise((resolve, reject) => {
      pendingCalls.push({ resolve, reject });

      clearTimeout(timer);

      timer = setTimeout(async () => {
        const calls = pendingCalls;
        pendingCalls = [];

        try {
          const result = await fn.apply(context, args);

          calls.forEach(call => call.resolve(result));
        } catch (error) {
          calls.forEach(call => call.reject(error));
        }
      }, delay);
    });
  };
}
```

**Usage:**

```javascript
const searchUsers = debouncePromise(async query => {
  console.log("API called:", query);

  const response = await fetch(
    `/api/users?search=${encodeURIComponent(query)}`
  );

  if (!response.ok) {
    throw new Error("Search failed");
  }

  return response.json();
}, 500);

const first = searchUsers("R");
const second = searchUsers("Re");
const third = searchUsers("React");

Promise.all([first, second, third])
  .then(results => {
    console.log(results);
  })
  .catch(error => {
    console.error(error);
  });
```

**Expected behavior:**

- Three calls happen.
- Only the final query `"React"` executes.
- All three Promises resolve with the same result.
- If the callback fails, all three Promises reject with the error.

**Real-world use cases:**

- Search autocomplete with Promise-based results.
- Debounced API calls.
- Async validation.
- Typeahead components.

**Important production consideration:** This implementation resolves all callers with the result of the latest call. It does not provide individual cancellation. A production implementation may also need `.cancel()`, which must reject or otherwise settle all pending Promises to avoid leaving them unresolved.

## **Final revision: Compare all six HOFs**

| Exercise                  | Main concept                | Real-world application |
| ------------------------- | --------------------------- | ---------------------- |
| Memoize with limit        | LRU cache                   | Expensive calculations |
| Debounce leading/trailing | Timer and execution control | Search and autosave    |
| Throttle cancel/flush     | Rate limiting               | Scroll and resize      |
| Once with retry           | Closure and error handling  | Initialization         |
| Async memoize with TTL    | Promise caching             | API response caching   |
| Promise debounce          | Promise coordination        | Async search           |

## **Senior-level interview questions**

Try answering these without looking at the solutions:

1. Why should an async memoization function cache the Promise instead of only the resolved value?
2. What happens if two requests with different arguments produce the same `JSON.stringify()` key?
3. How would you prevent a stale API response from overwriting newer search results?
4. What is the difference between leading-edge and trailing-edge debounce?
5. Why should `once()` set its flag only after successful execution?
6. How would you implement a bounded async cache with both TTL and LRU eviction?

**Key takeaway:** These exercises go beyond basic HOF syntax. They test whether you can manage function execution, state retained in closures, asynchronous operations, failures, and resource limits.

# **Advanced HOF Concepts: Deep Explanation**

The six exercises demonstrate much more than passing functions as arguments or returning functions. They test how JavaScript manages **closures, execution timing, function context, asynchronous operations, cancellation, errors, and memory**.

Let's understand each concept using the implementations from the previous exercises.

## **1. Closures: How HOFs remember information**

A closure occurs when an inner function retains access to variables from its outer function's lexical scope, even after the outer function has finished executing.

Consider:

```javascript
function createCounter() {
  let count = 0;

  return function () {
    count++;
    return count;
  };
}

const counter = createCounter();

console.log(counter()); // 1
console.log(counter()); // 2
console.log(counter()); // 3
```

### **Execution flow**

**1. createCounter() executes**

Creates `count = 0`.

**2. Inner function is returned**

The inner function retains access to `count`.

**3. Outer function finishes**

The `count` variable remains reachable through the returned function.

**4. Every call updates the same variable**

The counter remembers its previous value.

### **How closures are used in our HOF exercises**

| HOF                 | Variables retained through closure  |
| ------------------- | ----------------------------------- |
| `memoize()`         | Cache Map                           |
| `debounce()`        | Timer, arguments, context           |
| `throttle()`        | Last execution time, pending timer  |
| `once()`            | Called flag, previous result        |
| `memoizeAsync()`    | Cache Map and TTL                   |
| `debouncePromise()` | Timer and pending Promise callbacks |

For example, in `once()`:

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) return result;

    result = fn.apply(this, args);
    called = true;

    return result;
  };
}
```

The returned function remembers `called` and `result`.

**Senior interview question:**

What happens if we create 1,000 instances of `once()`?

Each instance has its own closure state. Each has its own `called` flag and `result`.

## **2. Execution timing: When does a function execute?**

Execution timing is especially important in debounce, throttle, and async memoization.

### **A. Immediate execution**

```javascript
function handleClick() {
  console.log("Executed");
}

handleClick();

console.log("Next statement");
```

Output:

```plaintext
Executed
Next statement
```

The function executes synchronously.

### **B. Delayed execution with setTimeout**

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Timer executed");
}, 1000);

console.log("End");
```

Output:

```plaintext
Start
End
Timer executed
```

`setTimeout()` schedules a callback. It does not pause JavaScript execution.

The callback runs when its delay has elapsed and the event loop can execute it. The actual delay can be longer than requested.

### **C. Debounce timing**

Debounce resets its timer whenever a new call arrives.

**Example: 500 ms debounce**

Illustrative timeline

**Call 1**

0 ms

**Call 2**

200 ms

**Call 3**

400 ms

**Execution**

900 ms

The callback executes 500 ms after the last call.

### **D. Throttle timing**

Throttle allows execution at controlled intervals.

```javascript
const throttled = throttle(() => {
  console.log("Executed");
}, 1000);
```

If calls happen continuously, throttle executes immediately and then at most once per interval (with a trailing execution if one is pending).

### **Debounce versus throttle**

| Behavior         | Debounce                            | Throttle                    |
| ---------------- | ----------------------------------- | --------------------------- |
| Main purpose     | Wait for inactivity                 | Limit execution frequency   |
| Timer reset      | Every call                          | Only schedules pending work |
| First execution  | Depends on leading option           | Commonly immediate          |
| Typical use      | Search input                        | Scroll events               |
| Continuous calls | May never execute trailing callback | Executes periodically       |

**Interview trap:** A 500 ms timer does not guarantee execution at exactly 500 ms. JavaScript scheduling and event-loop workload affect the actual execution time.

## **3.&#x20;**`this`**&#x20;preservation: Why use&#x20;**`apply()`**?**

JavaScript's `this` depends on how a function is called.

Consider:

```javascript
const user = {
  name: "Sudhir",

  greet() {
    console.log(this.name);
  }
};

user.greet(); // Sudhir
```

Here, `this` refers to `user`.

Now consider:

```javascript
function logger(fn) {
  return function (...args) {
    return fn(...args);
  };
}

const wrappedGreet = logger(user.greet);

wrappedGreet(); // undefined (or global value in non-strict mode)
```

The original receiver was lost because `fn()` is called without `user`.

### **Correct implementation**

```javascript
function logger(fn) {
  return function (...args) {
    return fn.apply(this, args);
  };
}
```

Usage:

```javascript
const wrappedGreet = logger(user.greet);

wrappedGreet.call(user); // Sudhir
```

### **Understanding call, apply and bind**

| Method    | Purpose                                                   |
| --------- | --------------------------------------------------------- |
| `call()`  | Invokes function with a receiver and individual arguments |
| `apply()` | Invokes function with a receiver and an argument array    |
| `bind()`  | Returns a new function with a bound receiver              |

Example:

```javascript
function introduce(city, country) {
  return `${this.name} lives in ${city}, ${country}`;
}

const person = { name: "Alex" };

console.log(introduce.call(person, "Pune", "India"));

console.log(introduce.apply(person, ["Pune", "India"]));

const boundIntroduce = introduce.bind(person, "Pune");

console.log(boundIntroduce("India"));
```

### **Why this matters in HOFs**

When creating wrappers around functions, preserve:

- The original `this`.
- All arguments.
- The return value.
- Errors thrown by the original function.

**Important:** Arrow functions do not have their own `this`. Using an arrow function for a wrapper can change the intended receiver behavior.

## **4. Cancellation: How do we stop scheduled execution?**

Cancellation is important for debounce and throttle because both use timers.

### **Example: Debounce cancellation**

```javascript
function debounce(fn, delay) {
  let timer;

  function debounced(...args) {
    const context = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  }

  debounced.cancel = () => {
    clearTimeout(timer);
    timer = undefined;
  };

  return debounced;
}
```

Usage:

```javascript
const search = debounce(value => {
  console.log("Searching:", value);
}, 500);

search("React");

search.cancel();
```

The scheduled callback will not execute.

### **What does cancellation actually mean?**

| Operation                 | What it cancels                                            |
| ------------------------- | ---------------------------------------------------------- |
| `clearTimeout()`          | A scheduled timer callback                                 |
| `debounced.cancel()`      | The timer managed by the debounce wrapper                  |
| `throttled.cancel()`      | Pending throttled execution                                |
| `AbortController.abort()` | Supported in-flight asynchronous operations, such as fetch |

### **Important distinction: Timer cancellation versus API cancellation**

Suppose:

```javascript
const response = await fetch("/api/users");
```

If the request has already started, calling `clearTimeout()` cannot cancel the network request.

For that, use `AbortController`:

```javascript
const controller = new AbortController();

fetch("/api/users", {
  signal: controller.signal
});

// Cancel the in-flight request
controller.abort();
```

### **React real-world example**

```javascript
import { useEffect, useMemo } from "react";

function SearchBox() {
  const search = useMemo(
    () => debounce(value => {
      console.log("Search:", value);
    }, 500),
    []
  );

  useEffect(() => {
    return () => {
      search.cancel();
    };
  }, [search]);

  return (
    <input
      onChange={event => search(event.target.value)}
      placeholder="Search..."
    />
  );
}
```

Why cleanup?

When the component unmounts, we don't want a previously scheduled callback executing unexpectedly.

For real API search, also consider aborting an in-flight request and preventing stale responses from updating the UI.

## **5. Memory management: Can closures cause memory leaks?**

Closures are not memory leaks by themselves.

However, a closure can keep references to objects alive longer than expected.

Consider:

```javascript
function createHandler() {
  const largeData = new Array(1000000).fill("data");

  return function () {
    console.log(largeData.length);
  };
}

const handler = createHandler();
```

The returned function references `largeData`.

As long as `handler` remains reachable, the data it needs must remain available.

When no reachable references remain, JavaScript's garbage collector can reclaim the memory.

### **Memory risks in our HOFs**

| HOF                 | Potential memory issue                     | Solution                                  |
| ------------------- | ------------------------------------------ | ----------------------------------------- |
| `memoize()`         | Cache grows indefinitely                   | Maximum cache size                        |
| `debounce()`        | Timer retains arguments and context        | Cancel timer and clear references         |
| `throttle()`        | Pending timer retains arguments            | Cancel and clear pending state            |
| `once()`            | Stored result remains in closure           | Avoid storing unnecessarily large results |
| `memoizeAsync()`    | Promises and results remain cached         | TTL, LRU, invalidation                    |
| `debouncePromise()` | Pending callbacks retain caller references | Resolve/reject and clear pending list     |

### **Example: Cache memory problem**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (value) {
    if (cache.has(value)) {
      return cache.get(value);
    }

    const result = fn(value);

    cache.set(value, result);

    return result;
  };
}
```

If this function receives millions of unique values, the Map can grow indefinitely.

A bounded cache helps:

```javascript
if (cache.size >= 100) {
  const oldestKey = cache.keys().next().value;
  cache.delete(oldestKey);
}
```

### **Map versus WeakMap**

| Map                                | WeakMap                                                                 |
| ---------------------------------- | ----------------------------------------------------------------------- |
| Keys can be primitives or objects  | Keys must be objects or non-registered symbols                          |
| Strong references to keys          | Weak references to keys                                                 |
| Iterable                           | Not iterable                                                            |
| Can grow until entries are removed | Entries can be garbage-collected when keys become otherwise unreachable |

**Interview point:** WeakMap is useful for associating metadata with objects without keeping those objects alive solely because of the map. It cannot directly replace a general-purpose memoization cache because it cannot use primitive keys or be iterated.

## **6. Async behavior: Promises and the event loop**

This is one of the most important senior JavaScript interview topics.

Consider:

```javascript
console.log("A");

setTimeout(() => {
  console.log("B");
}, 0);

Promise.resolve().then(() => {
  console.log("C");
});

console.log("D");
```

Output:

```plaintext
A
D
C
B
```

Why?

1. Synchronous code executes first.
2. Promise callbacks are scheduled as microtasks.
3. Timer callbacks are scheduled as tasks (commonly called macrotasks).
4. Microtasks are processed before the next timer task, after the current synchronous execution completes.

### **Async memoization**

Consider:

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = fn(...args);

    cache.set(key, promise);

    return promise;
  };
}
```

Suppose two calls happen almost simultaneously:

```javascript
const first = fetchUser(101);
const second = fetchUser(101);
```

Without caching the Promise, both calls may start separate API requests.

With Promise caching:

**First call: fetchUser(101)**

Starts API request and stores Promise.

**Second call: fetchUser(101)**

Receives the same Promise.

**Promise resolves**

Both callers receive the same result.

This technique is often called **request deduplication** or *single-flight execution*.

### **Async error handling**

There is a major difference between synchronous and asynchronous errors.

Synchronous:

```javascript
try {
  throw new Error("Something failed");
} catch (error) {
  console.log(error.message);
}
```

Asynchronous:

```javascript
async function getUser() {
  throw new Error("API failed");
}

getUser().catch(error => {
  console.log(error.message);
});
```

An `async` function always returns a Promise. A thrown error becomes a rejected Promise.

### **Important interview question**

What is wrong with this code?

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return async function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = await fn(...args);

    cache.set(key, result);

    return result;
  };
}
```

**Answer:** It caches only after the Promise resolves. Multiple concurrent calls can therefore start duplicate requests.

A better approach is to store the Promise immediately, then remove it if it rejects.

## **7. Error handling: What happens when an HOF callback fails?**

Consider our `once()` function.

Incorrect:

```javascript
function once(fn) {
  let called = false;

  return function (...args) {
    if (called) return;

    called = true;

    return fn.apply(this, args);
  };
}
```

Problem:

If `fn()` throws an error, `called` remains `true`. Future calls cannot retry.

Correct:

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) return result;

    const value = fn.apply(this, args);

    called = true;
    result = value;

    return result;
  };
}
```

The flag is updated only after successful execution.

### **Error handling across HOFs**

| HOF              | Possible failure         | Recommended handling                       |
| ---------------- | ------------------------ | ------------------------------------------ |
| Memoize          | Original function throws | Do not cache failed result                 |
| Debounce         | Callback throws          | Handle inside scheduled callback           |
| Throttle         | Callback throws          | Decide whether interval should still count |
| Once             | First execution fails    | Keep retry possible                        |
| Async memoize    | Promise rejects          | Remove rejected Promise                    |
| Promise debounce | Callback rejects         | Reject all pending callers                 |

### **Retry with exponential backoff**

In API calls, immediately retrying a failing request may overload the server.

Use exponential backoff:

```javascript
function retry(fn, maxRetries = 3, delay = 1000) {
  return async function (...args) {
    let attempts = 0;

    while (true) {
      try {
        return await fn.apply(this, args);
      } catch (error) {
        if (attempts >= maxRetries) {
          throw error;
        }

        attempts++;

        const waitTime = delay * 2 ** (attempts - 1);

        await new Promise(resolve => {
          setTimeout(resolve, waitTime);
        });
      }
    }
  };
}
```

For a 1-second initial delay:

| Retry        | Delay     |
| ------------ | --------- |
| First retry  | 1 second  |
| Second retry | 2 seconds |
| Third retry  | 4 seconds |

Production systems should also limit retries to appropriate transient failures and support cancellation.

## **8. Edge cases you should know for interviews**

These are the most important issues to consider when implementing reusable HOFs.

| Edge case                  | Why it matters                               | Recommended handling                              |
| -------------------------- | -------------------------------------------- | ------------------------------------------------- |
| Invalid callback           | Non-function passed to HOF                   | Validate with `typeof fn === "function"`          |
| Negative delay             | Unexpected timer behavior                    | Validate delay                                    |
| Zero delay                 | Immediate scheduling may be expected         | Define behavior explicitly                        |
| Empty arguments            | Cache-key collision risk                     | Use a deliberate key strategy                     |
| Circular objects           | `JSON.stringify()` throws                    | Use another keying strategy                       |
| Different `this` values    | Same arguments may produce different results | Include receiver in cache policy or bind function |
| Callback throws            | State may become inconsistent                | Update state only after success                   |
| Promise rejection          | Failed result may stay cached                | Delete rejected entry                             |
| Concurrent calls           | Duplicate API execution                      | Cache Promise immediately                         |
| Component unmount          | Scheduled callback may execute later         | Cancel timer in cleanup                           |
| Large cache                | Memory growth                                | LRU or TTL                                        |
| Stale API response         | Older response can overwrite newer data      | Use request IDs or abort signals                  |
| Repeated cancellation      | Timer may already be cleared                 | Make cancellation idempotent                      |
| Flush without pending work | Nothing should execute                       | Return safely                                     |

## **9. Test your understanding**

Try these senior-level questions.

**Knowledge check**

6/6 answered

**1. Why does a memoized function use a closure?**

To retain the cache between calls

To make the function asynchronous

To prevent garbage collection

To bind this automatically

**Incorrect — To retain the cache between calls**

The returned function retains access to the Map created in the outer function.

**2. What is the main reason to cache a Promise in async memoization?**

To make fetch synchronous

To deduplicate concurrent requests

To cancel all requests

To avoid using await

**Incorrect — To deduplicate concurrent requests**

Caching the Promise immediately lets concurrent callers share the same in-flight operation.

**3. What does clearTimeout() cancel?**

An already completed API request

A Promise rejection

A scheduled timer callback that has not run

All callbacks in the event loop

**Incorrect — A scheduled timer callback that has not run**

clearTimeout cancels a pending timer, not an API request that has already started.

**4. Why use fn.apply(this, args) in an HOF wrapper?**

To preserve the receiver and forward arguments

To convert the function to async

To cache its result

To create a closure

**Incorrect — To preserve the receiver and forward arguments**

apply invokes the original function with the wrapper's receiver and the supplied arguments.

**5. When should once() set called = true?**

Before invoking fn

After successful synchronous execution

When the wrapper is created

After every call

**Correct**

Setting the flag after success allows a synchronous failure to be retried.

**6. What is a potential memory problem with memoize()?**

It always creates timers

Its cache can grow without bound

It disables garbage collection

It converts values into strings

**Incorrect — Its cache can grow without bound**

A long-lived Map retains its entries until they are removed or the Map becomes unreachable.

Check answersReset

# **1/6 correct**

## **10. Final senior developer revision**

Remember these eight principles:

1. **Closures:** Retain state between function calls.
2. **Execution timing:** Understand synchronous execution, timers, microtasks and the event loop.
3. `this`**&#x20;preservation:** Use `call`, `apply` or `bind` appropriately.
4. **Cancellation:** Clear timers and abort supported in-flight operations separately.
5. **Memory management:** Control cache growth and release unnecessary references.
6. **Async behavior:** Cache Promises to deduplicate concurrent work.
7. **Error handling:** Do not permanently cache failed operations unless explicitly intended.
8. **Edge cases:** Validate inputs, handle repeated calls, and define behavior for empty or invalid inputs.

**Senior interview takeaway:** A good HOF implementation is not just one that works for the happy path. It must also behave predictably under repeated calls, concurrent requests, failures, cancellation, and long-running application usage.

# **Senior JavaScript Interview Answers: Advanced HOFs**

These six questions test whether you understand not only how HOFs work, but also how to make them reliable in real-world applications.

## **1. Why should async memoization cache the Promise instead of only the resolved value?**

**Interview answer:**

We cache the Promise immediately to prevent duplicate requests when multiple calls happen concurrently with the same arguments.

If we cache only the resolved value, every call made before the first request finishes can start another API request.

### **Incorrect implementation**

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return async function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const result = await fn(...args);

    cache.set(key, result);

    return result;
  };
}
```

### **What goes wrong?**

```javascript
const fetchUser = memoizeAsync(async id => {
  console.log("API called:", id);

  return { id, name: "Alex" };
});

fetchUser(101);
fetchUser(101);
fetchUser(101);
```

All three calls can start separate API requests because the cache is populated only after `await fn(...args)` completes.

### **Correct implementation**

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = Promise.resolve().then(() => fn.apply(this, args));

    cache.set(key, promise);

    return promise;
  };
}
```

Now all three calls share the same Promise.

**Request deduplication**

Request 1: `fetchUser(101)`

Request 2: `fetchUser(101)`

Request 3: `fetchUser(101)`

**Same cached Promise**

**One API request**

All three callers receive the same result.

**Important:** A rejected Promise should usually be removed from the cache so that a later call can retry.

```javascript
function memoizeAsync(fn) {
  const cache = new Map();

  return function (...args) {
    const key = JSON.stringify(args);

    if (cache.has(key)) {
      return cache.get(key);
    }

    const promise = Promise.resolve()
      .then(() => fn.apply(this, args))
      .catch(error => {
        if (cache.get(key) === promise) {
          cache.delete(key);
        }

        throw error;
      });

    cache.set(key, promise);

    return promise;
  };
}
```

**Real-world example:** A dashboard has three components requesting the same user profile. Promise caching prevents three duplicate API calls.

## **2. What happens if two requests with different arguments produce the same&#x20;**`JSON.stringify()`**&#x20;key?**

**Interview answer:**

This creates a cache-key collision. The memoization function may return the result of one request for a different request, causing incorrect application data.

### **Example**

```javascript
const cache = new Map();

function getKey(args) {
  return JSON.stringify(args);
}

console.log(getKey([undefined])); // [null]
console.log(getKey([null]));      // [null]
```

The arguments are different:

- First call: `undefined`
- Second call: `null`

But their serialized keys are identical.

### **Another example**

```javascript
console.log(
  JSON.stringify([{ a: undefined }])
); // [{}]

console.log(
  JSON.stringify([{}])
); // [{}]
```

Other limitations include:

- Circular references cause an error.
- `BigInt` cannot be serialized by default.
- Functions and symbols are not represented reliably.
- Object identity and serialization semantics differ.
- Different `this` receivers may produce different results for identical arguments.

### **Better approach: Nested Map**

For many memoization use cases, nested Maps preserve argument identity and distinguish primitive values.

```javascript
function memoize(fn) {
  const root = new Map();
  const RESULT = Symbol("result");

  return function (...args) {
    let node = root;

    for (const arg of args) {
      if (!node.has(arg)) {
        node.set(arg, new Map());
      }

      node = node.get(arg);
    }

    if (node.has(RESULT)) {
      return node.get(RESULT);
    }

    const result = fn.apply(this, args);

    node.set(RESULT, result);

    return result;
  };
}
```

Example:

```javascript
const getValue = memoize(value => {
  console.log("Calculating...");
  return String(value);
});

getValue(undefined);
getValue(null);
getValue(undefined);
```

The first two calls are distinct; the third reuses the first result.

**Important:** Nested Maps use object identity for object arguments. They do not treat two separately created objects with identical properties as equivalent. The cache must also account for `this` if the wrapped function depends on its receiver.

**Senior interview takeaway:** A cache key must represent the actual inputs that determine the result. Serialization is not automatically a safe key strategy.

## **3. How would you prevent a stale API response from overwriting newer search results?**

**Interview answer:**

I would use `AbortController` to cancel the previous request and a request identifier to ensure that only the latest request can update the UI.

### **The problem**

Imagine a user types:

1. `R`
2. `Re`
3. `React`

The requests might finish in a different order:

| Request | Query | Completion |
| ------- | ----- | ---------- |
| 1       | R     | 3rd        |
| 2       | Re    | 2nd        |
| 3       | React | 1st        |

Without protection, the oldest response might overwrite the latest search results.

### **Solution 1: Request ID**

```javascript
let latestRequestId = 0;

async function searchUsers(query) {
  const requestId = ++latestRequestId;

  try {
    const response = await fetch(
      `/api/users?q=${encodeURIComponent(query)}`
    );

    if (!response.ok) {
      throw new Error("Search failed");
    }

    const data = await response.json();

    // Ignore stale responses
    if (requestId !== latestRequestId) {
      return;
    }

    renderUsers(data);
  } catch (error) {
    if (requestId === latestRequestId) {
      console.error(error);
    }
  }
}
```

Each request gets a unique identifier. Only the latest request is allowed to update the UI.

### **Solution 2: AbortController**

```javascript
let controller;

async function searchUsers(query) {
  // Cancel the previous request
  controller?.abort();

  controller = new AbortController();

  try {
    const response = await fetch(
      `/api/users?q=${encodeURIComponent(query)}`,
      { signal: controller.signal }
    );

    if (!response.ok) {
      throw new Error("Search failed");
    }

    const data = await response.json();

    renderUsers(data);
  } catch (error) {
    if (error.name === "AbortError") {
      return;
    }

    console.error(error);
  }
}
```

### **React example**

```javascript
import { useEffect, useState } from "react";

function SearchUsers({ query }) {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadUsers() {
      setLoading(true);
      setError(null);

      try {
        const response = await fetch(
          `/api/users?q=${encodeURIComponent(query)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error("Failed to fetch users");
        }

        const data = await response.json();
        setUsers(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadUsers();

    return () => {
      controller.abort();
    };
  }, [query]);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Why is cleanup important?**

When the query changes or the component unmounts, the previous effect's cleanup aborts its request.

`AbortController` is particularly useful with `fetch`. A request ID or equivalent latest-request guard is still useful when working with APIs that cannot be aborted, or asynchronous work that continues after the network response.

## **4. What is the difference between leading-edge and trailing-edge debounce?**

**Interview answer:**

Leading-edge debounce executes the callback immediately when a new burst of calls begins. Trailing-edge debounce executes the callback after calls stop for the specified delay.

### **A. Leading-edge debounce**

```javascript
function debounceLeading(fn, delay) {
  let timer;

  return function (...args) {
    const context = this;

    if (timer) {
      clearTimeout(timer);
      return;
    }

    fn.apply(context, args);

    timer = setTimeout(() => {
      timer = undefined;
    }, delay);
  };
}
```

Example:

```javascript
const handleClick = debounceLeading(() => {
  console.log("Executed");
}, 1000);

handleClick(); // Executes immediately
handleClick(); // Ignored
handleClick(); // Ignored
```

The first call executes immediately. Further calls during the delay are ignored.

### **B. Trailing-edge debounce**

```javascript
function debounceTrailing(fn, delay) {
  let timer;

  return function (...args) {
    const context = this;

    clearTimeout(timer);

    timer = setTimeout(() => {
      fn.apply(context, args);
    }, delay);
  };
}
```

Example:

```javascript
const search = debounceTrailing(value => {
  console.log("Searching:", value);
}, 500);

search("R");
search("Re");
search("React");
```

Only `"React"` executes, after 500 ms of inactivity.

### **C. Leading versus trailing comparison**

**Leading-edge**

Executes at the beginning

**Call 1**

Execute

**Call 2**

Ignore

**Call 3**

Ignore

**Trailing-edge**

Executes at the end

**Call 1**

Reset timer

**Call 2**

Reset timer

**Call 3**

Execute later

### **D. When should you use each?**

| Scenario                                                       | Recommended        |
| -------------------------------------------------------------- | ------------------ |
| Button should respond immediately, but prevent repeated clicks | Leading            |
| Search suggestions                                             | Trailing           |
| Autosave after typing stops                                    | Trailing           |
| Immediate action on first interaction                          | Leading            |
| Immediate first response and final update                      | Leading + trailing |

**Important edge case:** If both leading and trailing are enabled, a single call should generally execute only once. A burst with additional calls can execute once at the beginning and once at the end.

**Senior interview point:** Debounce is about grouping calls into bursts. Leading and trailing determine where execution occurs within each burst.

## **5. Why should&#x20;**`once()`**&#x20;set its flag only after successful execution?**

**Interview answer:**

Because if the wrapped function throws an error, the operation has not successfully completed. Keeping the flag `false` allows the caller to retry.

### **Incorrect implementation**

```javascript
function once(fn) {
  let called = false;

  return function (...args) {
    if (called) return;

    called = true;

    return fn.apply(this, args);
  };
}
```

Problem: `called` becomes `true` before the function executes. Even if the function throws, future calls are blocked.

### **Correct implementation**

```javascript
function once(fn) {
  let called = false;
  let result;

  return function (...args) {
    if (called) {
      return result;
    }

    const value = fn.apply(this, args);

    called = true;
    result = value;

    return result;
  };
}
```

### **Execution example**

```javascript
let attempts = 0;

const initialize = once(() => {
  attempts++;

  if (attempts === 1) {
    throw new Error("Initialization failed");
  }

  return "Initialized";
});

try {
  initialize();
} catch (error) {
  console.log(error.message);
}

console.log(initialize()); // Initialized
console.log(initialize()); // Initialized

console.log(attempts); // 2
```

Execution:

| Call   | Result                  | `called` |
| ------ | ----------------------- | -------- |
| First  | Throws error            | `false`  |
| Second | Returns `"Initialized"` | `true`   |
| Third  | Returns cached result   | `true`   |

### **Important: Synchronous versus asynchronous&#x20;**`once()`

The previous implementation handles synchronous functions.

For asynchronous functions, cache the Promise immediately so concurrent calls do not start duplicate operations.

```javascript
function onceAsync(fn) {
  let promise;

  return function (...args) {
    if (!promise) {
      promise = Promise.resolve()
        .then(() => fn.apply(this, args))
        .catch(error => {
          promise = undefined;
          throw error;
        });
    }

    return promise;
  };
}
```

Example:

```javascript
const initializeApp = onceAsync(async () => {
  console.log("Initializing application");

  return "Ready";
});

const first = initializeApp();
const second = initializeApp();

console.log(first === second); // true

Promise.all([first, second]).then(console.log);
```

Both callers share the same Promise. If it rejects, the cached Promise is cleared and a later call can retry.

**Real-world applications:**

- Application initialization.
- Loading configuration.
- Establishing a connection.
- One-time setup operations.

**Senior interview point:** Decide whether `once()` means *attempt once* or *succeed once*. These are different requirements. The implementation above means succeed once.

## **6. How would you implement a bounded async cache with both TTL and LRU eviction?**

**Interview answer:**

I would use a `Map` to store Promises and their expiration timestamps.

I would combine two strategies:

- **TTL (Time To Live):** Remove entries after a specified duration.
- **LRU (Least Recently Used):** When the cache reaches its maximum size, remove the least recently accessed entry.

### **Step 1: Understand the requirements**

Suppose the cache has:

- Maximum size: 100 entries.
- TTL: 5 seconds.
- Async function: API request.
- Concurrent requests: Should share the same Promise.
- Failed requests: Should be removed from the cache.
- Cache hits: Should update LRU order.

### **Step 2: Implementation**

```javascript
function memoizeAsyncLRU(
  fn,
  {
    maxSize = 100,
    ttl = 5000,
    keyFn = (...args) => JSON.stringify(args)
  } = {}
) {
  if (typeof fn !== "function") {
    throw new TypeError("Expected a function");
  }

  if (!Number.isInteger(maxSize) || maxSize < 0) {
    throw new RangeError("maxSize must be a non-negative integer");
  }

  if (!Number.isFinite(ttl) || ttl < 0) {
    throw new RangeError("ttl must be a non-negative number");
  }

  if (typeof keyFn !== "function") {
    throw new TypeError("keyFn must be a function");
  }

  const cache = new Map();

  function touch(key, entry) {
    cache.delete(key);
    cache.set(key, entry);
  }

  function evictOldest() {
    const oldestKey = cache.keys().next().value;

    if (oldestKey !== undefined) {
      cache.delete(oldestKey);
    }
  }

  return function (...args) {
    const context = this;
    const key = keyFn.apply(context, args);
    const now = Date.now();

    const cached = cache.get(key);

    if (cached) {
      // Pending requests do not expire until they settle.
      if (!cached.pending && cached.expiresAt <= now) {
        cache.delete(key);
      } else {
        // Mark this entry as recently used.
        touch(key, cached);
        return cached.promise;
      }
    }

    // No cache storage when maxSize is zero.
    if (maxSize === 0) {
      return Promise.resolve().then(() => fn.apply(context, args));
    }

    const entry = {
      promise: null,
      pending: true,
      expiresAt: Infinity
    };

    const promise = Promise.resolve()
      .then(() => fn.apply(context, args))
      .then(result => {
        if (cache.get(key) === entry) {
          entry.pending = false;
          entry.expiresAt = Date.now() + ttl;

          // Refresh LRU position after successful completion.
          touch(key, entry);
        }

        return result;
      })
      .catch(error => {
        // Do not delete a newer entry with the same key.
        if (cache.get(key) === entry) {
          cache.delete(key);
        }

        throw error;
      });

    entry.promise = promise;

    // Evict oldest entries until there is room.
    while (cache.size >= maxSize) {
      evictOldest();
    }

    cache.set(key, entry);

    return promise;
  };
}
```

### **Step 3: Usage**

```javascript
const fetchUser = memoizeAsyncLRU(
  async userId => {
    console.log("API called:", userId);

    const response = await fetch(`/api/users/${userId}`);

    if (!response.ok) {
      throw new Error("Failed to fetch user");
    }

    return response.json();
  },
  {
    maxSize: 100,
    ttl: 5000
  }
);

fetchUser(101);
fetchUser(101); // Reuses the same Promise

fetchUser(102); // Different cache entry
```

### **Step 4: Understand LRU eviction**

Suppose the maximum cache size is 3.

**Initial cache**

**A**

Oldest

**B**

**C**

Newest

Now access A. Its position changes.

**B**

Oldest

**C**

**A**

Recently used

Now insert D. The oldest entry B is evicted.

**C**

**A**

**D**

Newest

### **Step 5: Understand TTL expiration**

Assume TTL is 5 seconds.

| Time   | Operation | Result                            |
| ------ | --------- | --------------------------------- |
| 0 sec  | Request A | API executes                      |
| 1 sec  | Request A | Cached Promise                    |
| 3 sec  | Request A | Cached Promise                    |
| 5+ sec | Request A | Cache expired; API executes again |

In this implementation, TTL starts when the Promise successfully resolves, not when the request starts.

### **Step 6: Complexity analysis**

| Operation       | Average complexity |
| --------------- | ------------------ |
| Cache lookup    | O(1)               |
| Cache insertion | O(1)               |
| LRU update      | O(1)               |
| LRU eviction    | O(1)               |
| TTL check       | O(1)               |
| Cache storage   | O(maxSize)         |

### **Step 7: Important production considerations**

The implementation above is a useful interview solution, but a production cache needs additional decisions:

1. **Cache key correctness:** `JSON.stringify()` can collide. Supply a suitable `keyFn` for your application's data.
2. **Receiver context:** If results depend on `this`, include the relevant receiver identity in your cache key or bind the function.
3. **Pending request eviction:** A pending Promise can be evicted to maintain the strict size limit. Its original callers still receive its result, but a later caller can start a duplicate request.
4. **TTL cleanup:** Expired entries are removed lazily when accessed. A periodic cleanup or expiry queue may be needed if unused expired entries must be removed promptly.
5. **Authentication:** Include the user or tenant identity in the key when results differ between users.
6. **Invalidation:** Provide a way to clear entries when underlying data changes.
7. **Cancellation:** Define whether cancelling one caller should cancel the shared request. Usually it should not automatically cancel a request needed by other callers.

## **Final interview revision**

| Concept            | What the interviewer expects                           |
| ------------------ | ------------------------------------------------------ |
| Async memoization  | Cache Promise immediately to deduplicate requests      |
| Cache key          | Prevent collisions and account for all relevant inputs |
| Stale API response | Abort previous requests or use request identifiers     |
| Leading debounce   | Execute at the beginning of a burst                    |
| Trailing debounce  | Execute after inactivity                               |
| Once               | Mark successful only after execution succeeds          |
| TTL                | Expire cache entries after a duration                  |
| LRU                | Evict least recently used entry                        |
| Memory management  | Bound cache size and release references                |
| Error handling     | Remove failed Promise entries and support retries      |

**One important senior-level distinction:** TTL and LRU solve different problems. TTL controls *how long an entry remains valid*, whereas LRU controls *which entry is removed when storage is full*. A robust cache often needs both.
