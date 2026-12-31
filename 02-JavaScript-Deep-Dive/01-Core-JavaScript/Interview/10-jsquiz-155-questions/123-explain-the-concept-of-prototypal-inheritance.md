# Explain the concept of prototypal inheritance.

### 4. **Explain the concept of prototypal inheritance.**

Prototypal inheritance means that objects can inherit properties and methods directly from other objects. JavaScript uses prototype chains for inheritance, where each object has a prototype, and that prototype may have its own prototype, forming a chain.

**Example:**

```javascript
function Animal(name) {
  this.name = name;
}
Animal.prototype.speak = function () {
  console.log(this.name + " makes a noise");
};

const dog = new Animal("Dog");
dog.speak(); // Dog makes a noise
```

---

