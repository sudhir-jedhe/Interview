# Implement AsyncIterator.prototype.reduce()

### 259. Implement `AsyncIterator.prototype.reduce()`

Asynchronously folds all elements of an async iterator into a single accumulated value.

```javascript
async function asyncIteratorReduce(asyncIterator, reducer, initialValue) {
  let accumulator = initialValue;
  let hasAccumulator = arguments.length >= 3;

  let step = await asyncIterator.next();

  while (!step.done) {
    if (!hasAccumulator) {
      accumulator = step.value;
      hasAccumulator = true;
    } else {
      accumulator = await reducer(accumulator, step.value);
    }
    step = await asyncIterator.next();
  }

  if (!hasAccumulator) {
    throw new TypeError('Reduce of empty async iterator with no initial value');
  }

  return accumulator;
}

```

---

