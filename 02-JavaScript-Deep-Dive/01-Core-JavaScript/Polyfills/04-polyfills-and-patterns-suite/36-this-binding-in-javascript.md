# this Binding in JavaScript

### 3. **`this` Binding in JavaScript**

In JavaScript, `this` refers to the object that owns the method being executed. However, `this` is dynamically determined at runtime based on how the function is called.

#### Example

```javascript
const person = {
  name: "Alice",
  greet: function() {
    console.log(`Hello, ${this.name}`);
  }
};

person.greet(); // Hello, Alice

const greetFn = person.greet;
greetFn(); // Hello, undefined (since `this` now refers to the global object)
```

To explicitly bind `this` to a specific object, you can use `bind`, `call`, or `apply`:

```javascript
const greetBound = person.greet.bind(person);
greetBound(); // Hello, Alice
```

---

