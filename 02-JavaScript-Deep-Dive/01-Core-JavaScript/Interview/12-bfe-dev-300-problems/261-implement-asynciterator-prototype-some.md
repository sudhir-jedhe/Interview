# Implement AsyncIterator.prototype.some()

### 261. Implement `AsyncIterator.prototype.some()`

Eagerly consumes an async iterator until a value satisfies the async or sync predicate, closing the underlying iterator early.

```javascript
async function asyncIteratorSome(asyncIterator, predicate) {
  let index = 0;
  let step = await asyncIterator.next();

  while (!step.done) {
    if (await predicate(step.value, index++)) {
      if (typeof asyncIterator.return === 'function') {
        await asyncIterator.return();
      }
      return true;
    }
    step = await asyncIterator.next();
  }

  return false;
}

```

---

