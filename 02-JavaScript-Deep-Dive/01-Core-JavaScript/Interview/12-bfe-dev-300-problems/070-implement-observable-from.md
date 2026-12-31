# Implement Observable.from()

### 70. Implement `Observable.from()`

Converts an Array, Iterable, or Promise-like object into an Observable sequence.

```javascript
Observable.from = function (input) {
  if (input instanceof Observable) {
    return input;
  }

  // Handle Promises / Thenables
  if (input && typeof input.then === 'function') {
    return new Observable((subscriber) => {
      input
        .then((value) => {
          subscriber.next(value);
          subscriber.complete();
        })
        .catch((err) => {
          subscriber.error(err);
        });
    });
  }

  // Handle Iterables / Arrays / Strings
  if (input && typeof input[Symbol.iterator] === 'function') {
    return new Observable((subscriber) => {
      try {
        for (const item of input) {
          subscriber.next(item);
        }
        subscriber.complete();
      } catch (err) {
        subscriber.error(err);
      }
    });
  }

  throw new TypeError('Invalid argument provided to Observable.from');
};

```

