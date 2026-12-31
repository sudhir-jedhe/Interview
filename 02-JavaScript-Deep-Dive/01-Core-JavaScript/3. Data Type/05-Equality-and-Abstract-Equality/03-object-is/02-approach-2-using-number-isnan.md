# Approach 2: Using Number.isNaN()

### **Approach 2: Using Number.isNaN()**

Correct

```javascript
function is(a, b) {
  if (Number.isNaN(a) && Number.isNaN(b)) {
    return true;
  }

  if (a === 0 && b === 0 && 1 / a !== 1 / b) {
    return false;
  }

  return a === b;
}
```

This is also correct.

`Number.isNaN()` does not convert values before checking.

```javascript
Number.isNaN(NaN);    // true
Number.isNaN("NaN");  // false
Number.isNaN(undefined); // false
```

