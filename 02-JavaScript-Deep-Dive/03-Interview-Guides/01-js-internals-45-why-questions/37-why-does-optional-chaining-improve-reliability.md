# Why does optional chaining improve reliability?

## **37. Why does optional chaining improve reliability?**

Optional chaining safely accesses properties when an intermediate value might be `null` or `undefined`.

Without it:

```javascript
const city = user && user.address && user.address.city;
```

With it:

```javascript
const city = user?.address?.city;
```

It prevents a TypeError caused by accessing a property on `null` or `undefined`.

Important: It doesn't validate whether the returned value is meaningful.

