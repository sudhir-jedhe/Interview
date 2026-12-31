# Ternary Operator Precedence with Addition (10.31.27 PM.png)

### 6. Ternary Operator Precedence with Addition (`10.31.27 PM.png`)

```javascript
const res = 10 + isNaN(2) ? 0 : 20;
console.log(res);

```

* **Operator Precedence:** `+` has higher precedence than `? :`.

1. `isNaN(2)` evaluates to `false`.
2. `10 + false` coerces `false` to `0` $\rightarrow$ `10 + 0 = 10`.
3. `10 ? 0 : 20` evaluates `10` (truthy), returning `0`.

* **Output:** `0`

---

