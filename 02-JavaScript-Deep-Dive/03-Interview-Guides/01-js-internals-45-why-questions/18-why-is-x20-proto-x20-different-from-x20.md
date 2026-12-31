# Why is __proto__ different from prototype?

## **18. Why is **`__proto__`** different from **`prototype`**?**

They serve different purposes.

| `prototype`                                | `__proto__`                                  |
| ------------------------------------------ | -------------------------------------------- |
| Property on constructor functions          | Legacy accessor for an object's prototype    |
| Used when creating objects with `new`      | Reads or sets an object's prototype          |
| Exists on ordinary constructible functions | Usually inherited through `Object.prototype` |

Example:

```javascript
function User() {}

const user = new User();

console.log(User.prototype === Object.getPrototypeOf(user));
// true
```

Important:

- `User.prototype` is the object used as the prototype for instances created by `new User()`.
- `Object.getPrototypeOf(user)` returns the actual prototype of `user`.
- Prefer `Object.getPrototypeOf()` over `__proto__`.

