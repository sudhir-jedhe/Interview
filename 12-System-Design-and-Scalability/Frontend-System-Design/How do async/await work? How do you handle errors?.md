# **How do async/await work in JavaScript? How do you handle errors?**

This is a very common Senior JavaScript and React interview question.

## **1. What is async/await?**

`async/await` is a way to write asynchronous JavaScript code that looks similar to synchronous code.

It makes working with Promises easier and improves code readability.

- `async` makes a function return a Promise.
- `await` pauses execution of the surrounding async function until the Promise settles.
- JavaScript's main thread is not blocked while waiting for the Promise.

### **Example without async/await (using Promises)**

```javascript
function getUser() {
  fetch("https://api.example.com/users/1")
    .then(response => response.json())
    .then(data => {
      console.log(data);
    })
    .catch(error => {
      console.error(error);
    });
}

getUser();
```

### **Same example using async/await**

```javascript
async function getUser() {
  try {
    const response = await fetch(
      "https://api.example.com/users/1"
    );

    const data = await response.json();

    console.log(data);
  } catch (error) {
    console.error(error);
  }
}

getUser();
```

Both approaches handle asynchronous operations using Promises.

## **2. How does async/await work internally?**

Let's understand step by step.

```javascript
async function getData() {
  console.log("Step 1");

  const result = await fetchData();

  console.log("Step 2", result);
}

console.log("Start");

getData();

console.log("End");
```

Assume `fetchData()` returns a Promise that resolves after one second.

**Output:**

```plaintext
Start
Step 1
End
Step 2 [result]
```

**Why does this happen?**

1. JavaScript executes `console.log("Start")`.
2. Calls `getData()`.
3. Prints `Step 1`.
4. Encounters `await` and suspends the async function.
5. JavaScript continues executing the remaining synchronous code.
6. Prints `End`.
7. When the Promise settles, the async function resumes through the microtask queue.
8. Prints `Step 2`.

**Execution flow**

1. Call async function.
2. Execute synchronous statements.
3. Encounter `await` and suspend the function.
4. Continue executing other JavaScript.
5. Promise settles.
6. Resume async function through the microtask queue.

**Interview point:** `await` does not block the JavaScript main thread. It suspends only the current async function.

## **3. How do you handle errors in async/await?**

There are three common approaches.

### **Approach 1: try/catch**

This is the most common approach.

```javascript
async function getUsers() {
  try {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error(`HTTP error: ${response.status}`);
    }

    const data = await response.json();

    return data;

  } catch (error) {
    console.error("API failed:", error.message);
    throw error;
  }
}
```

**Important:** `fetch()` does not automatically throw an error for HTTP 400 or 500 responses. You must check `response.ok`.

### **Approach 2: Promise.catch()**

You can also handle errors using `.catch()`.

```javascript
async function getUsers() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Failed to fetch users");
  }

  return response.json();
}

getUsers()
  .then(data => console.log(data))
  .catch(error => console.error(error));
```

### **Approach 3: Handle errors at the calling function**

Useful when you want to separate API logic from UI error handling.

```javascript
async function fetchUsers() {
  const response = await fetch("/api/users");

  if (!response.ok) {
    throw new Error("Unable to fetch users");
  }

  return response.json();
}

async function handleUsers() {
  try {
    const users = await fetchUsers();
    console.log(users);
  } catch (error) {
    console.error(error.message);
  }
}
```

## **4. Real-world React scenario: API call with loading and error handling**

**Scenario:** You are developing a user dashboard. When the component loads, you need to call an API and display user information.

```javascript
import { useEffect, useState } from "react";

function UserList() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  useEffect(() => {
    async function fetchUsers() {
      try {
        setLoading(true);
        setError("");

        const response = await fetch("/api/users");

        if (!response.ok) {
          throw new Error("Failed to load users");
        }

        const data = await response.json();

        setUsers(data);

      } catch (error) {
        setError(error.message);
      } finally {
        setLoading(false);
      }
    }

    fetchUsers();
  }, []);

  if (loading) return <p>Loading users...</p>;

  if (error) return <p>{error}</p>;

  if (users.length === 0) return <p>No users found.</p>;

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;
```

**What is happening here?**

- `try`: Executes the API request.
- `catch`: Handles network errors and thrown HTTP errors.
- `finally`: Executes whether the request succeeds or fails.
- `setUsers`: Updates the React state.
- `useEffect`: Starts the request when the component mounts.

In production, also consider request cancellation using `AbortController` when the component unmounts.

## **5. Important interview questions**

### **Q1. What is the difference between Promise and async/await?**

| Promise                                       | Async/await                   |
| --------------------------------------------- | ----------------------------- |
| Uses `.then()` and `.catch()`                 | Uses `await` and `try/catch`  |
| Promise-based API                             | Syntax built on Promises      |
| Can become difficult to read with long chains | Often easier to read          |
| Supports `Promise.all()`                      | Also supports `Promise.all()` |

### **Q2. Can we use await without async?**

In normal JavaScript functions, no. However, JavaScript supports top-level `await` in ES modules.

```javascript
// Inside an ES module
const response = await fetch("/api/users");
```

### **Q3. Can we use multiple await statements?**

Yes.

```javascript
async function getData() {
  const users = await fetchUsers();
  const products = await fetchProducts();

  return { users, products };
}
```

Here, the second API call starts only after the first one completes.

### **Q4. How do you execute multiple API calls simultaneously?**

Use `Promise.all()`.

```javascript
async function getDashboardData() {
  try {
    const [users, products, orders] = await Promise.all([
      fetchUsers(),
      fetchProducts(),
      fetchOrders()
    ]);

    return { users, products, orders };

  } catch (error) {
    console.error(error);
  }
}
```

All three operations start without waiting for one another.

**Important:** `Promise.all()` rejects when one of its input Promises rejects. Other requests are not automatically cancelled.

### **Q5. What is the difference between Promise.all and Promise.allSettled?**

| Promise.all                            | Promise.allSettled                               |
| -------------------------------------- | ------------------------------------------------ |
| Rejects if any Promise rejects         | Waits for every Promise to settle                |
| Useful when all results are required   | Useful when partial results are acceptable       |
| Returns resolved values in input order | Returns status and value/reason for each Promise |

Example:

```javascript
const results = await Promise.allSettled([
  fetchUsers(),
  fetchProducts(),
  fetchOrders()
]);

results.forEach(result => {
  if (result.status === "fulfilled") {
    console.log(result.value);
  } else {
    console.error(result.reason);
  }
});
```

### **Q6. What happens if we don't handle errors?**

The async function's returned Promise can reject without a handler, potentially causing an unhandled Promise rejection.

Always handle errors at an appropriate application boundary.

## **6. Test your understanding**

**JavaScript async/await quiz**

4/4 answered

**1. What is the output?**

async function test() {\
&#x20; return 10;\
}\
console.log(test());

10

Promise fulfilled with 10

undefined

**Correct**

An async function always returns a Promise. That Promise fulfills with 10.

**2. Does await block the JavaScript main thread?**

const data = await fetchData();

Yes, it blocks everything

No, it suspends the current async function

It stops the browser

**Correct**

Await suspends the current async function while JavaScript can continue processing other work.

**3. What happens when fetch receives HTTP 500?**

const response = await fetch('/api/users');

Fetch automatically throws

Fetch resolves with a Response; response.ok is false

The browser retries automatically

**Correct**

Fetch rejects for network-level failures, not ordinary HTTP error statuses. Check response.ok.

**4. Which method waits for all Promises, including rejected ones?**

const results = await Promise.???([p1, p2]);

Promise.all()

Promise.race()

Promise.allSettled()

**Incorrect**

Promise.allSettled waits until every Promise has fulfilled or rejected.

**Your score: 3/4**

Try again

**Senior developer takeaway:** Understand not just the syntax of async/await, but also Promise execution, the event loop, error propagation, parallel API requests, cancellation, and race conditions. These are the concepts that matter in real React production applications.
