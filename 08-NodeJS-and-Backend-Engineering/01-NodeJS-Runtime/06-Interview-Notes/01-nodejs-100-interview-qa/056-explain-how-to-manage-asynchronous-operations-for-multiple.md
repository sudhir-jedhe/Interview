# Explain how to manage asynchronous operations for multiple tasks

### 56. Explain how to manage asynchronous operations for multiple tasks

Use Promise combinators:

* `Promise.all()`: Fails immediately if any promise rejects; resolves when all succeed.
* `Promise.allSettled()`: Waits for all promises to resolve or reject; returns full status objects.
* `Promise.race()`: Resolves/rejects as soon as the first promise settles.

```javascript
const tasks = [fetch('/api/users'), fetch('/api/orders')];

// Run concurrently, wait for all
const [usersRes, ordersRes] = await Promise.all(tasks);

```

---

