# Implement AsyncIterator.prototype.take()

### 256. Implement `AsyncIterator.prototype.take()`

Lazily yields up to `limit` values from an async iterator and closes the underlying stream.

```javascript
function asyncIteratorTake(asyncIterator, limit) {
  let count = 0;
  const max = Math.max(0, Number(limit) || 0);

  return {
    async next() {
      if (count >= max) {
        if (typeof asyncIterator.return === 'function') {
          await asyncIterator.return();
        }
        return { done: true, value: undefined };
      }

      const step = await asyncIterator.next();
      if (step.done) {
        return { done: true, value: undefined };
      }

      count++;
      return { done: false, value: step.value };
    },
    [Symbol.asyncIterator]() {
      return this;
    }
  };
}

```

---

