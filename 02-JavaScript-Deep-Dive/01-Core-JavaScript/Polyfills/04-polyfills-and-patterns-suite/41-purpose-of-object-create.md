# Purpose of Object.create()

### 8. **Purpose of `Object.create()`**

`Object.create()` creates a new object with a specified prototype object.

#### Example

```javascript
const person = {
  greet() {
    console.log(`Hello, ${this.name}`);
  }
};

const student = Object.create(person);
student.name = "John";
student.greet(); // Hello, John
```

Here, `student` inherits from `person` but can have its own properties.

---

