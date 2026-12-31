# Implement AsyncIterator.prototype.forEach()

### 260. Implement `AsyncIterator.prototype.forEach()`

Consumes an async iterator sequentially, running a callback function for each yielded value.

```javascript
async function asyncIteratorForEach(asyncIterator, callback) {
  let index = 0;
  let step = await asyncIterator.next();

  while (!step.done) {
    await callback(step.value, index++);
    step = await asyncIterator.next();
  }
}

```

