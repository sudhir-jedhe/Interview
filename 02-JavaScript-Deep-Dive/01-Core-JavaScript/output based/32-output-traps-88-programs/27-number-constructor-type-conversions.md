# Number() Constructor Type Conversions (4.09.20 AM.png)

### 8. `Number()` Constructor Type Conversions (`4.09.20 AM.png`)

```javascript
const num1 = Number();
const num2 = Number(undefined);

console.log(`num1 = ${num1}`);
console.log(`num2 = ${num2}`);

```

* **`Number()`:** Called with no arguments, defaults to `0`.
* **`Number(undefined)`:** Explicitly converting `undefined` to a number yields `NaN`.
* **Output:**

```text
num1 = 0
num2 = NaN

```

---

