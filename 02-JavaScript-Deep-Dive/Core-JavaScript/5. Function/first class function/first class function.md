***first class function.md***

// In Javascript, functions are first class objects.
// First-class functions means when functions in that language are treated
// like any other variable.

Yes, in JavaScript, functions are first-class objects, meaning they can be treated like any other variable. Here's a detailed breakdown of what this entails:

### 1. **Assigning Functions to Variables**

   You can assign a function to a variable, just like you assign a value to a variable.

   ```javascript
   const greet = function() {
       console.log("Hello!");
   };
   greet(); // Output: Hello!
   ```

### 2. **Passing Functions as Arguments**

   Functions can be passed as arguments to other functions. This is a common pattern, especially in callback-based programming.

   ```javascript
   const sayHello = () => console.log("Hello");
   const executeCallback = (callback) => callback();
   executeCallback(sayHello); // Output: Hello
   ```

### 3. **Returning Functions from Functions**

   Functions can also return other functions. This is the basis of closures.

   ```javascript
   const createMultiplier = (factor) => {
       return (number) => number * factor;
   };

   const double = createMultiplier(2);
   console.log(double(5)); // Output: 10
   ```

### 4. **Storing Functions in Data Structures**

   Since functions are treated as objects, they can be stored in arrays or objects.

   ```javascript
   const functionsArray = [
       () => console.log("Function 1"),
       () => console.log("Function 2"),
   ];

   functionsArray[0](); // Output: Function 1
   functionsArray[1](); // Output: Function 2
   ```

   ```javascript
   const functionsObject = {
       greet: () => console.log("Hello!"),
       farewell: () => console.log("Goodbye!"),
   };

   functionsObject.greet(); // Output: Hello!
   functionsObject.farewell(); // Output: Goodbye!
   ```

### 5. **Attaching Functions to Event Listeners**

   The example you provided demonstrates attaching a function to an event listener. This is a cornerstone of event-driven programming in JavaScript.

   ```javascript
   const handler = () => console.log("This is a click handler function");
   document.addEventListener("click", handler);
   ```

   Here, `handler` is passed as an argument to `addEventListener`. When the click event occurs, the browser executes the `handler` function.

### 6. **Functions Have Properties and Methods**

   Since functions are objects, they have properties and methods. For example, you can add properties to functions or use their built-in methods like `bind`.

   ```javascript
   const greet = function(name) {
       return `Hello, ${name}!`;
   };

   greet.description = "A function to greet someone";
   console.log(greet.description); // Output: A function to greet someone
   ```

### Summary

Treating functions as first-class objects is a powerful feature of JavaScript. It enables functional programming patterns, event-driven architecture, and greater flexibility in writing code.

# First-Class Functions in JavaScript

A language is said to support **First-Class Functions** if functions can be:

```text
✅ Assigned to variables
✅ Passed as arguments
✅ Returned from functions
✅ Stored in objects/arrays
✅ Created at runtime
```

JavaScript treats functions like any other variable.

***

# 1. Assign Function to a Variable

```javascript
const greet = function () {
  return "Hello";
};

console.log(greet());
```

Output:

```text
Hello
```

Here the function is assigned to a variable.

***

# 2. Pass Function as Argument (Callback)

```javascript
function execute(fn) {
  fn();
}

function sayHello() {
  console.log("Hello");
}

execute(sayHello);
```

Output:

```text
Hello
```

This is the foundation of:

```text
Callbacks
Event Handlers
Array Methods
```

***

# 3. Return Function from Another Function

```javascript
function multiply(x) {

  return function(y) {

    return x * y;

  };

}

const double = multiply(2);

console.log(double(5));
```

Output:

```text
10
```

This is possible because functions are first-class citizens.

***

# 4. Store Functions in Objects

```javascript
const calculator = {

  add(a, b) {
    return a + b;
  },

  subtract(a, b) {
    return a - b;
  }

};

console.log(
  calculator.add(5, 3)
);
```

Output:

```text
8
```

***

# 5. Store Functions in Arrays

```javascript
const operations = [

  x => x + 1,

  x => x * 2,

  x => x * x

];

console.log(
  operations
);
```

Output:

```text
10
```

***

# Real React Examples

## Event Handler

```jsx
function App() {

  const handleClick =
    () => {
      console.log(
        "Clicked"
      );
    };

  return (
    <button
      onClick={handleClick}
    >
      Click
    </button>
  );
}
```

Here:

```javascript
handleClick
```

is passed as a value.

***

## Props as Functions

### Parent

```jsx
function Parent() {

  const handleSave =
    data => {

      console.log(data);

    };

  return (
    <Child
      onSave={handleSave}
    />
  );
}
```

***

### Child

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

This works because functions are first-class citizens.

***

# Array Methods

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

const evens =
  nums.filter(
    num => num % 2 === 0
  );

console.log(evens);
```

Output:

```javascript
[2, 4]
```

***

## reduce()

```javascript
const nums =
  [1, 2, 3];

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
6
```

***

# First-Class Functions vs Higher-Order Functions

### First-Class Function

Functions can be treated like values.

```javascript
const fn = () => {};
```

***

### Higher-Order Function

A function that:

```text
Receives function OR
Returns function
```

Example:

```javascript
function execute(fn) {
  fn();
}
```

Here:

```javascript
execute
```

is a higher-order function.

***

# Common Interview Questions

### Is JavaScript a First-Class Function Language?

✅ Yes

Because functions can:

```text
Assign
Pass
Return
Store
```

***

### Why are First-Class Functions Important?

They enable:

```text
✅ Callbacks
✅ Closures
✅ Currying
✅ Higher-Order Functions
✅ Functional Programming
✅ React Event Handling
```

***

# Interview Definition

> First-class functions mean that functions are treated like any other value in JavaScript. They can be assigned to variables, passed as arguments, returned from other functions, and stored inside objects or arrays. This capability enables powerful patterns such as callbacks, closures, higher-order functions, currying, promises, and React event handling.

A programming language has **first-class functions** when functions are treated like any other variable (such as numbers, strings, or objects). In JavaScript and TypeScript, functions are first-class citizens—technically callable `Object` instances—meaning they can be stored, passed, returned, and attached with properties.

---

### The 4 Core Capabilities of First-Class Functions

#### 1. Assigned to Variables and Stored in Data Structures

You can bind a function to a constant, place it inside an array, or use it as a value in a `Map` or plain object (the basis of the **Strategy / Command Pattern**).

```typescript
type MathOp = (a: number, b: number) => number;

const add: MathOp = (a, b) => a + b;
const multiply: MathOp = (a, b) => a * b;

// Stored in a lookup map instead of a switch statement
const operations: Record<string, MathOp> = {
  add,
  multiply,
  subtract: (a, b) => a - b,
};

console.log(operations.multiply(4, 5)); // 20

```

#### 2. Passed as Arguments to Other Functions (Callbacks)

Functions that accept other functions as arguments are called **Higher-Order Functions (HOFs)**. This enables inversion of control across array methods, event listeners, and middleware pipelines.

```typescript
function retry<T>(task: () => Promise<T>, attempts = 3): Promise<T> {
  return task().catch((err) => {
    if (attempts <= 1) throw err;
    return retry(task, attempts - 1);
  });
}

// Passing an anonymous function as a callback
const data = await retry(() => fetch('/api/health').then((r) => r.json()));

```

#### 3. Returned as Values from Other Functions (Factories & Closures)

A function can construct and return a new function, capturing variables from its outer lexical scope (which is what makes **closures** and **currying** possible).

```typescript
function createRateGuard(limitMs: number) {
  let lastRun = 0;

  return function <T extends (...args: unknown[]) => void>(fn: T) {
    return (...args: Parameters<T>) => {
      const now = Date.now();
      if (now - lastRun >= limitMs) {
        lastRun = now;
        fn(...args);
      }
    };
  };
}

const limitToOncePerSec = createRateGuard(1000);
const safeClick = limitToOncePerSec(() => console.log('Submitted'));

```

#### 4. Given Properties and Methods Like Objects

Because functions in JavaScript inherit from `Function.prototype` (which inherits from `Object.prototype`), you can attach metadata directly to a function reference.

```typescript
function trackApiCall(endpoint: string) {
  trackApiCall.callCount++;
  console.log(`Calling ${endpoint} (#${trackApiCall.callCount})`);
}

trackApiCall.callCount = 0;

trackApiCall('/users'); // Calling /users (#1)
trackApiCall('/posts'); // Calling /posts (#2)

```

---

### First-Class Functions vs. Higher-Order Functions

These two terms are closely linked, though they describe different sides of the same concept:

| Concept                         | Definition                                                                                                                                                           | Focus                                          |
| ------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---------------------------------------------- |
| **First-Class Function**        | A **language capability**: functions are values that can be assigned, passed, and returned like any other data type.                                                 | What *can be done* with a function value.      |
| **Higher-Order Function (HOF)** | A **specific function** that takes one or more functions as arguments and/or returns a function as its result (e.g., `Array.prototype.map`, `debounce`, React HOCs). | A function *that operates on* other functions. |

*(First-class functions are the prerequisite that makes higher-order functions, closures, functional composition, and React's component-as-a-function model possible.)*

*****************

# **First-Class Functions in JavaScript — Senior Interview Notes**

Your notes are correct in principle. The most important concept to understand is that **a function in JavaScript is a value that can be stored, passed around, returned, and used wherever other values are accepted.**

One technical correction: functions are **objects with callable behavior**, but they are not ordinary objects in every respect. For example, they can be invoked using `()`, have an internal `[[Call]]` operation, and inherit from `Function.prototype`.

Let's build this concept from fundamentals to senior-level interview scenarios.

## **1. What are first-class functions?**

A programming language supports first-class functions when functions can be treated as values.

JavaScript supports these four essential capabilities:

| Capability | Meaning                                        |
| ---------- | ---------------------------------------------- |
| Assign     | Store a function in a variable                 |
| Pass       | Pass a function as an argument                 |
| Return     | Return a function from another function        |
| Store      | Store functions in arrays, objects, Maps, etc. |

### **Example 1: Assign a function to a variable**

```javascript
const greet = function () {
  return "Hello";
};

console.log(greet()); // Hello
```

Here, `greet` holds a reference to a function.

Important distinction:

```javascript
const greet = function () {
  return "Hello";
};

const anotherGreet = greet;

console.log(anotherGreet()); // Hello
```

Both variables reference the same function. The function is not copied.

### **Example 2: Pass a function as an argument**

```javascript
function execute(callback) {
  callback();
}

function greet() {
  console.log("Hello");
}

execute(greet);
```

Output:

```plaintext
Hello
```

Notice the difference:

```javascript
execute(greet);   // Pass function reference
execute(greet()); // Execute function immediately and pass its result
```

This distinction is especially important in React event handlers.

### **Example 3: Return a function**

```javascript
function multiply(factor) {
  return function (number) {
    return factor * number;
  };
}

const double = multiply(2);

console.log(double(5)); // 10
```

The returned function remembers the `factor` variable from its outer scope.

This is an example of a **closure**.

### **Example 4: Store functions in objects and arrays**

```javascript
const operations = {
  add: (a, b) => a + b,
  subtract: (a, b) => a - b,
  multiply: (a, b) => a * b
};

console.log(operations.add(10, 5)); // 15
```

```javascript
const operationsArray = [
  number => number + 1,
  number => number * 2,
  number => number * number
];

console.log(operationsArray[0](5)); // 6
console.log(operationsArray[1](5)); // 10
console.log(operationsArray[2](5)); // 25
```

## **2. First-class functions vs higher-order functions**

This is one of the most common interview questions.

| First-class function                 | Higher-order function                               |
| ------------------------------------ | --------------------------------------------------- |
| A language capability                | A function that uses other functions                |
| Functions are treated as values      | Accepts functions as arguments or returns functions |
| Describes what the language supports | Describes a particular function's behavior          |
| JavaScript supports it               | `map`, `filter`, `reduce`, `debounce` are examples  |

Example:

```javascript
const greet = () => {
  console.log("Hello");
};

function execute(callback) {
  callback();
}

execute(greet);
```

- `greet` is a function value.
- `execute` is a higher-order function because it accepts another function.
- JavaScript's first-class function capability makes this possible.

A function can also be higher-order by returning another function:

```javascript
function createMultiplier(factor) {
  return function (number) {
    return number * factor;
  };
}
```

## **3. First-class functions vs callbacks vs closures**

These concepts are related, but they are not interchangeable.

| Concept               | Explanation                                                           | Example                            |
| --------------------- | --------------------------------------------------------------------- | ---------------------------------- |
| First-class function  | Function can be used as a value                                       | `const fn = () => {}`              |
| Callback              | Function passed to another function for later or controlled execution | `setTimeout(fn, 1000)`             |
| Higher-order function | Function accepts or returns another function                          | `map()`, `filter()`                |
| Closure               | Function retains access to its lexical scope                          | `multiply(2)` returning a function |

Example combining all four:

```javascript
function createMultiplier(factor) {
  // Higher-order function: returns another function

  return function (number) {
    // Closure: remembers factor
    return factor * number;
  };
}

const double = createMultiplier(2);

const numbers = [1, 2, 3];

const result = numbers.map(double);

console.log(result); // [2, 4, 6]
```

Here:

- `createMultiplier` is a higher-order function.
- `double` is a function value.
- `double` closes over `factor`.
- `double` is passed as a callback to `map()`.

## **4. Real-world JavaScript applications**

### **A. Array methods**

```javascript
const employees = [
  { name: "John", salary: 50000 },
  { name: "David", salary: 70000 },
  { name: "Sarah", salary: 60000 }
];

const highSalaryEmployees = employees.filter(employee => {
  return employee.salary > 55000;
});

console.log(highSalaryEmployees);
```

The callback determines the filtering logic.

### **B. Strategy pattern**

Instead of writing multiple `if-else` statements, you can store different behaviors in an object.

```javascript
const paymentMethods = {
  card: amount => `Card payment: ${amount}`,
  upi: amount => `UPI payment: ${amount}`,
  wallet: amount => `Wallet payment: ${amount}`
};

function processPayment(method, amount) {
  const payment = paymentMethods[method];

  if (!payment) {
    throw new Error("Unsupported payment method");
  }

  return payment(amount);
}

console.log(processPayment("upi", 1000));
```

This is useful when implementing different payment methods, pricing strategies, or validation rules.

### **C. Middleware pattern**

```javascript
function logger(next) {
  return function (request) {
    console.log("Request:", request);

    return next(request);
  };
}

function authenticate(next) {
  return function (request) {
    if (!request.user) {
      throw new Error("Unauthorized");
    }

    return next(request);
  };
}

function handler(request) {
  return "Request processed";
}

const app = logger(authenticate(handler));

console.log(app({ user: "John" }));
```

Middleware functions wrap other functions to add behavior.

## **5. First-class functions in React**

React makes extensive use of first-class functions.

### **A. Event handlers**

```javascript
function App() {
  const handleClick = () => {
    console.log("Button clicked");
  };

  return (
    <button onClick={handleClick}>
      Click Me
    </button>
  );
}
```

`handleClick` is passed as a function value to the `onClick` prop.

Incorrect:

```javascript
<button onClick={handleClick()}>
  Click Me
</button>
```

This calls the function during rendering instead of passing its reference.

### **B. Passing functions through props**

```javascript
function Parent() {
  const handleSave = (data) => {
    console.log("Saved:", data);
  };

  return <Child onSave={handleSave} />;
}

function Child({ onSave }) {
  return (
    <button onClick={() => onSave("React")}>
      Save
    </button>
  );
}
```

The child receives a function and invokes it when needed.

This is the foundation of child-to-parent communication in React.

### **C. Higher-order components**

```javascript
function withLogger(WrappedComponent) {
  return function EnhancedComponent(props) {
    console.log("Component rendered");

    return <WrappedComponent {...props} />;
  };
}
```

A Higher-Order Component accepts a component and returns an enhanced component.

This is another application of first-class functions.

## **6. Important technical corrections to your notes**

**1. Functions are not primitive values.**

JavaScript functions are objects with callable behavior.

```javascript
function greet() {}

console.log(typeof greet); // "function"
console.log(greet instanceof Function); // true
```

**2. Not every function has the same properties.**

For example, arrow functions do not have their own `prototype` property and cannot be used as constructors.

```javascript
const arrow = () => {};

function normal() {}

console.log(arrow.prototype); // undefined
console.log(normal.prototype); // object
```

**3. Storing functions does not automatically execute them.**

```javascript
const tasks = [
  () => console.log("Task 1"),
  () => console.log("Task 2")
];

tasks[0](); // Executes Task 1
```

**4. First-class functions do not mean higher-order functions.**

First-class functions are a language feature. Higher-order functions are functions that accept or return other functions.

**5. One correction in your original array example:**

```javascript
const operations = [
  x => x + 1,
  x => x * 2,
  x => x * x
];

console.log(operations); // Prints an array of functions
console.log(operations[1](5)); // 10
```

Simply logging `operations` does not produce `10`.

## **7. Senior JavaScript interview questions**

### **Q1. Is JavaScript a first-class function language?**

Yes. Functions can be assigned to variables, passed as arguments, returned from functions, and stored in data structures.

### **Q2. Are first-class functions and higher-order functions the same?**

No. First-class functions describe a language capability. Higher-order functions are functions that accept or return other functions.

### **Q3. Is&#x20;**`map()`**&#x20;a higher-order function?**

Yes. It accepts a callback function and applies it to array elements.

### **Q4. Is a callback always asynchronous?**

No. A callback can be synchronous or asynchronous.

```javascript
[1, 2, 3].map(number => number * 2);
```

This callback executes synchronously.

```javascript
setTimeout(() => {
  console.log("Executed later");
}, 1000);
```

This callback executes asynchronously.

### **Q5. Can a function return another function?**

Yes. This enables closures, currying, function factories, and decorators.

### **Q6. Can functions have properties?**

Yes. Functions are objects and can have custom properties.

```javascript
function track() {}

track.count = 10;

console.log(track.count); // 10
```

### **Q7. Why are first-class functions important in React?**

They enable event handlers, callback props, custom hooks, higher-order components, and reusable behavior.

### **Q8. What is the difference between passing a function and invoking a function?**

```javascript
button.addEventListener("click", handleClick);
```

Passes the function reference.

```javascript
button.addEventListener("click", handleClick());
```

Executes the function immediately and passes its return value.

## **8. Practice questions**

Try answering these without running the code first.

**JavaScript knowledge check**

4/4 answered

**1. What is the output?**

function greet() { return 'Hello'; }\
const fn = greet;\
console.log(fn());

Helloundefinedfunction greet()Error

Correct — fn references the same function as greet, so invoking fn returns Hello.

**2. Which one is a higher-order function?**

const add = (a, b) => a + b;\
function execute(fn) { return fn(); }

addexecuteBothNeither

Correct — execute accepts another function as an argument.

**3. Is this callback asynchronous?**

[1, 2, 3].map(n => n \* 2);

YesNoOnly in ReactDepends on the browser

Correct — Array map executes its callback synchronously.

**4. What does this return?**

function outer() {\
&#x20; return () => 42;\
}\
console.log(outer()());

outerundefined42Error

Correct — outer returns a function, and the second pair of parentheses invokes that returned function.

Check answersReset

## **Score: 4/4**

## **Final interview answer**

> JavaScript supports first-class functions, which means functions are treated as values. We can assign them to variables, pass them as arguments, return them from other functions, and store them in arrays or objects. This capability enables higher-order functions, callbacks, closures, currying, middleware, and functional programming. In React, we use this extensively for event handlers, callback props, custom hooks, and higher-order components.

**Senior-level takeaway:** First-class functions are the foundation; callbacks, closures, higher-order functions, and function composition are patterns built on that foundation.
