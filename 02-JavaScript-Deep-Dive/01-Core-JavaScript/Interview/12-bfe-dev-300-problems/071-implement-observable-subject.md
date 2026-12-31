# Implement Observable.Subject

### 71. Implement `Observable.Subject`

Acts as both an Observable and an Observer, multicasting values to multiple registered subscribers.

```javascript
class Subject extends Observable {
  constructor() {
    super((subscriber) => {
      this.subscribers.push(subscriber);
      return {
        unsubscribe: () => {
          this.subscribers = this.subscribers.filter((s) => s !== subscriber);
        },
      };
    });
    this.subscribers = [];
  }

  next(value) {
    this.subscribers.forEach((subscriber) => {
      if (typeof subscriber.next === 'function') {
        subscriber.next(value);
      }
    });
  }

  error(err) {
    this.subscribers.forEach((subscriber) => {
      if (typeof subscriber.error === 'function') {
        subscriber.error(err);
      }
    });
  }

  complete() {
    this.subscribers.forEach((subscriber) => {
      if (typeof subscriber.complete === 'function') {
        subscriber.complete();
      }
    });
  }
}

```

---

