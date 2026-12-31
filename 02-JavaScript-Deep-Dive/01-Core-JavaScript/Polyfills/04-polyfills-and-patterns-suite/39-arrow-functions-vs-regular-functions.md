# Arrow Functions vs Regular Functions

### 6. **Arrow Functions vs Regular Functions**

Arrow functions are a shorter syntax for writing functions, and they do not have their own `this`. Instead, they inherit `this` from their enclosing context.

#### Example

```javascript
// Regular function
function greet() {
  console.log(this);  // `this` refers to the global object or undefined in strict mode
}

// Arrow function
const greetArrow = () => {
  console.log(this);  // `this` refers to the enclosing context
};
```

---

