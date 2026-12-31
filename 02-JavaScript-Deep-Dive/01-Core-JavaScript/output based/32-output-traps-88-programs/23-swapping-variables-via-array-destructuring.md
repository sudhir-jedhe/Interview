# Swapping Variables via Array Destructuring (4.13.48 AM.png)

### 4. Swapping Variables via Array Destructuring (`4.13.48 AM.png`)

```javascript
let x = 10;
let y = "A";

[x, y] = [y, x];

console.log({ x, y });

```

* **Explanation:** JavaScript evaluates the right-hand array `["A", 10]` first, then destructures and assigns `'A'` to `x` and `10` to `y`.
* **Output:** `{ x: 'A', y: 10 }`

---

