# Implement Iterator.prototype.reduce()

### 248. Implement `Iterator.prototype.reduce()`

Eagerly folds all values produced by an iterator into a single accumulated result.

```javascript
function iteratorReduce(iterator, reducer, initialValue) {
  let accumulator = initialValue;
  let hasAccumulator = arguments.length >= 3;

  let step = iterator.next();
  while (!step.done) {
    if (!hasAccumulator) {
      accumulator = step.value;
      hasAccumulator = true;
    } else {
      accumulator = reducer(accumulator, step.value);
    }
    step = iterator.next();
  }

  if (!hasAccumulator) {
    throw new TypeError('Reduce of empty iterator with no initial value');
  }

  return accumulator;
}

```

---

