# Array Relational Comparison via String Coercion (10.46.55 PM.png)

### 5. Array Relational Comparison via String Coercion (`10.46.55 PM.png`)

```javascript
console.log([43, 31] > [89]);
console.log([3] > [2]);

```

* **Line 1 (`[43, 31] > [89]`):**

1. Both arrays coerce via `.toString()` to strings: `"[43,31]"` $\rightarrow$ `"43,31"` and `"[89]"` $\rightarrow$ `"89"`.
2. String comparison compares character-by-character: `'4'` vs `'8'`. Since `'4' > '8'` is false $\rightarrow$ **`false`**.

* **Line 2 (`[3] > [2]`):**

1. Coerces to `"3" > "2"`.
2. Character `'3'` comes after `'2'` $\rightarrow$ **`true`**.

* **Output:**

```text
false
true

```

---

