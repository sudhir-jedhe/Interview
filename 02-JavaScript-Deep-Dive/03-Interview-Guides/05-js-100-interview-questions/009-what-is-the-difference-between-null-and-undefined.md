# Question 9: What is the difference between null and undefined in JavaScript?

### Question 9: What is the difference between `null` and `undefined` in JavaScript?

- **Category:** Comparison | **Level:** Beginner
- **Direct Answer:** `undefined` typically indicates a missing or uninitialized value, whereas `null` is an explicit assignment representing an intentional absence of any object or value.
- **Detailed Explanation:**
- **`undefined`:** Default value of uninitialized variables, missing object properties, omitted function arguments, and functions without an explicit `return`.
- **`null`:** Assigned intentionally by developers (or returned by DOM/Web APIs like `document.querySelector()` when no element matches) to denote _"intentionally empty."_
- Both are primitive, falsy, and **nullish**. Under loose equality, `null == undefined` is `true`, while `null === undefined` is `false`.

- **Example:**

```javascript
let notAssigned;
console.log(notAssigned); // undefined

let explicitEmpty = null;
console.log(explicitEmpty); // null

console.log(null == undefined); // true
console.log(null === undefined); // false
```

- **Common Trap:** `typeof null` evaluates to `"object"` due to a legacy bug from JavaScript's first implementation; `null` is still a primitive.

---

