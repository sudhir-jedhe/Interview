***what is callback function.md***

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

```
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

### **A.&#x20;**`forEach()`**&#x20;— execute an operation for each element**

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

### **B.&#x20;**`map()`**&#x20;— transform elements**

```javascript
const numbers = [1, 2, 3];

const doubled = numbers.map((num) => num * 2);

console.log(doubled);
```

Output:

```javascript
[2, 4, 6]
```

### **C.&#x20;**`filter()`**&#x20;— select matching elements**

```javascript
const numbers = [1, 2, 3, 4, 5];

const evenNumbers = numbers.filter((num) => num % 2 === 0);

console.log(evenNumbers);
```

Output:

```javascript
[2, 4]
```

### **D.&#x20;**`reduce()`**&#x20;— accumulate a single result**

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

### **Solution 1: Promises**

```javascript
getUser()
  .then((user) => getOrders(user.id))
  .then((orders) => getPayment(orders[0].id))
  .then((payment) => generateInvoice(payment))
  .then((invoice) => {
    console.log("Invoice:", invoice);
  })
  .catch((error) => {
    console.error("Workflow failed:", error);
  });
```

### **Solution 2: Async/await**

```javascript
async function generateCustomerInvoice() {
  try {
    const user = await getUser();

    const orders = await getOrders(user.id);

    const payment = await getPayment(orders[0].id);

    const invoice = await generateInvoice(payment);

    console.log("Invoice:", invoice);
  } catch (error) {
    console.error("Workflow failed:", error);
  }
}
```

Promises and `async`/`await` make asynchronous workflows easier to organize. They do not eliminate callbacks from JavaScript itself; Promise handlers are also callback functions.

## **9. Callback function vs Higher-Order Function**

These two concepts are closely related, but they are not the same.

**Callback function:** A function passed to another function.

**Higher-order function:** A function that accepts another function as an argument, returns a function, or both.

Example:

```javascript
function calculate(a, b, operation) {
  return operation(a, b);
}

const add = (a, b) => a + b;

const result = calculate(10, 20, add);

console.log(result);
```

Output:

```plaintext
30
```

Here:

| Element           | Meaning                          |
| ----------------- | -------------------------------- |
| `calculate()`     | Higher-order function            |
| `add()`           | Callback function                |
| `operation`       | Parameter receiving the callback |
| `operation(a, b)` | Callback invocation              |

A higher-order function does not have to invoke its callback immediately. It may invoke it later or return another function.

## **10. React callback functions**

Callbacks are important in React because they allow child components to communicate with parent components.

### **Scenario: Child component sends data to parent**

Suppose a child component contains a button. When the user clicks it, the parent component should receive a message.

```javascript
function Child({ onNotify }) {
  return (
    <button onClick={() => onNotify("Hello from Child")}>
      Send Message
    </button>
  );
}

function Parent() {
  const handleNotify = (message) => {
    console.log("Parent received:", message);
  };

  return <Child onNotify={handleNotify} />;
}

export default Parent;
```

Output after clicking the button:

```plaintext
Parent received: Hello from Child
```

Explanation:

1. Parent defines `handleNotify`.
2. Parent passes the function to Child through `onNotify`.
3. Child receives it as a prop.
4. Child invokes the callback on button click.
5. Parent's function receives the message.

This is commonly called **child-to-parent communication using callback props**.

### **Senior React example: Updating parent state from child**

```javascript
import { useState } from "react";

function Child({ onAdd }) {
  return (
    <button onClick={() => onAdd(100)}>
      Add Amount
    </button>
  );
}

function Parent() {
  const [total, setTotal] = useState(0);

  const handleAdd = (amount) => {
    setTotal((previousTotal) => previousTotal + amount);
  };

  return (
    <div>
      <h2>Total: {total}</h2>
      <Child onAdd={handleAdd} />
    </div>
  );
}

export default Parent;
```

When the button is clicked, the parent updates its state.

**Important:** The callback itself does not directly update the child or parent. It invokes the parent's function, which updates the parent's state.

### **Callback identity and&#x20;**`useCallback`

In React, a function created during rendering normally has a new identity on each render.

If a callback is passed to a memoized child, this can cause unnecessary child renders.

```javascript
import { memo, useCallback, useState } from "react";

const Child = memo(function Child({ onAdd }) {
  console.log("Child rendered");

  return <button onClick={onAdd}>Add</button>;
});

function Parent() {
  const [count, setCount] = useState(0);

  const handleAdd = useCallback(() => {
    setCount((previous) => previous + 1);
  }, []);

  return (
    <>
      <h2>{count}</h2>
      <Child onAdd={handleAdd} />
    </>
  );
}
```

Here:

- `useCallback` preserves the function identity while its dependencies remain unchanged.
- `React.memo` can skip rendering the child when its props remain equal.
- The functional state update avoids needing `count` in the callback's dependency array.

`useCallback` should be used when stable function identity provides a benefit, not automatically for every callback.

## **11. Important interview output questions**

### **Question 1: Is every callback asynchronous?**

```javascript
function execute(callback) {
  console.log("Inside execute");

  callback();

  console.log("After callback");
}

console.log("Start");

execute(() => {
  console.log("Callback");
});

console.log("End");
```

Output:

```plaintext
Start
Inside execute
Callback
After callback
End
```

**Answer:** No. This callback is synchronous because it is invoked immediately.

### **Question 2: What happens when a callback is passed but not invoked?**

```javascript
function execute(callback) {
  console.log("Execute function");
}

execute(() => {
  console.log("Callback executed");
});
```

Output:

```plaintext
Execute function
```

**Answer:** Passing a callback does not automatically execute it. The receiving function must invoke it.

### **Question 3: What is the output?**

```javascript
function first(callback) {
  console.log("First");

  callback();
}

function second() {
  console.log("Second");
}

first(second);
```

Output:

```plaintext
First
Second
```

**Answer:** `second` is passed as a function reference and invoked inside `first`.

### **Question 4: What is the output?**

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

**Answer:** The synchronous code executes first, then the Promise callback runs as a microtask, followed by the timer callback as a task.

### **Question 5: What is the difference?**

```javascript
function greet() {
  console.log("Hello");
}

function execute(callback) {
  callback();
}

execute(greet);
```

Versus:

```javascript
execute(greet());
```

**Answer:**

- `execute(greet)` passes the function reference.
- `execute(greet())` invokes `greet` immediately and passes its return value.

If `greet()` returns nothing, the second example passes `undefined`, and `execute` will fail when trying to invoke `callback()`.

## **12. Callback vs Promise vs Async/Await**

| Feature               | Callback                            | Promise                                            | Async/Await                   |
| --------------------- | ----------------------------------- | -------------------------------------------------- | ----------------------------- |
| Basic concept         | Function passed to another function | Object representing eventual completion or failure | Syntax built on Promises      |
| Error handling        | Often error-first convention        | `.catch()`                                         | `try/catch`                   |
| Readability           | Can become nested                   | Promise chaining                                   | Usually straightforward       |
| Sequential operations | Nested callbacks                    | `.then()` chaining                                 | Sequential `await`            |
| Multiple operations   | Possible but can be complex         | `Promise.all()` etc.                               | Can use Promise utilities     |
| Common usage          | Events, timers, array methods       | API calls, asynchronous workflows                  | Modern asynchronous workflows |

## **13. Common real-world interview scenarios**

| Scenario                         | Callback use                                              |
| -------------------------------- | --------------------------------------------------------- |
| Button click                     | Execute function when user clicks                         |
| API completion                   | Notify another function when data is available            |
| File upload                      | Notify when upload completes or fails                     |
| Form validation                  | Pass validation logic to a reusable function              |
| Array transformation             | Process each element using `map()`                        |
| Parent-child React communication | Child invokes a function received through props           |
| Timer                            | Execute a function after a delay                          |
| Authentication workflow          | Notify caller after an authentication operation completes |

## **14. Senior React interview answer**

> A callback function is a function passed as an argument to another function so that the receiving function can invoke it when required. Callbacks can be synchronous or asynchronous.
>
> In JavaScript, callbacks are used in event handling, timers, array methods, and asynchronous operations. For example, `map()` accepts a callback to transform array elements, while `setTimeout()` accepts a callback that executes after a specified delay.
>
> In React, callback props are commonly used for child-to-parent communication. For complex asynchronous workflows, Promises and async/await help avoid deeply nested callbacks. In performance-sensitive React components, `useCallback` can help preserve function identity when needed.

## **Final revision notes**

**Remember these five points**

1. A callback is a function passed as an argument.
2. A callback can execute synchronously or asynchronously.
3. A higher-order function accepts or returns another function.
4. Deeply nested asynchronous callbacks can cause callback hell.
5. React uses callback props for child-to-parent communication.

   **One-line example**

```javascript
function execute(callback) {
  callback();
}

execute(() => console.log("Hello"));
```

Output: Hello
