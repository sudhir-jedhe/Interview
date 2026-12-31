# 16. Tricky Interview Question

```javascript
function test() {
    console.log(this);
}

const obj = {};

const fn = test.bind(obj);

fn.apply(window);
```

> **Output:**

```text
{}
```

Reason: `bind()` takes precedence over `apply()` for the `this` value.

---

