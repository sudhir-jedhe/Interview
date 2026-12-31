# Can you provide an illustration of how ES6 has altered the approach to working with this i

### 3. **Can you provide an illustration of how ES6 has altered the approach to working with `this` in JavaScript?**

In ES6, **arrow functions** change the way `this` is handled. Instead of binding `this` to the function itself, arrow functions inherit the `this` value from the enclosing lexical context.

**Example:**

```javascript
// Before ES6
function MyClass() {
  this.value = 42;
  setTimeout(function () {
    console.log(this.value); // 'this' refers to the global object, not MyClass
  }, 1000);
}

// ES6 arrow function
function MyClass() {
  this.value = 42;
  setTimeout(() => {
    console.log(this.value); // 'this' refers to MyClass, as arrow function uses lexical scoping
  }, 1000);
}
```

---

