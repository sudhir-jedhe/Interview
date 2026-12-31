# Observable Subject

**71. Observable `Subject**`

```javascript
class Subject extends Observable {
  constructor() {
    super((sub) => {
      this.subs.add(sub);
      return () => this.subs.delete(sub);
    });
    this.subs = new Set();
  }
  next(v) {
    this.subs.forEach((s) => s.next(v));
  }
  error(e) {
    this.subs.forEach((s) => s.error(e));
    this.subs.clear();
  }
  complete() {
    this.subs.forEach((s) => s.complete());
    this.subs.clear();
  }
}
```

