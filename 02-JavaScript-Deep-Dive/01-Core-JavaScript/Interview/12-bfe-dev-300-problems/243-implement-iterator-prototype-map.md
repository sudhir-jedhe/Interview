# Implement Iterator.prototype.map()

### 243. Implement `Iterator.prototype.map()`

Lazily yields transformed values produced by applying a mapper function to each item from the source iterator.

```javascript
function iteratorMap(iterator, mapFn) {
  return {
    next() {
      const step = iterator.next();
      if (step.done) {
        return { done: true, value: undefined };
      }
      return { done: false, value: mapFn(step.value) };
    },
    [Symbol.iterator]() {
      return this;
    }
  };
}

```

---

