# forEach with Early return (9.00.58 PM.png)

### 1. `forEach` with Early `return` (`9.00.58 PM.png`)

```javascript
const arr = [0, 1, 2, 3, 4, 5, 6];

arr.forEach(function (num) {
  console.log(num);
  if (num === 3) {
    return;
  }
});

```

* **Explanation:** `return` inside `forEach` only exits the current iteration's callback function (functioning like `continue`). It **does not break** the loop.
* **Output:**

```text
0
1
2
3
4
5
6

```

---

