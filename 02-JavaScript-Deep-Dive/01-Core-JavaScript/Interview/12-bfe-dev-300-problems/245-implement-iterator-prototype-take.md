# Implement Iterator.prototype.take()

### 245. Implement `Iterator.prototype.take()`

Lazily yields up to `limit` values from an iterator, then completes.

```javascript
function iteratorTake(iterator, limit) {
  let count = 0;
  const max = Math.max(0, Number(limit) || 0);

  return {
    next() {
      if (count >= max) {
        // Close underlying iterator if possible
        if (typeof iterator.return === 'function') {
          iterator.return();
        }
        return { done: true, value: undefined };
      }

      const step = iterator.next();
      if (step.done) {
        return { done: true, value: undefined };
      }

      count++;
      return { done: false, value: step.value };
    },
    [Symbol.iterator]() {
      return this;
    }
  };
}

```

---

