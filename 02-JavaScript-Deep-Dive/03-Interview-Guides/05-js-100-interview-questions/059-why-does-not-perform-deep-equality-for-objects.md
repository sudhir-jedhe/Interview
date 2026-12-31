# Question 59: Why does === not perform deep equality for objects, and what makes deep equal

### Question 59: Why does `===` not perform deep equality for objects, and what makes deep equality difficult?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** For objects, `===` compares memory reference identity rather than contents; general deep equality is complex because it requires handling circular references, built-in types (`Date`, `Map`, `Set`, `RegExp`), `NaN`, and domain-specific rules for prototypes and functions.
- **Detailed Explanation:**
- Two separate object literals `{ a: 1 } === { a: 1 }` evaluate to `false` because they occupy distinct memory addresses.
- Implementing deep equality requires tracking visited object pairs in a `WeakMap` to prevent infinite loops on cycles, comparing `Object.is` for `NaN`/`-0`, and deciding whether non-enumerable or Symbol keys count.

- **Example:**

```javascript
const a = { x: 1 };
const b = { x: 1 };
const c = a;

console.log(a === b); // false (different references)
console.log(a === c); // true  (same reference)
```

- **Production Answer:** Deep equality is a domain-specific policy—use battle-tested utilities (such as Node's `util.isDeepStrictEqual` or library comparators) rather than naive recursive loops.

---

