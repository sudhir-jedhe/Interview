# RegExp.escape()

### 4. `RegExp.escape()`

*Escapes all special regex syntax characters (`[`, `]`, `(`, `)`, `*`, `+`, `?`, `.`, `^`, `$`, `\`, `|`) so a string can safely be passed as a literal pattern to `new RegExp()`.*

```javascript
// Example 1: Escape user input containing special characters
const userInput = "Price ($5.00)";
const escaped = RegExp.escape(userInput);
console.log(escaped); 
// Output: "Price\ \(\$5\.00\)"

// Example 2: Create a safe dynamic RegExp from plain text
const tag = "[IMPORTANT]";
const safeRegex = new RegExp(RegExp.escape(tag), "g");
console.log("[IMPORTANT] Notice".replace(safeRegex, "ALERT")); 
// Output: "ALERT Notice"

// Example 3: Escape special characters for string literal matching
const domain = "example.com";
const domainRegex = new RegExp(`^${RegExp.escape(domain)}$`);
console.log(domainRegex.test("example.com")); 
// Output: true

```

---

