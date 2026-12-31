# return Inside forEach (9.00.47 PM.png)

### 3. `return` Inside `forEach` (`9.00.47 PM.png`)

```javascript
[1, 2, 3, 4].forEach((num) => {
  console.log(num);
  return;
});

```

* **Explanation:** `return` inside a `forEach` callback only exits the *current iteration's callback function* (acting like a `continue` statement in a regular loop). It **does not** break or stop the `forEach` loop.
* **Output:**

```text
1
2
3
4

```

* *(Note: To actually break early from a loop, use a `for...of` loop or `.some()` / `.every()`)*.

---

