# Immutable State Update for a Nested Object

```js
function updateAddress(setUser, city) {
  setUser((prev) => ({
    ...prev,
    address: { ...prev.address, city },
  }));
}
```
