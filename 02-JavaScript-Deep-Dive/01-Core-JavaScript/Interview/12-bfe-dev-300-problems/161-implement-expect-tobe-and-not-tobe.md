# Implement expect() (toBe() and not.toBe())

### 161. Implement `expect()` (`toBe()` and `not.toBe()`)

```javascript
function myExpect(input) {
  return {
    toBe(expected) {
      const isMatch = Object.is(input, expected);
      if (!isMatch) {
        throw new Error(`Expected ${JSON.stringify(expected)}, received ${JSON.stringify(input)}`);
      }
      return true;
    },
    not: {
      toBe(expected) {
        const isMatch = Object.is(input, expected);
        if (isMatch) {
          throw new Error(`Expected not ${JSON.stringify(expected)}, received ${JSON.stringify(input)}`);
        }
        return true;
      }
    }
  };
}

```

---

