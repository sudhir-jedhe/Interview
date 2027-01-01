# What is the difference between exports and module.exports?

### 22. What is the difference between `exports` and `module.exports`?

`module.exports` is the actual object exported by CommonJS. `exports` is merely an initial reference pointing to `module.exports`. If you reassign `exports = ...`, you sever that link and export nothing.

```javascript
// math.js

// CORRECT: Adding properties to the existing object
exports.add = (a, b) => a + b;

// WRONG: Severs reference to module.exports
// exports = function(a, b) { return a + b; };

// CORRECT: Replacing the entire export target
module.exports = class Calculator {
  multiply(a, b) { return a * b; }
};

```

---

