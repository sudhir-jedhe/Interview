# Implement Iterator.prototype.flatMap()

### 247. Implement `Iterator.prototype.flatMap()`

Lazily maps each element to an iterable and yields items from each flattened sequence.

```javascript
function iteratorFlatMap(iterator, mapper) {
  let currentInner = null;

  return {
    next() {
      while (true) {
        if (currentInner) {
          const innerStep = currentInner.next();
          if (!innerStep.done) {
            return { done: false, value: innerStep.value };
          }
          currentInner = null;
        }

        const outerStep = iterator.next();
        if (outerStep.done) {
          return { done: true, value: undefined };
        }

        const mapped = mapper(outerStep.value);
        currentInner = mapped[Symbol.iterator] ? mapped[Symbol.iterator]() : mapped;
      }
    },
    [Symbol.iterator]() {
      return this;
    }
  };
}

```

---

