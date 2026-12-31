# Why can destructuring create undefined errors?

## **38. Why can destructuring create undefined errors?**

Destructuring expects the source value to have the required structure.

```javascript
const { name } = undefined;
```

This throws a TypeError.

Default values help:

```javascript
const { name } = user || {};
```

For nested structures:

```javascript
const { address: { city = "Unknown" } = {} } = user || {};
```

However, API responses should ideally be validated at runtime rather than relying only on destructuring defaults.

