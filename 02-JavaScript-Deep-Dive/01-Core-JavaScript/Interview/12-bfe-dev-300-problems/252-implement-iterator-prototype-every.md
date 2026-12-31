# Implement Iterator.prototype.every()

### 252. Implement `Iterator.prototype.every()`

Tests whether all elements produced by an iterator satisfy the predicate function. Halts execution early on the first failing element.

```javascript
function iteratorEvery(iterator, predicate) {
  let step = iterator.next();
  let index = 0;

  while (!step.done) {
    if (!predicate(step.value, index++)) {
      if (typeof iterator.return === 'function') {
        iterator.return();
      }
      return false;
    }
    step = iterator.next();
  }

  return true;
}

```

---

