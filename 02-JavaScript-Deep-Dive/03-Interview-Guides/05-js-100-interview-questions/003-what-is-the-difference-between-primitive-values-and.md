# Question 3: What is the difference between primitive values and objects in JavaScript?

### Question 3: What is the difference between primitive values and objects in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** Primitive values are immutable values copied by value, while objects are mutable structures whose variables hold references pointing to the same underlying object in memory.
- **Detailed Explanation:**
- When you assign or pass a primitive, an independent copy of that value is created.
- When you assign or pass an object, the **reference** to that object is copied by value—meaning both variables point to the exact same heap object.

- **Example:**

```javascript
// Primitives: copied by value
let a = 10;
let b = a;
b = 20;
console.log(a); // 10 (unchanged)

// Objects: reference is copied by value
const user1 = { count: 1 };
const user2 = user1;
user2.count = 2;
console.log(user1.count); // 2 (mutated through shared reference)
```

- **Interview Wording:** Prefer _"objects are reference values"_ or _"the object reference is copied by value"_ over claiming JavaScript uses true pass-by-reference parameters (reassigning the parameter itself does not overwrite the caller's variable).

---

