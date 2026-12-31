# indexOf Truthiness Trap with Index 0 (4.18.40 AM.png)

### 4. `indexOf` Truthiness Trap with Index 0 (`4.18.40 AM.png`)

```javascript
const groceries = ['🍎', '🍇'];

if (groceries.indexOf('🍎')) {
  console.log('We have 🍎!');
} else {
  console.log(`We don't have 🍎!`);
}

```

* **The Bug:** `groceries.indexOf('🍎')` returns index `0`. In JavaScript, `0` is **falsy**, so the `if (0)` branch fails and runs the `else` block.
* **Output:** `"We don't have 🍎!"`
* **Fix:** Use `groceries.includes('🍎')` or `groceries.indexOf('🍎') !== -1`.

---

