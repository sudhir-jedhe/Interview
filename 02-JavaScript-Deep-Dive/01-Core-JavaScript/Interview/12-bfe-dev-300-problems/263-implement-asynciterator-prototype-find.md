# Implement AsyncIterator.prototype.find()

### 263. Implement `AsyncIterator.prototype.find()`

Returns the first element produced by an async iterator that satisfies the testing function, or `undefined` if none matches.

```javascript
async function asyncIteratorFind(asyncIterator, predicate) {
  let index = 0;
  let step = await asyncIterator.next();

  while (!step.done) {
    if (await predicate(step.value, index++)) {
      if (typeof asyncIterator.return === 'function') {
        await asyncIterator.return();
      }
      return step.value;
    }
    step = await asyncIterator.next();
  }

  return undefined;
}

```

---

