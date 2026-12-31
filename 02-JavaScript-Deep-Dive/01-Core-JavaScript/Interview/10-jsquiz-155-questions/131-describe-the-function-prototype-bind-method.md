# Describe the Function.prototype.bind method.

### 12. **Describe the `Function.prototype.bind` method.**

`bind()` creates a new function that, when called, has its `this` value set to the provided context, and allows for optional initial arguments.

**Example:**

```javascript
function greet(name) {
  console.log(`Hello, ${name}`);
}

const greetAlice = greet.bind(null, "Alice");
greetAlice(); // Hello, Alice
```

---

