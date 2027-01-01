# Approach 3: Handle errors at the calling function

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

```js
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
      {users.map((user) => (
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
      fetchOrders(),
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
  fetchOrders(),
]);

results.forEach((result) => {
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
 return 10;\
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
