# Can you elucidate the purposes of Function.call and Function.apply, along with their notab

### 11. **Can you elucidate the purposes of `Function.call` and `Function.apply`, along with their notable differences?**

Both methods allow a function to be called with a specific `this` context:

- **`call()`**: Invokes a function with a given `this` value and arguments passed individually.
- **`apply()`**: Invokes a function with a given `this` value and arguments passed as an array.

**Example:**

```javascript
function greet(name) {
  console.log(`Hello, ${name}`);
}

greet.call(null, "Alice"); // Hello, Alice
greet.apply(null, ["Alice"]); // Hello, Alice
```

---

