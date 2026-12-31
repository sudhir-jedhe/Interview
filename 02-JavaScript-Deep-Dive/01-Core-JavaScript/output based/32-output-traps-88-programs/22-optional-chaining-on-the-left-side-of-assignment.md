# Optional Chaining on the Left Side of Assignment (4.11.55 AM.png)

### 3. Optional Chaining on the Left Side of Assignment (`4.11.55 AM.png`)

```javascript
const obj = { name: 'X' };

delete obj.name;
obj?.name = 'Y';

```

* **Explanation:** In JavaScript, optional chaining `?.` is strictly a **read-only retrieval operator**. It is invalid syntax on the left-hand side (LHS) of an assignment.
* **Output:** `SyntaxError: Invalid left-hand side in assignment`

---

