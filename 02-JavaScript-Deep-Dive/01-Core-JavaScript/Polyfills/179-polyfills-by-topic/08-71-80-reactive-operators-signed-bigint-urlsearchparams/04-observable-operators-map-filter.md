# Observable Operators (map, filter)

**74. Observable Operators (`map`, `filter`)**

```javascript
const map = (fn) => (src) =>
  new Observable((sub) =>
    src.subscribe({
      next: (v) => {
        try {
          sub.next(fn(v));
        } catch (e) {
          sub.error(e);
        }
      },
      error: (e) => sub.error(e),
      complete: () => sub.complete(),
    }),
  );

const filter = (pred) => (src) =>
  new Observable((sub) =>
    src.subscribe({
      next: (v) => {
        try {
          if (pred(v)) sub.next(v);
        } catch (e) {
          sub.error(e);
        }
      },
      error: (e) => sub.error(e),
      complete: () => sub.complete(),
    }),
  );
```

