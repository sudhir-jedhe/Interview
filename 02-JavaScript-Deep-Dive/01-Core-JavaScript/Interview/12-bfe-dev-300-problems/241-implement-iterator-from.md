# Implement Iterator.from()

### 241. Implement `Iterator.from()`

Converts an iterable or iterator-like object into a standardized helper iterator.

```javascript
function iteratorFrom(input) {
  if (input === null || typeof input !== 'object') {
    throw new TypeError('Iterator.from requires an object or iterable');
  }

  // If already an iterable object with Symbol.iterator
  if (typeof input[Symbol.iterator] === 'function') {
    const iterator = input[Symbol.iterator]();
    return {
      next() {
        return iterator.next();
      },
      [Symbol.iterator]() {
        return this;
      }
    };
  }

  // If already an iterator-like object with a next method
  if (typeof input.next === 'function') {
    return {
      next() {
        return input.next();
      },
      [Symbol.iterator]() {
        return this;
      }
    };
  }

  throw new TypeError('Object is not iterable or iterator-like');
}

```

---

