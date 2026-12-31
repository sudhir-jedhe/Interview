# Observable From

**70. `Observable.from()**`

```javascript
Observable.from = function (input) {
  if (input instanceof Observable) return input;
  return new Observable((sub) => {
    if (input && typeof input.then === "function") {
      input.then(
        (v) => {
          sub.next(v);
          sub.complete();
        },
        (e) => sub.error(e),
      );
      return;
    }
    for (const item of Array.from(input)) sub.next(item);
    sub.complete();
  });
};
```

---

