# Implement AsyncIterator.prototype.filter()

### 255. Implement `AsyncIterator.prototype.filter()`

Lazily yields elements from an async iterator that satisfy an async/sync predicate function.

```javascript
function asyncIteratorFilter(asyncIterator, predicate) {
  return {
    async next() {
      let step = await asyncIterator.next();

      while (!step.done) {
        const passed = await predicate(step.value);
        if (passed) {
          return { done: false, value: step.value };
        }
        step = await asyncIterator.next();
      }

      return { done: true, value: undefined };
    },
    [Symbol.asyncIterator]() {
      return this;
    }
  };
}

```

---

