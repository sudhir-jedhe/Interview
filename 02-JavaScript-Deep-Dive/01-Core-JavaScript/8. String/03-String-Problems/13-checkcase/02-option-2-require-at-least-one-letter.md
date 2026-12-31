# Option 2: Require at least ONE Letter (Handling Numbers/Symbols)

### Option 2: Require at least ONE Letter (Handling Numbers/Symbols)

If you want to ensure the string contains **at least one actual letter** (so that `"123!"` isn't considered "all uppercase"), combine the check with a letter test:

```javascript
function isStrictlyUppercase(str) {
  // Must contain at least one letter and have no lowercase letters
  const hasLetters = /[a-zA-Z]/.test(str);
  return hasLetters && str === str.toUpperCase();
}

function isStrictlyLowercase(str) {
  // Must contain at least one letter and have no uppercase letters
  const hasLetters = /[a-zA-Z]/.test(str);
  return hasLetters && str === str.toLowerCase();
}

console.log(isStrictlyUppercase("HELLO 123")); // true
console.log(isStrictlyUppercase("123!"));      // false (no letters)

```

---

