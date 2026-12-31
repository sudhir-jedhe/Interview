# Solution 2: Async/await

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

### **Callback identity and **`useCallback`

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

<details><summary>Show Answer</summary>


- `execute(greet)` passes the function reference.
- `execute(greet())` invokes `greet` immediately and passes its return value.

If `greet()` returns nothing, the second example passes `undefined`, and `execute` will fail when trying to invoke `callback()`.


</details>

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
