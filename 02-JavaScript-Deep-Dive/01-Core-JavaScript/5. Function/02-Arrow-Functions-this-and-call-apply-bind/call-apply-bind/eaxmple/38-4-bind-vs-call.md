# 4. `bind()` vs `call()`

```javascript
function show() {
  console.log(this.name);
}

const obj1 = {
  name: "John"
};

const obj2 = {
  name: "Alice"
};

const fn = show.bind(obj1);

fn.call(obj2);
```

> **Output:**

```text
John
```

`bind()` wins.

---

