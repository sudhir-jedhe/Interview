# Implement AsyncIterator.from()

### 242. Implement `AsyncIterator.from()`

Converts an async iterable, regular iterable, or iterator-like object into a standardized async iterator.

```javascript
function asyncIteratorFrom(input) {
  if (input === null || typeof input !== 'object') {
    throw new TypeError('AsyncIterator.from requires an object or iterable');
  }

  if (typeof input[Symbol.asyncIterator] === 'function') {
    const iterator = input[Symbol.asyncIterator]();
    return {
      next() {
        return iterator.next();
      },
      [Symbol.asyncIterator]() {
        return this;
      }
    };
  }

  if (typeof input[Symbol.iterator] === 'function') {
    const iterator = input[Symbol.iterator]();
    return {
      async next() {
        return iterator.next();
      },
      [Symbol.asyncIterator]() {
        return this;
      }
    };
  }

  if (typeof input.next === 'function') {
    return {
      async next() {
        return input.next();
      },
      [Symbol.asyncIterator]() {
        return this;
      }
    };
  }

  throw new TypeError('Object is not async-iterable or iterator-like');
}

```

---

