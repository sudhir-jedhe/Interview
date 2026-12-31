# Observable Fromevent

**73. `Observable.fromEvent()**`

```javascript
Observable.fromEvent = function (node, event) {
  return new Observable((sub) => {
    const handler = (e) => sub.next(e);
    node.addEventListener(event, handler);
    return () => node.removeEventListener(event, handler);
  });
};
```

