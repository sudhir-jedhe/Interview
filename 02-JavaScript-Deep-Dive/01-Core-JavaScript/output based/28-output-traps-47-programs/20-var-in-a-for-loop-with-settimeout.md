# var in a for Loop with setTimeout (Screenshot 2026-08-24 at 5.43.49 AM)

### 10. `var` in a `for` Loop with `setTimeout` (`Screenshot 2026-08-24 at 5.43.49 AM`)

**Snippet:**

```javascript
for (var i = 0; i < 10; i++) {
  setTimeout(function() {
    console.log(i);
  });
}

```

* **Output:** Prints `10` ten times (each on a new line).
* **Explanation:**
* `var i` is function/globally scoped, meaning all 10 timeout callbacks share the same single `i` variable in memory.
* The synchronous loop completes first, leaving `i = 10`.
* When the 10 asynchronous `setTimeout` callbacks execute, they all read the final value of `i`, which is `10`.
Here are the inputs, outputs, and step-by-step explanations for each screenshot:

---

