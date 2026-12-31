# Mutating Object Properties via Destructuring Target (9.09.32 PM.png)

### 3. Mutating Object Properties via Destructuring Target (`9.09.32 PM.png`)

```javascript
const obj = { a: "🍎" };
({ x: obj['a'] } = { x: "🍊" });
console.log(obj);

```

* **Concept:** In destructuring assignments, target properties do not have to be new variable declarations; they can be existing object references.
* **Execution:** Property `x` from `{ x: "🍊" }` is extracted and assigned to `obj['a']`.
* **Output:** `{ a: '🍊' }`

---

