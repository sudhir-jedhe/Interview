# Solution 3: Regex Marker Tokenization

### Solution 3: Regex Marker Tokenization

```javascript
let formattedInput = input
  .replaceAll(/"\w+\.\w+"/g, (s) => s.replace(".", "{-}"))
  ...

```

* **Pros:** Easy to follow step-by-step logic.
* **Cons:**

1. **Brittle Regex:** `/"\w+\.\w+"/g` only matches word characters (`\w`). It fails on spaces, hyphens, numbers, or special symbols inside quotes (e.g., `'a."b-c.d e".f'`).
2. Multiple `.replaceAll()` passes create unnecessary string allocations ($O(N)$ memory overhead per replacement pass).

---

## 2. Production-Ready & Spec-Compliant Solution

Here is a clean, robust implementation using a **single-pass Regex Tokenizer** that handles:

* Quoted keys with arbitrary characters (dots, spaces, hyphens).
* Numeric keys creating arrays vs. string keys creating objects.
* Prototype Pollution security protection (`__proto__`, `constructor`, `prototype`).

```javascript
/**
 * Converts a dot-path string (supporting quoted keys) into a nested object or array.
 * 
 * @param {string} path - E.g. 'a."b.c".0.d'
 * @param {*} value - Target value to assign at the leaf
 * @returns {Object|Array}
 */
function stringToObject(path, value) {
  if (typeof path !== "string" || !path.trim()) {
    throw new TypeError("Invalid Input: Path must be a non-empty string");
  }

  // 1. Regex Tokenizer:
  // Group 1 ([^".]+): Matches unquoted keys
  // Group 2 ("([^"]+)"): Matches quoted keys containing dots/special chars
  const tokenizer = /"([^"]+)"|([^".]+)/g;
  const keys = [];
  let match;

  while ((match = tokenizer.exec(path)) !== null) {
    // Pick matched quoted content (group 1) or unquoted word (group 2)
    keys.push(match[1] !== undefined ? match[1] : match[2]);
  }

  if (keys.length === 0) {
    throw new TypeError("Invalid Input: No valid keys found");
  }

  // Determine root container (Array if first key is numeric, Object otherwise)
  const isNumericKey = (key) => /^\d+$/.test(key);
  const root = isNumericKey(keys[0]) ? [] : {};
  let current = root;

  // 2. Traversal & Nested Structure Creation
  for (let i = 0; i < keys.length; i++) {
    const key = keys[i];

    // Prototype Pollution Guard
    if (key === "__proto__" || key === "constructor" || key === "prototype") {
      continue;
    }

    // Leaf node: set the final value
    if (i === keys.length - 1) {
      current[key] = value;
    } else {
      // Lookahead to next key: create Array if numeric, Object if string
      const nextKey = keys[i + 1];
      if (current[key] === undefined) {
        current[key] = isNumericKey(nextKey) ? [] : {};
      }
      current = current[key];
    }
  }

  return root;
}

// --- Verification Tests ---

// 1. Basic Nested Objects
console.log(stringToObject("a.b.c", 42));
// Output: { a: { b: { c: 42 } } }

// 2. Quoted Keys with Dots
console.log(stringToObject('a."b.c".d', "hello"));
// Output: { a: { "b.c": { d: "hello" } } }

// 3. Array Index Support
console.log(stringToObject("users.0.name", "Prashant"));
// Output: { users: [ { name: "Prashant" } ] }

// 4. Root Array Index
console.log(stringToObject("0.items.1", "active"));
// Output: [ { items: [ <1 empty item>, "active" ] } ]

```

---

## Comparison Matrix

| Feature                        | Solution 1 (`reduce`) | Solution 2 (State Machine) | Solution 3 (Marker Replace) | Refactored Regex Solution     |
| ------------------------------ | --------------------- | -------------------------- | --------------------------- | ----------------------------- |
| **`'a."b.c".d'`**              | ❌ Fails               | ⚠️ Edge case bug            | ❌ Breaks on non-word chars  | ✅ **Passes**                  |
| **`'a.0.b'` (Array Creation)** | ✅ Passes              | ⚠️ Fails on empty string    | ✅ Passes                    | ✅ **Passes**                  |
| **Time Complexity**            | $\mathcal{O}(N)$      | $\mathcal{O}(N)$           | $\mathcal{O}(N)$ (3 passes) | **$\mathcal{O}(N)$ (1 pass)** |
| **Prototype Safety**           | ❌ No                  | ❌ No                       | ❌ No                        | ✅ **Guarded**                 |
