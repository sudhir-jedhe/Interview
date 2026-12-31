# Implement Iterator.prototype.some()

### 251. Implement `Iterator.prototype.some()`

Tests whether at least one element in an iterator passes the predicate function. Consumes the iterator eagerly only until a matching element is found.

```javascript
function iteratorSome(iterator, predicate) {
  let step = iterator.next();
  let index = 0;

  while (!step.done) {
    if (predicate(step.value, index++)) {
      if (typeof iterator.return === 'function') {
        iterator.return();
      }
      return true;
    }
    step = iterator.next();
  }

  return false;
}

```

---

