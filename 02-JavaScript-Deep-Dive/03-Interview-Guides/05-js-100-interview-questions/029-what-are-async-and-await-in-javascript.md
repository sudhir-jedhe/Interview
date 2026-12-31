# Question 29: What are async and await in JavaScript?

### Question 29: What are `async` and `await` in JavaScript?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** `async` and `await` are syntactic sugar over Promises that let you write asynchronous code in a readable, sequential style; an `async` function always returns a Promise.
- **Detailed Explanation:**
- Inside an `async` function, `await` suspends that function's execution until the awaited Promise settles, allowing other main-thread tasks to run in the meantime.
- Errors from rejected Promises are caught using standard `try / catch / finally` blocks.

- **Example:**

```javascript
async function loadUser(id) {
  try {
    const response = await fetch(`/api/users/${id}`);
    const user = await response.json();
    return user; // Automatically wrapped in a fulfilled Promise
  } catch (error) {
    console.error("Load error:", error);
    throw error;
  }
}
```

- **Common Mistake:** Saying `await` _"blocks the JavaScript thread"_ is incorrect. It suspends only the enclosing `async` function while freeing the call stack for other events and tasks.

---

