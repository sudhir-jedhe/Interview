### Question 32: How can you remove duplicate values from an array in JavaScript?

- **Category:** Practical | **Level:** Beginner
- **Direct Answer:** For primitive values, wrap the array in a `Set` and spread it back into a new array: `[...new Set(array)]`.
- **Detailed Explanation:**
- `Set` automatically enforces uniqueness using `SameValueZero` equality while preserving insertion order.
- For arrays of objects, two distinct object references are never equal in a `Set`; deduplicate by a specific key (such as `id`) using a `Map` or a `Set` of seen keys.

- **Example:**

```javascript
// Primitives
const uniqueNums = [...new Set([1, 2, 2, 3, 1])]; // [1, 2, 3]

// Objects deduplicated by `id`
const users = [
  { id: 1, n: "A" },
  { id: 1, n: "A" },
  { id: 2, n: "B" },
];
const uniqueUsers = [...new Map(users.map((u) => [u.id, u])).values()];
```

- **Interview Follow-up:** Always clarify whether "duplicate" means primitive value equality, reference identity, or matching a specific business key.

---

# 2. Intermediate JavaScript Interview Questions

