# Array.prototype.map Early return (4.23.41 AM.png)

### 10. `Array.prototype.map` Early `return` (`4.23.41 AM.png`)

```javascript
[1, 2, 3].map(num => {
  if (num > 0) return;
  return num * 2;
});

```

* **Explanation:** For all numbers `1, 2, 3`, `num > 0` is `true`, so `return;` executes, implicitly returning `undefined` for each element.
* **Output:** `[ undefined, undefined, undefined ]`

Here are the step-by-step explanations and outputs for these questions:

---

