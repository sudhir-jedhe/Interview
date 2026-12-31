# Implement Observable.prototype.transform (map)

### 72. Implement `Observable.prototype.transform` (`map`)

```javascript
Observable.prototype.map = function (transformFn) {
  return new Observable((subscriber) => {
    return this.subscribe({
      next: (val) => {
        try {
          subscriber.next(transformFn(val));
        } catch (err) {
          subscriber.error(err);
        }
      },
      error: (err) => subscriber.error(err),
      complete: () => subscriber.complete(),
    });
  });
};

```

---

