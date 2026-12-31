# 5. Can we use `call()` instead of `apply()`?

Yes.

```javascript
const arr = [1, 2, 3];

fn.call(obj, ...arr);
```

is equivalent to

```javascript
fn.apply(obj, arr);
```

Today, developers usually prefer the spread operator (`...`) over `apply()`.

---

