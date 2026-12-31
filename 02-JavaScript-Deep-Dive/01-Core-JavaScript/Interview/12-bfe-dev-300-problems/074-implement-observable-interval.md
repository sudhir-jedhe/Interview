# Implement Observable.interval()

### 74. Implement `Observable.interval()`

```javascript
Observable.interval = function (period) {
  return new Observable((subscriber) => {
    let count = 0;
    const intervalId = setInterval(() => {
      subscriber.next(count++);
    }, period);

    return {
      unsubscribe: () => clearInterval(intervalId),
    };
  });
};

```

---

