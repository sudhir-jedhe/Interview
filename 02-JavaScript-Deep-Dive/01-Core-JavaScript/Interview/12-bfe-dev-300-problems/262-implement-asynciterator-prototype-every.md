# Implement AsyncIterator.prototype.every()

### 262. Implement `AsyncIterator.prototype.every()`

Tests whether all values from an async iterator satisfy the predicate, halting early on the first failing value.

```javascript
async function asyncIteratorEvery(asyncIterator, predicate) {
  let index = 0;
  let step = await asyncIterator.next();

  while (!step.done) {
    if (!(await predicate(step.value, index++))) {
      if (typeof asyncIterator.return === 'function') {
        await asyncIterator.return();
      }
      return false;
    }
    step = await asyncIterator.next();
  }

  return true;
}

```

---

