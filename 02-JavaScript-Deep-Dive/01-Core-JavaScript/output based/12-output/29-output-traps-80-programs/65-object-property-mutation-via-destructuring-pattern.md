# Object Property Mutation via Destructuring Pattern (9.09.39 PM.png)

### 9. Object Property Mutation via Destructuring Pattern (`9.09.39 PM.png`)

```javascript
const obj = { a: "🍎" };
({ x: obj['a'] } = { x: "🍊" });
console.log(obj);

```

* **Explanation:** Destructuring unpacks `x` from `{ x: "🍊" }` and assigns it directly to target `obj['a']`.
* **Output:** `{ a: '🍊' }`

Here are the explanations and answers for this set of questions:

---

