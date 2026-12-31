# Implement String.prototype.repeat()

### 203. Implement `String.prototype.repeat()`

Constructs and returns a new string containing the specified number of copies of the string concatenated together.

```javascript
String.prototype.myRepeat = function (count) {
  if (this === null || this === undefined) {
    throw new TypeError('Cannot call String.prototype.repeat on null or undefined');
  }

  const str = String(this);
  let n = Number(count) || 0;

  if (n < 0 || n === Infinity) {
    throw new RangeError('Invalid count value');
  }

  n = Math.floor(n);
  if (str.length === 0 || n === 0) return '';

  let result = '';
  let pattern = str;

  // Fast exponentiation by doubling
  while (n > 0) {
    if (n % 2 === 1) {
      result += pattern;
    }
    if (n > 1) {
      pattern += pattern;
    }
    n = Math.floor(n / 2);
  }

  return result;
};

```

---

