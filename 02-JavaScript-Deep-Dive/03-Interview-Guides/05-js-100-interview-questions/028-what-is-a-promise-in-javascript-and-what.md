# Question 28: What is a Promise in JavaScript, and what are its states?

### Question 28: What is a Promise in JavaScript, and what are its states?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** A Promise is an object representing the eventual completion or failure of an asynchronous operation, transitioning from `pending` to either `fulfilled` (with a value) or `rejected` (with a reason).
- **Detailed Explanation:**
- Once a Promise settles (`fulfilled` or `rejected`), its state and value are immutable.
- `.then()` attaches fulfillment/rejection handlers and returns a **new Promise**, enabling flat chaining instead of nested callbacks.
- `.catch()` handles rejections, and `.finally()` runs cleanup regardless of outcome.

- **Example:**

```javascript
fetch("/api/user")
  .then((res) => res.json())
  .then((data) => console.log(data))
  .catch((err) => console.error("Failed:", err))
  .finally(() => console.log("Request settled"));
```

- **Interview Progression:** Know states and chaining for beginner roles; know combinators (`all`, `allSettled`, `any`, `race`) and microtask ordering for intermediate/senior roles.

---

