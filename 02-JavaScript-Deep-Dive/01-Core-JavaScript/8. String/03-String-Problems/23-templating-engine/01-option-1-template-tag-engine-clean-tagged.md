# Option 1: Template Tag Engine (Clean Tagged Literals)

### Option 1: Template Tag Engine (Clean Tagged Literals)

If you want to use native tagged template literals where keys/paths are passed as expressions:

```javascript
/**
 * Tagged template engine that supports path substitution and function conditionals.
 */
function template(strings, ...keys) {
  return (data) => {
    let result = "";

    for (let i = 0; i < strings.length; i++) {
      result += strings[i];

      if (i < keys.length) {
        const key = keys[i];

        if (typeof key === "function") {
          // Conditional or dynamic logic function
          const val = key(data);
          result += val != null ? val : "";
        } else if (typeof key === "string") {
          // Resolve dot-notation path like "user.name"
          const val = key.split(".").reduce((obj, k) => obj?.[k], data);
          result += val != null ? val : "";
        }
      }
    }

    return result;
  };
}

// --- Example Usage ---

const greetingTemplate = template`
  <h1>Hello, ${"user.name"}!</h1>
  <p>You are ${"user.age"} years old.</p>
  ${(d) => (d.user.age >= 18 ? "<p>Status: Adult</p>" : "<p>Status: Minor</p>")}
`;

// Render with different data stores:
console.log(greetingTemplate({ user: { name: "Alice", age: 25 } }));
// Output:
// <h1>Hello, Alice!</h1>
// <p>You are 25 years old.</p>
// <p>Status: Adult</p>

console.log(greetingTemplate({ user: { name: "Bob", age: 15 } }));
// Output:
// <h1>Hello, Bob!</h1>
// <p>You are 15 years old.</p>
// <p>Status: Minor</p>

```

---

