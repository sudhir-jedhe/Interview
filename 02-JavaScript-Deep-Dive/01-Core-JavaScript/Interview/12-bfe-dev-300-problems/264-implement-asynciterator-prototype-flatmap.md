# Implement AsyncIterator.prototype.flatMap()

### 264. Implement `AsyncIterator.prototype.flatMap()`

Lazily maps each element of an async iterator to an iterable or async iterable, yielding values from each sequence sequentially.

```javascript
function asyncIteratorFlatMap(asyncIterator, mapper) {
  let currentInner = null;

  return {
    async next() {
      while (true) {
        if (currentInner) {
          const innerStep = await currentInner.next();
          if (!innerStep.done) {
            return { done: false, value: innerStep.value };
          }
          currentInner = null;
        }

        const outerStep = await asyncIterator.next();
        if (outerStep.done) {
          return { done: true, value: undefined };
        }

        const mapped = await mapper(outerStep.value);
        if (mapped[Symbol.asyncIterator]) {
          currentInner = mapped[Symbol.asyncIterator]();
        } else if (mapped[Symbol.iterator]) {
          currentInner = mapped[Symbol.iterator]();
        } else {
          currentInner = mapped;
        }
      }
    },
    [Symbol.asyncIterator]() {
      return this;
    }
  };
}

```

---

