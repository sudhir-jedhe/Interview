# Why does deep cloning become difficult in JavaScript?

#### 21. Why does deep cloning become difficult in JavaScript?

Objects in JavaScript can contain complex data types such as circular references, non-serializable types (`Functions`, `Symbols`), specialized objects (`Date`, `RegExp`, `Map`, `Set`), or inherited prototype chains.

Creating a true deep copy requires traversing and duplicating nested structures without breaking internal object references or triggering infinite loops.

```javascript
const original = { a: 1 };
original.self = original; // Circular Reference!

// Naive deep clone attempts crash on circular references
try {
  JSON.parse(JSON.stringify(original));
} catch (e) {
  console.error(e.message); // TypeError: Converting circular structure to JSON
}

// Native modern deep cloning:
const cloned = structuredClone(original);
console.log(cloned.self === cloned); // true (Handles circular references cleanly)

```

---

