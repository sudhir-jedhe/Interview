# Prototype and Prototype Inheritance

### 13. **Prototype and Prototype Inheritance**

JavaScript uses prototypes to enable inheritance. Every object has a prototype from which it can inherit properties and methods.

#### Example

```javascript
function Person(name) {
  this.name = name;
}

Person.prototype.greet = function() {
  console.log(`Hello, ${this.name}`);
};

const alice = new Person('Alice');
alice.greet(); // Output: Hello, Alice
```

In this example, `Person`'s prototype has the `greet` method, which is inherited by instances like `alice`.

---

