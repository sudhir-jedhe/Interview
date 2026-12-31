# Numeric Separators (ES2021) (4.08.30 AM.png)

### 1. Numeric Separators (ES2021) (`4.08.30 AM.png`)

```javascript
const num1 = 100000000;
const num2 = 10_000_00_000;

console.log(num1 === num2);

```

* **Numeric Separator `_`:** An underscore in numeric literals is visual syntactic sugar for readability and is ignored by the JS engine at runtime.
* Count the digits:
* `num1` = $100,000,000$ ($10^8$, 8 zeros).
* `num2` = $10,000,000,000$ ($10^{10}$, 10 zeros).

* Since $100000000 \ne 10000000000$:
* **Output:** `false`

---

