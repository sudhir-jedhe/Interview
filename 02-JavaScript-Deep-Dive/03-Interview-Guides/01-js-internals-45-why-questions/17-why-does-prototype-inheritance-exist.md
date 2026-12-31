# Why does prototype inheritance exist?

## **17. Why does prototype inheritance exist?**

Prototype inheritance allows objects to reuse properties and methods from other objects.

```javascript
const animal = {
  eat() {
    console.log("Eating");
  },
};

const dog = Object.create(animal);

dog.bark = function () {
  console.log("Barking");
};

dog.eat(); // Eating
dog.bark(); // Barking
```

Instead of copying methods into every object, JavaScript can look up properties through the prototype chain.

This supports code reuse and delegation.

