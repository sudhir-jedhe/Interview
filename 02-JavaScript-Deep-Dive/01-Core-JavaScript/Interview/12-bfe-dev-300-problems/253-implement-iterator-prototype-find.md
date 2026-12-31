# Implement Iterator.prototype.find()

### 253. Implement `Iterator.prototype.find()`

Returns the first element produced by an iterator that satisfies the provided testing function, or `undefined` if no value matches.

```javascript
function iteratorFind(iterator, predicate) {
  let step = iterator.next();
  let index = 0;

  while (!step.done) {
    if (predicate(step.value, index++)) {
      if (typeof iterator.return === 'function') {
        iterator.return();
      }
      return step.value;
    }
    step = iterator.next();
  }

  return undefined;
}

```

---

