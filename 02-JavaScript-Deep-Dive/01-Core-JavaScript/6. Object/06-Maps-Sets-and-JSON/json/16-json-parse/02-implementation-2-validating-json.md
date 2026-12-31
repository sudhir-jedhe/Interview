# Implementation 2: Validating JSON

#### **Implementation 2: Validating JSON**

```javascript
function parseJSON(str) {
  if (!str || str.trim() === "") return null;

  try {
    return JSON.parse(str); // Use native JSON.parse
  } catch {
    return null; // Return null for invalid JSON strings
  }
}

console.log(parseJSON('{"name":"John"}')); // Output: { name: 'John' }
console.log(parseJSON("[1,2,3]")); // Output: [1, 2, 3]
console.log(parseJSON("")); // Output: null
```

#### **Explanation:**

- The custom function checks for valid JSON syntax and handles invalid cases gracefully.

---

By using `JSON.parse` effectively, you can parse, transform, and validate JSON data in various scenarios tailored to your application's needs.
