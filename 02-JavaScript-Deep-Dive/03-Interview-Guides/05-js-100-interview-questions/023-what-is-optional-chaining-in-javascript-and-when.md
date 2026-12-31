# Question 23: What is optional chaining (?.) in JavaScript, and when should you use it?

### Question 23: What is optional chaining (`?.`) in JavaScript, and when should you use it?

- **Category:** Concept | **Level:** Beginner
- **Direct Answer:** Optional chaining (`?.`) safely accesses nested properties, dynamic keys, or functions, short-circuiting to `undefined` if the left-hand reference is `null` or `undefined` instead of throwing a `TypeError`.
- **Detailed Explanation:**
- Works in three forms: property access (`obj?.prop`), bracket/computed access (`obj?.[key]`), and function/method invocation (`fn?.()`).
- Only short-circuits on **nullish** values (`null` or `undefined`), not falsy values like `0`, `false`, or `""`.

- **Example:**

```javascript
const user = { profile: null, getName: null };

console.log(user.profile?.city); // undefined (no TypeError)
console.log(user.getName?.()); // undefined (safely skips call)
```

- **Common Trap:** Do not overuse `?.` on properties guaranteed to exist, as it can hide bugs where unexpected `undefined` values silently propagate.

---

