# Why can destructuring create undefined errors?

#### 38. Why can destructuring create undefined errors?

Destructuring assumes that the object or array being unpacked exists and is non-nullish. Attempting to destructure properties from `null` or `undefined` throws a `TypeError` before default fallback values can be evaluated.

```javascript
function printUser(user) {
  // Throws TypeError if 'user' argument is passed as null or undefined!
  const { name = 'Anonymous' } = user || {}; 
  console.log(name);
}

printUser(null); // Output: "Anonymous" (Safe with || {})

```

---

### Language Quirks, Coercion & Edge Cases

