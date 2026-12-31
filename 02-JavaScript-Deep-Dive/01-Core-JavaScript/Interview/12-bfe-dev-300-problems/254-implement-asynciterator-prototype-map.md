# Implement AsyncIterator.prototype.map()

### 254. Implement `AsyncIterator.prototype.map()`

Lazily applies an async/sync transformation function to each element yielded by an async iterator.

```javascript
function asyncIteratorMap(asyncIterator, mapFn) {
  return {
    async next() {
      const step = await asyncIterator.next();
      if (step.done) {
        return { done: true, value: undefined };
      }
      const mappedValue = await mapFn(step.value);
      return { done: false, value: mappedValue };
    },
    [Symbol.asyncIterator]() {
      return this;
    }
  };
}

```

---

