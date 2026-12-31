# Implement AsyncIterator.prototype.drop()

### 257. Implement `AsyncIterator.prototype.drop()`

Skips the first `count` values emitted by an async iterator before yielding the rest.

```javascript
function asyncIteratorDrop(asyncIterator, count) {
  let dropped = 0;
  const target = Math.max(0, Number(count) || 0);

  return {
    async next() {
      while (dropped < target) {
        const step = await asyncIterator.next();
        if (step.done) {
          return { done: true, value: undefined };
        }
        dropped++;
      }
      return asyncIterator.next();
    },
    [Symbol.asyncIterator]() {
      return this;
    }
  };
}

```

---

