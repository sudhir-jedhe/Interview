# Implement Iterator.prototype.toArray()

### 249. Implement `Iterator.prototype.toArray()`

Consumes an iterator completely and collects all yielded elements into a standard JavaScript array.

```javascript
function iteratorToArray(iterator) {
  const result = [];
  let step = iterator.next();

  while (!step.done) {
    result.push(step.value);
    step = iterator.next();
  }

  return result;
}

```

---

