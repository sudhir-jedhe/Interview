# The arguments Object in Regular Functions (10.33.34 PM.png)

### 9. The `arguments` Object in Regular Functions (`10.33.34 PM.png`)

```javascript
function sum(num1, num2) {
  return arguments[0] + arguments[1];
}

sum(10, 10);

```

* **Explanation:** Standard (non-arrow) functions have access to the array-like `arguments` object containing all passed parameters. `arguments[0]` is `10` and `arguments[1]` is `10`.
* **Output:** `20`

---

