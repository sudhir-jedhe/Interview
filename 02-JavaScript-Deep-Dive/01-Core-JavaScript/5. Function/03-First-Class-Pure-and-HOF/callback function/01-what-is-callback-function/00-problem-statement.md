### Callback Functions in JavaScript

A **callback function** is a function passed as an argument to another function, and it is typically invoked within the outer function to complete an action. Callbacks are fundamental in JavaScript, particularly when working with asynchronous operations like I/O tasks, API calls, and timers.

---

### Simple Example of Callback Function

```javascript
function callbackFunction(name) {
  console.log("Hello " + name);
}

function outerFunction(callback) {
  let name = prompt("Please enter your name.");
  callback(name);
}

outerFunction(callbackFunction);
```

- **Explanation**:  
  - `callbackFunction(name)` is passed as an argument to `outerFunction`.
  - Inside `outerFunction`, the callback is invoked with the `name` entered by the user.

---

### Why Do We Need Callbacks?

In JavaScript, **callbacks** are used to manage asynchronous behavior. JavaScript is event-driven and non-blocking, which means it can continue executing while waiting for other tasks (like API responses, timers, or user inputs) to complete.

**Example**: Simulating an API call with `setTimeout`.

```javascript
function firstFunction() {
  setTimeout(function () {
    console.log("First function called");
  }, 1000);
}

function secondFunction() {
  console.log("Second function called");
}

firstFunction(); // Call first function
secondFunction(); // Call second function
```

**Output**:

```js
Second function called
First function called
```

- **Explanation**:  
  - The `firstFunction` does not block the execution of the second function because it is asynchronous (handled by `setTimeout`).
  - JavaScript continues executing `secondFunction` immediately after calling `firstFunction` without waiting for the `setTimeout` to finish.

---

### Callback Hell (Pyramid of Doom)

When you have multiple callbacks nested within each other, the code becomes difficult to read, maintain, and debug. This is known as **Callback Hell**.

**Example** of Callback Hell:

```javascript
async1(function () {
  async2(function () {
    async3(function () {
      async4(function () {
        console.log("Task completed");
      });
    });
  });
});
```

- **Explanation**:  
  - This kind of nested structure quickly becomes hard to maintain, especially when you have many asynchronous operations.
  - In this case, each asynchronous function calls another function, leading to a pyramid-like structure, which makes the code difficult to follow.

---

### Callback in Callback

Sometimes, you might need to execute actions in sequence, which means calling one callback inside another. This is common when dealing with multiple asynchronous tasks that depend on each other.

**Example**: Loading scripts sequentially with nested callbacks.

```javascript
loadScript("/script1.js", function (script) {
  console.log("First script is loaded");

  loadScript("/script2.js", function (script) {
    console.log("Second script is loaded");

    loadScript("/script3.js", function (script) {
      console.log("Third script is loaded");
      // After all scripts are loaded
    });
  });
});
```

- **Explanation**:  
  - Here, each script is loaded sequentially, one after the other.
  - The next script is loaded only after the previous one has finished, making sure each script executes in order.

---

### Solutions to Callback Hell

- **Promises**: Promises provide a cleaner, more readable way to handle asynchronous tasks.
- **Async/Await**: The `async`/`await` syntax makes asynchronous code look synchronous, which improves readability and reduces nested callbacks.

By understanding and using callbacks effectively, you can handle asynchronous operations in JavaScript. However, for more complex asynchronous workflows, consider using **Promises** or **Async/Await** to avoid callback hell.

A **callback function** is a function that is passed as an argument to another function and is executed later when a specific task is completed.

This is one of the most common JavaScript interview topics and appears in the interview preparation material found in your environment alongside promises, async/await, callback hell, and higher-order functions.

# Basic Example

```javascript
function greet(name) {
  console.log(`Hello ${name}`);
}

function processUser(callback) {
  const name = "Sudhir";

  callback(name);
}

processUser(greet);
```

Output:

```text
Hello Sudhir
```

Here:

```javascript
greet
```

is the callback function.

***

# Anonymous Callback

```javascript
function processUser(callback) {
  callback("Sudhir");
}

processUser(function(name) {
  console.log(name);
});
```

Output:

```text
Sudhir
```

***

# Arrow Function Callback

```javascript
function processUser(callback) {
  callback("Sudhir");
}

processUser(
  name => console.log(name)
);
```

Output:

```text
Sudhir
```

***

# Callback with Array Methods

## `forEach()`

```javascript
const nums = [1, 2, 3];

nums.forEach(num => {
  console.log(num);
});
```

Output:

```text
1
2
3
```

The function passed to `forEach()` is a callback.

***

## `map()`

```javascript
const nums = [1, 2, 3];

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

# Asynchronous Callback

Callbacks are commonly used when a task finishes later.

```javascript
console.log("Start");

setTimeout(() => {
  console.log("API Response");
}, 2000);

console.log("End");
```

Output:

```text
Start
End
API Response
```

The function passed to:

```javascript
setTimeout()
```

is a callback.

***

# Real API Style Example

```javascript
function fetchData(callback) {

  setTimeout(() => {

    const data = {
      id: 1,
      name: "Sudhir"
    };

    callback(data);

  }, 1000);
}

fetchData(user => {
  console.log(user);
});
```

Output:

```javascript
{
  id: 1,
  name: "Sudhir"
}
```

***

# Callback Hell

When callbacks become deeply nested.

```javascript
getUser(user => {

  getOrders(user.id, orders => {

    getPayment(
      orders[0].id,
      payment => {

        console.log(payment);

      }
    );

  });

});
```

Problem:

```text
❌ Difficult to read
❌ Difficult to maintain
❌ Error handling becomes complex
```

This is known as:

```text
Callback Hell
Pyramid of Doom
```

and is one reason Promises and async/await became popular.

***

# Modern Alternative: Promise

### Callback

```javascript
fetchUser(callback);
```

### Promise

```javascript
fetchUser()
  .then(user => {
    console.log(user);
  });
```

***

# Modern Alternative: Async/Await

```javascript
async function loadUser() {

  const user =
    await fetchUser();

  console.log(user);
}
```

***

# Callback vs Higher-Order Function

```javascript
function calculate(
  a,
  b,
  operation
) {

  return operation(a, b);
}
```

Callback:

```javascript
const add =
  (a, b) => a + b;

calculate(10, 20, add);
```

Output:

```text
30
```

***

# React Example

```jsx
function Child({
  onClick
}) {

  return (
    <button
      onClick={onClick}
    >
      Click
    </button>
  );
}

function Parent() {

  const handleClick =
    () => {
      console.log(
        "Clicked"
      );
    };

  return (
    <Child
      onClick={
        handleClick
      }
    />
  );
}
```

`handleClick` is passed as a callback prop.

***

# Interview Answer

```text
A callback function is a function passed as an argument to another function and executed later. Callbacks are commonly used for event handling, asynchronous programming, array methods (map, filter, forEach), and React event handlers. Excessive nested callbacks can lead to callback hell, which is typically solved using Promises and async/await.
```

### One-Line Definition

```javascript
function execute(callback) {
  callback();
}
```

Here, `callback` is simply a function that another function executes later.

***************************

# **What Is a Callback Function in JavaScript?**

A **callback function** is a function passed as an argument to another function so that the receiving function can invoke it when needed.

Callbacks are widely used in JavaScript for:

- Event handling
- Asynchronous operations
- API responses
- Timers
- Array methods such as `map()`, `filter()`, and `forEach()`
- React parent-to-child communication

**Important interview concept:** A callback is not necessarily asynchronous. A callback can execute synchronously or asynchronously depending on when the receiving function invokes it.

## **1. Basic callback function**

```javascript
function greet(name) {
  console.log(`Hello ${name}`);
}

function processUser(callback) {
  const name = "Sudhir";

  callback(name);
}

processUser(greet);
```

Output:

```plaintext
Hello Sudhir
```

Explanation:

1. `greet` is passed as an argument to `processUser`.
2. `processUser` receives it through the `callback` parameter.
3. `callback(name)` invokes the function.
4. `greet` receives `"Sudhir"` and prints the message.

Notice the difference:

```javascript
processUser(greet);   // Pass function reference
processUser(greet()); // Execute immediately and pass return value
```

The second statement does not pass the function itself.

## **2. Types of callback functions**

### **A. Named callback**

```javascript
function display(name) {
  console.log(`Welcome ${name}`);
}

function execute(callback) {
  callback("Sudhir");
}

execute(display);
```

### **B. Anonymous callback**

```javascript
function execute(callback) {
  callback("Sudhir");
}

execute(function (name) {
  console.log(`Welcome ${name}`);
});
```

### **C. Arrow function callback**

```javascript
function execute(callback) {
  callback("Sudhir");
}

execute((name) => {
  console.log(`Welcome ${name}`);
});
```

All three examples produce the same output:

```plaintext
Welcome Sudhir
```

## **3. Synchronous callback function**

A synchronous callback executes immediately during the execution of the receiving function.

```javascript
console.log("Start");

function calculate(callback) {
  console.log("Calculating");

  callback();
}

calculate(() => {
  console.log("Callback executed");
});

console.log("End");
```

Output:

```plaintext
Start
Calculating
Callback executed
End
```

The callback executes before `calculate()` returns.

## **4. Asynchronous callback function**

An asynchronous callback executes later, after an asynchronous operation reaches its completion point.

```javascript
console.log("Start");

setTimeout(() => {
  console.log("Callback executed");
}, 1000);

console.log("End");
```

Output:

```plaintext
Start
End
Callback executed
```

Explanation:

1. JavaScript executes the synchronous statements.
2. `setTimeout()` registers the timer with the runtime.
3. JavaScript continues executing without waiting for the timer.
4. Once the timer is eligible and the callback can be scheduled, it executes as a task.

**Remember:** `setTimeout()` does not guarantee execution at exactly 1000 milliseconds. It specifies a minimum delay.

## **5. Callback functions with array methods**

JavaScript array methods accept callback functions to process array elements.

### **A. **`forEach()`** — execute an operation for each element**

```javascript
const numbers = [1, 2, 3];

numbers.forEach((num) => {
  console.log(num);
});
```

Output:

```plaintext
1
2
3
```

### **B. **`map()`** — transform elements**

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((num) => num * 2);

console.log(doubled);
```

Output:

```javascript
[2, 4, 6]
```

### **C. **`filter()`** — select matching elements**

```javascript
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log(evenNumbers);
```

Output:

```javascript
[2, 4]
```

### **D. **`reduce()`** — accumulate a single result**

```javascript
const numbers = [1, 2, 3, 4];

const total = numbers.reduce((sum, num) => sum + num, 0);

console.log(total);
```

Output:

```plaintext
10
```

In all these examples, the arrow function is a callback passed to the array method. These methods invoke the callback synchronously.

## **6. Real-world asynchronous API example**

Suppose an application needs to retrieve user information and notify another function when the data is ready.

```javascript
function fetchUser(callback) {
  setTimeout(() => {
    const user = {
      id: 1,
      name: "Sudhir",
      role: "Developer",
    };

    callback(user);
  }, 1000);
}

function displayUser(user) {
  console.log("User Name:", user.name);
  console.log("User Role:", user.role);
}

fetchUser(displayUser);
```

Output after approximately one second:

```plaintext
User Name: Sudhir
User Role: Developer
```

Here:

- `fetchUser()` represents an asynchronous operation.
- `displayUser()` is the callback.
- The callback receives the result after the simulated operation completes.

This example simulates an API response using a timer. A real API request can use `fetch()` and Promises instead.

## **7. Callback with error handling (Node.js pattern)**

Node.js commonly uses an **error-first callback** pattern.

The first callback argument represents an error, and the second represents the successful result.

```javascript
function getUser(callback) {
  setTimeout(() => {
    const error = null;

    const user = {
      id: 1,
      name: "Sudhir",
    };

    callback(error, user);
  }, 1000);
}

getUser((error, user) => {
  if (error) {
    console.error("Error:", error);
    return;
  }

  console.log("User:", user);
});
```

Output:

```plaintext
User: { id: 1, name: 'Sudhir' }
```

Error scenario:

```javascript
function getUser(callback) {
  setTimeout(() => {
    const error = new Error("Unable to retrieve user");

    callback(error, null);
  }, 1000);
}

getUser((error, user) => {
  if (error) {
    console.error(error.message);
    return;
  }

  console.log(user);
});
```

Output:

```plaintext
Unable to retrieve user
```

This pattern is common in older Node.js APIs. Modern Node.js code frequently uses Promise-based APIs and `async`/`await`.

## **8. Callback hell (Pyramid of Doom)**

Callback hell occurs when multiple dependent asynchronous operations are nested inside one another.

Consider an enterprise application with this workflow:

1. Get customer details.
2. Get the customer's orders.
3. Get payment information.
4. Generate an invoice.

```javascript
getUser((user) => {
  getOrders(user.id, (orders) => {
    getPayment(orders[0].id, (payment) => {
      generateInvoice(payment, (invoice) => {
        console.log("Invoice:", invoice);
      });
    });
  });
});
```

The problem becomes more significant when every operation needs separate error handling.

**Disadvantages:**

- Difficult to read and maintain.
- Deep nesting.
- Error handling becomes complicated.
- Difficult to test individual operations.
- Changes to the workflow can become harder.

This structure is commonly called callback hell or the Pyramid of Doom.

