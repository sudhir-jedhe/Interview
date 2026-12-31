# Arrow Functions as Constructors (10.33.22 PM.png)

### 1. Arrow Functions as Constructors (`10.33.22 PM.png`)

```javascript
const Person = () => {
  this.name = 'JS';
  return this;
};

const person = new Person();
console.log(person.name);

```

* **Explanation:** Arrow functions do not have their own `this` binding, prototype object (`Person.prototype` is `undefined`), or internal `[[Construct]]` method. They cannot be used with the `new` operator.
* **Output:** `TypeError: Person is not a constructor`

---

