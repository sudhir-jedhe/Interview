# Counter Object

**148. Counter Object**

```javascript
function createCounter() {
  let count = 0;
  return {
    get count() {
      return count++;
    },
    set count(_) {},
  };
}
```

