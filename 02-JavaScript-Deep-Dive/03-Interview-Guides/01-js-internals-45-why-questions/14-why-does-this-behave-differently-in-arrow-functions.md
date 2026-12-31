# Why does this behave differently in arrow functions?

## **14. Why does this behave differently in arrow functions?**

Normal functions determine `this` based on how they are called.

Arrow functions inherit `this` lexically from their surrounding scope.

```javascript
const user = {
  name: "React",

  normalFunction() {
    console.log(this.name);
  },

  arrowFunction: () => {
    console.log(this.name);
  },
};

user.normalFunction(); // React
user.arrowFunction(); // Usually undefined in a module
```

Arrow functions don't have their own `this`, `arguments`, or `prototype` property.

Use arrow functions for callbacks that should preserve surrounding `this`.

