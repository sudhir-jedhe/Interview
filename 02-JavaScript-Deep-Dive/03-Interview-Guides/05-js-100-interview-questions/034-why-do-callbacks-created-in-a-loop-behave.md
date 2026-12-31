# Question 34: Why do callbacks created in a loop behave differently with var and let?

### Question 34: Why do callbacks created in a loop behave differently with `var` and `let`?

- **Category:** Code Output | **Level:** Intermediate
- **Direct Answer:** `var` creates a single function-scoped binding shared across every iteration, whereas `let` creates a fresh lexical binding for each iteration of the loop.
- **Detailed Explanation:**
- With `var`, the loop finishes incrementing `i` to `3` before any asynchronous callback executes; all three callbacks read that same shared `i` binding.
- With `let`, JavaScript creates a new per-iteration binding initialized with that iteration's value, so each callback closes over its own distinct `i`.

- **Example:**

```javascript
// var: single shared binding
for (var i = 0; i < 3; i++) {
  setTimeout(() => console.log("var:", i), 0);
}
// Logs: var: 3, var: 3, var: 3

// let: fresh binding per iteration
for (let j = 0; j < 3; j++) {
  setTimeout(() => console.log("let:", j), 0);
}
// Logs: let: 0, let: 1, let: 2
```

- **Common Wrong Answer:** _"var is asynchronous and let is synchronous."_ Both are synchronous declarations; the difference is purely scoping and per-iteration binding creation.

---

