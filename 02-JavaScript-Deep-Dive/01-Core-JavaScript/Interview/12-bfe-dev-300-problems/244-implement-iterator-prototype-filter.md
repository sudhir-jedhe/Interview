# Implement Iterator.prototype.filter()

### 244. Implement `Iterator.prototype.filter()`

Lazily yields only the values from the source iterator that satisfy the predicate.

```javascript
function iteratorFilter(iterator, predicate) {
  return {
    next() {
      let step = iterator.next();
      while (!step.done) {
        if (predicate(step.value)) {
          return { done: false, value: step.value };
        }
        step = iterator.next();
      }
      return { done: true, value: undefined };
    },
    [Symbol.iterator]() {
      return this;
    }
  };
}

```

---

