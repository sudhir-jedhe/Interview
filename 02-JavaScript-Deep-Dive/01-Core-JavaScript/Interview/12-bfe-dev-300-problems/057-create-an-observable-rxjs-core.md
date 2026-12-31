# Create an Observable (RxJS Core)

### 57. Create an Observable (RxJS Core)

```javascript
class Observable {
  constructor(setup) {
    this._setup = setup;
  }

  subscribe(subscriber) {
    const observer = typeof subscriber === 'function'
      ? { next: subscriber, error: () => {}, complete: () => {} }
      : {
          next: (val) => subscriber.next && subscriber.next(val),
          error: (err) => subscriber.error && subscriber.error(err),
          complete: () => subscriber.complete && subscriber.complete()
        };

    let isUnsubscribed = false;

    const subscription = {
      unsubscribe: () => {
        isUnsubscribed = true;
      }
    };

    const safeObserver = {
      next: (val) => {
        if (!isUnsubscribed) observer.next(val);
      },
      error: (err) => {
        if (!isUnsubscribed) {
          isUnsubscribed = true;
          observer.error(err);
        }
      },
      complete: () => {
        if (!isUnsubscribed) {
          isUnsubscribed = true;
          observer.complete();
        }
      }
    };

    this._setup(safeObserver);
    return subscription;
  }
}

```

---

