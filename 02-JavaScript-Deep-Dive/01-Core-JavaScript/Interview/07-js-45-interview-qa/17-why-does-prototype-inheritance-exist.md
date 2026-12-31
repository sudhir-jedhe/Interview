# Why does prototype inheritance exist?

#### 17. Why does prototype inheritance exist?

JavaScript relies on **Prototypal Inheritance** to enable memory-efficient code reuse.

Instead of copying methods and properties to every new instance created by a constructor or class, instances share a reference link to a single common prototype object containing shared methods.

```javascript
function Animal(name) {
  this.name = name;
}

// Shared method allocated ONCE in memory on the prototype
Animal.prototype.makeSound = function() {
  console.log(`${this.name} makes a sound.`);
};

const a1 = new Animal('Dog');
const a2 = new Animal('Cat');

console.log(a1.makeSound === a2.makeSound); // true (Both share same function reference)

```

---

