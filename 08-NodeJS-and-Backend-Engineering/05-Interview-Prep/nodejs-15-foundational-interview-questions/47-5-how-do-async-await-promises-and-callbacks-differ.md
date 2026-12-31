# **5. How do async/await, Promises and callbacks differ?**

All three are ways to handle asynchronous operations in JavaScript.

### **1. Callbacks**

A callback is a function passed to another function and executed when an operation completes.

```javascript
const fs = require("node:fs");

fs.readFile("data.txt", "utf8", (err, data) => {
  if (err) {
    console.error(err);
    return;
  }

  console.log(data);
});
```

**Problem:** Deeply nested callbacks can lead to callback hell.

### **2. Promises**

A Promise represents the eventual result of an asynchronous operation.

It has three states:

- Pending.
- Fulfilled.
- Rejected.

```javascript
fetchUser()
  .then(user => {
    console.log(user);
    return fetchOrders(user.id);
  })
  .then(orders => {
    console.log(orders);
  })
  .catch(error => {
    console.error(error);
  });
```

### **3. Async/await**

Async/await provides cleaner syntax for working with Promises.

```javascript
async function getUserOrders() {
  try {
    const user = await fetchUser();

    const orders = await fetchOrders(user.id);

    console.log(orders);

  } catch (error) {
    console.error(error);
  }
}
```

### **Comparison**

| Feature            | Callback                        | Promise                | Async/await             |
| ------------------ | ------------------------------- | ---------------------- | ----------------------- |
| Syntax             | Function nesting                | `.then()` / `.catch()` | `async` / `await`       |
| Error handling     | Error-first callback convention | `.catch()`             | `try/catch`             |
| Chaining           | Can become nested               | Promise chaining       | Sequential-looking code |
| Parallel execution | Manual coordination             | `Promise.all()`        | Can use `Promise.all()` |

### **Important senior-level question: Does async/await make code synchronous?**

No.

It makes asynchronous Promise-based code easier to read. The operation remains asynchronous.

Also, sequential `await` calls may unnecessarily increase latency.

```javascript
// Sequential: approximately A + B duration
const user = await getUser();
const products = await getProducts();

// Parallel: approximately max(A, B) duration
const [user, products] = await Promise.all([
  getUser(),
  getProducts()
]);
```

Use `Promise.allSettled()` when you need the outcomes of all operations even if some fail.

**Interview answer:**

Callbacks, Promises and async/await are approaches to asynchronous programming.

Callbacks pass a function that executes when an operation completes. Promises represent the eventual success or failure of an asynchronous operation and provide chaining with then and catch. Async/await is syntax built on top of Promises that makes asynchronous code easier to read and maintain.

For modern Node.js applications, I generally prefer async/await with proper error handling. For independent operations, I use Promise.all to execute them concurrently.

