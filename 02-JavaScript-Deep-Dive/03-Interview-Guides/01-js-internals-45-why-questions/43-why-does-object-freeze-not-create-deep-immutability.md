# Why does Object.freeze not create deep immutability?

## **43. Why does Object.freeze not create deep immutability?**

`Object.freeze()` freezes only the immediate object's properties.

Nested objects can still be mutated.

```javascript
const user = Object.freeze({
  name: "React",
  address: {
    city: "Pune",
  },
});

user.address.city = "Mumbai";

console.log(user.address.city); // Mumbai
```

The outer object is frozen, but its nested address object is not.

For nested immutable data, use:

- Immutable update patterns.
- Recursive freezing where appropriate.
- Immutable data libraries.
- Controlled state updates.

