# Why does Object.freeze not create deep immutability?

#### 43. Why does `Object.freeze` not create deep immutability?

`Object.freeze()` performs a **shallow freeze**. It prevents adding, deleting, or mutating top-level primitive properties of an object, but nested objects or arrays remain mutable.

```javascript
const user = Object.freeze({
  name: 'Arvind',
  details: { city: 'Pune' } // Nested object is NOT frozen!
});

user.name = 'New Name'; // Ignored in non-strict mode
user.details.city = 'Mumbai'; // Mutates successfully!

console.log(user.details.city); // Output: "Mumbai"

```

---

