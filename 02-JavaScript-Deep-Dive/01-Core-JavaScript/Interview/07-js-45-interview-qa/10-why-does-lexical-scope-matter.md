# Why does lexical scope matter?

#### 10. Why does lexical scope matter?

Lexical scope means that **variable resolution is determined statically by the physical location of variables and blocks within the source code at author time**, not dynamically by where functions are invoked at runtime.

This guarantees predictability—you can visually trace which variables are accessible to a function simply by looking at the code structure.

```javascript
const val = 'Global';

function foo() {
  console.log(val); // Always references 'Global' because of where foo was DECLARED
}

function bar() {
  const val = 'Local Bar';
  foo(); // Invoked here, but uses lexical scope resolution!
}

bar(); // Output: "Global"

```

---

