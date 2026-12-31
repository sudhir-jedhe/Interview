# Create An Observable

**57. Create an `Observable**`

```javascript
class Observable {
  constructor(setup) {
    this._setup = setup;
  }
  subscribe(sub) {
    const obs = {
      unsub: false,
      next: (v) => {
        if (!obs.unsub) typeof sub === "function" ? sub(v) : sub?.next?.(v);
      },
      error: (e) => {
        if (!obs.unsub) {
          obs.unsubscribe();
          sub?.error?.(e);
        }
      },
      complete: () => {
        if (!obs.unsub) {
          obs.unsubscribe();
          sub?.complete?.();
        }
      },
      unsubscribe: () => {
        obs.unsub = true;
        obs._clean?.();
      },
    };
    const c = this._setup(obs);
    obs._clean = typeof c === "function" ? c : c?.unsubscribe;
    return { unsubscribe: () => obs.unsubscribe() };
  }
}
```

