# Observable Interval

**72. `Observable.interval()**`

```javascript
Observable.interval = function (period) {
  return new Observable((sub) => {
    let c = 0;
    const id = setInterval(() => sub.next(c++), period);
    return () => clearInterval(id);
  });
};
```

