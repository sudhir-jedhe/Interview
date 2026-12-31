# Deeply Nested Arrays Type Coercion (9.15.45 PM.png)

### 6. Deeply Nested Arrays Type Coercion (`9.15.45 PM.png`)

```javascript
false == [[[[[[0]]]]]]

```

* **Step-by-step breakdown:**

1. `false` converts to number $\rightarrow$ `0`.
2. The nested array `[[[[[[0]]]]]]` undergoes `ToPrimitive` via `.toString()` $\rightarrow$ `"0"`.
3. `"0"` converts to number $\rightarrow$ `0`.
4. `0 == 0` evaluates to `true`.

* **Output:** `true`

---

