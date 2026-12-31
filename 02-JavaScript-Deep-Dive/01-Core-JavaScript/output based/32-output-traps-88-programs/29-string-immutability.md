# String Immutability (4.13.32 AM.png)

### 10. String Immutability (`4.13.32 AM.png`)

```javascript
let name = "JS";

name[0] = "R";
name[1] = "X";

console.log(name);

```

* **Explanation:** Primitive strings are **immutable**. Bracket indexing on strings is read-only; attempts to modify characters silently fail (or throw a `TypeError` in strict mode).
* **Output:** `"JS"`

Here are the step-by-step explanations and answers for this batch of JavaScript questions:

---

