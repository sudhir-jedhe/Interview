# String Addition vs. Unary Plus Type Coercion (4.12.30 AM.png)

### 7. String Addition vs. Unary Plus Type Coercion (`4.12.30 AM.png`)

```javascript
console.log(4 + "4");
console.log(8 + +"8");

```

* **`4 + "4"`:** String concatenation $\rightarrow$ `"44"`.
* **`8 + +"8"`:** The second `+` is a **unary plus** that converts `"8"` to number `8` $\rightarrow$ `8 + 8 = 16`.
* **Output:**

```text
44
16

```

---

