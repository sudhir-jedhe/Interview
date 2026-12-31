# Why does Promise.all fail fast?

## **34. Why does Promise.all fail fast?**

`Promise.all()` rejects when one of its input Promises rejects.

```javascript
const result = await Promise.all([
  Promise.resolve("A"),
  Promise.reject("Failed"),
  Promise.resolve("C"),
]);
```

The aggregate Promise rejects with the first rejection it observes.

It is useful when all operations are required for success.

Important: It does not automatically cancel the remaining operations.

