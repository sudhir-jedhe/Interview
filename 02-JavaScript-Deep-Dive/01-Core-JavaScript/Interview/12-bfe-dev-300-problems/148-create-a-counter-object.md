# Create a Counter Object

### 148. Create a Counter Object

Creates an incrementing/decrementing counter object with chained operations.

```javascript
function createCounter(initialValue = 0) {
  let count = initialValue;

  return {
    get count() {
      return count++;
    }
  };
}

```

---

