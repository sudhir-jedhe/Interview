# Implement Iterator.prototype.forEach()

### 250. Implement `Iterator.prototype.forEach()`

Consumes an iterator eagerly, invoking a callback function for each yielded value.

```javascript
function iteratorForEach(iterator, callback) {
  let index = 0;
  let step = iterator.next();

  while (!step.done) {
    callback(step.value, index++);
    step = iterator.next();
  }
}

```

