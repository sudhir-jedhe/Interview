# Implement Iterator.prototype.drop()

### 246. Implement `Iterator.prototype.drop()`

Skips the first `count` values produced by the iterator and yields the remainder.

```javascript
function iteratorDrop(iterator, count) {
  let dropped = 0;
  const target = Math.max(0, Number(count) || 0);

  return {
    next() {
      while (dropped < target) {
        const step = iterator.next();
        if (step.done) {
          return { done: true, value: undefined };
        }
        dropped++;
      }
      return iterator.next();
    },
    [Symbol.iterator]() {
      return this;
    }
  };
}

```

---

