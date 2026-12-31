# Implement Observable.fromEvent()

### 73. Implement `Observable.fromEvent()`

```javascript
Observable.fromEvent = function (element, eventName, capture = false) {
  return new Observable((subscriber) => {
    const handler = (event) => subscriber.next(event);
    element.addEventListener(eventName, handler, capture);

    return {
      unsubscribe: () => {
        element.removeEventListener(eventName, handler, capture);
      },
    };
  });
};

```

---

