# Why is __proto__ different from prototype?

#### 18. Why is `__proto__` different from `prototype`?

* **`prototype`**: A property present on constructor functions that defines the properties and methods that will be inherited by instances created using the `new` keyword.
* **`__proto__`**: An internal accessor property on instances that points directly to the prototype object from which that instance inherited.

```javascript
function User(name) {
  this.name = name;
}

const userObj = new User('Kishori');

// userObj.__proto__ points directly to User.prototype!
console.log(userObj.__proto__ === User.prototype); // true

```

---

### Data Structures, Arrays & Memory

