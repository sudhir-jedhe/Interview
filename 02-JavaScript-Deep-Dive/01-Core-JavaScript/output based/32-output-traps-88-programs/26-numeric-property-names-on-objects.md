# Numeric Property Names on Objects (4.11.50 AM.png)

### 7. Numeric Property Names on Objects (`4.11.50 AM.png`)

```javascript
let lifeSpan = {
  99: "Impressive"
};

lifeSpan.100 = "🚀"; // Syntax Error
console.log({ lifeSpan });

```

* **Explanation:** Dot notation requires a valid JavaScript identifier name (which cannot start with a digit). To assign a numeric key, you must use bracket notation: `lifeSpan[100] = "🚀"`.
* **Output:** `SyntaxError: Unexpected number`

---

