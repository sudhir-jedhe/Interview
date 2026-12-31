# How Does "This" Work in Different Scenarios?

### 20. **How Does "This" Work in Different Scenarios?**

- **Global context**: `this` refers to the global object (in browsers, it’s the `window` object).
- **Object methods**: `this` refers to the object the method is a part of.
- **Classes**: In a class method, `this` refers to the instance of the class.
- **Arrow functions**: Arrow functions inherit `this` from the lexical scope.

#### Example

```javascript
// Global
console.log(this); // window or global

// Object
const obj = {
  name: 'Alice',
  greet: function() {
    console.log(this.name);
  }
};
obj.greet(); // 'Alice'

// Class
class Person {
  constructor(name) {
    this.name = name;
  }
  greet() {
    console.log(this.name);
  }
}
const person = new Person('Bob');
person.greet(); // 'Bob'
```

---

