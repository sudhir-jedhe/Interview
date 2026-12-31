# Implement AsyncIterator.prototype.toArray()

### 258. Implement `AsyncIterator.prototype.toArray()`

Consumes an async iterator and collects all resolved values into an array.

```javascript
async function asyncIteratorToArray(asyncIterator) {
  const result = [];
  let step = await asyncIterator.next();

  while (!step.done) {
    result.push(step.value);
    step = await asyncIterator.next();
  }

  return result;
}

```

---

