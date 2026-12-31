# Why can JSON.parse(JSON.stringify()) fail for cloning?

## **22. Why can JSON.parse(JSON.stringify()) fail for cloning?**

JSON only supports a limited set of data types.

```javascript
const original = {
  date: new Date(),
  value: undefined,
  fn: () => {},
  amount: NaN,
};

const cloned = JSON.parse(JSON.stringify(original));

console.log(cloned);
```

Problems:

| Value                       | JSON behavior              |
| --------------------------- | -------------------------- |
| `undefined` object property | Removed                    |
| Function                    | Removed                    |
| `NaN`                       | Converted to `null`        |
| Date                        | Converted to string        |
| Circular reference          | Throws error               |
| Map / Set                   | Not preserved as Map / Set |

For supported structured values, prefer:

```javascript
const cloned = structuredClone(original);
```

`structuredClone()` supports many built-in types and circular references, but not functions or arbitrary prototype behavior.

