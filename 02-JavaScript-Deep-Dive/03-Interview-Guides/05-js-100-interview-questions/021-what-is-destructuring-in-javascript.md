# Question 21: What is destructuring in JavaScript?

### Question 21: What is destructuring in JavaScript?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Destructuring is concise syntax for unpacking array elements by position or object properties by key into distinct variables or parameters.
- **Detailed Explanation:**
- Supports renaming (`{ id: userId }`), default values (`{ role = "guest" }`), nested extraction, and rest collection (`...rest`).
- Default values trigger **only when the extracted value is `undefined**`, not when it is `null`, `0`, or `""`.

- **Example:**

```javascript
const user = { id: 101, name: "Ada", role: null };
const { id: userId, name, role = "member", active = true } = user;

console.log(userId); // 101
console.log(role); // null (default NOT used because value is null, not undefined)
console.log(active); // true (default used)

const [first, , third] = ["a", "b", "c"]; // "a", "c"
```

- **Interview Nuance:** Remember that destructuring defaults follow strict `=== undefined` semantics, unlike `||` fallback logic.

---

