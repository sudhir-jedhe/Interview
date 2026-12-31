# Create a Counter with Increment, Decrement, and Reset

### 155. Create a Counter with Increment, Decrement, and Reset

```javascript
function createCounter(initialValue = 0) {
  let count = initialValue;

  return {
    get value() {
      return count;
    },
    incr() {
      return ++count;
    },
    decr() {
      return --count;
    },
    reset() {
      count = initialValue;
      return count;
    }
  };
}

```

---

