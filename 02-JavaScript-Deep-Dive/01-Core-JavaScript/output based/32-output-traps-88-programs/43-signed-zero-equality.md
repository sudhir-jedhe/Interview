# Signed Zero Equality (4.11.05 AM.png)

### 4. Signed Zero Equality (`4.11.05 AM.png`)

```javascript
console.log(-0 == 0);
console.log(-0 === 0);

```

* **Concept:** In IEEE 754 and JavaScript equality comparisons (`==` and `===`), `-0` and `+0` are treated as equal.
* **Output:**

```text
true
true

```

* *(Note: To distinguish `-0` from `+0`, use `Object.is(-0, 0)` which returns `false`, or `1 / -0 === -Infinity`)*.

---

