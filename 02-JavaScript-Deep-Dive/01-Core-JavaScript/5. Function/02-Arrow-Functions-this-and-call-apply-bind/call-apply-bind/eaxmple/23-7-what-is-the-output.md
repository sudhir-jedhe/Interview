# 7. What is the output?

```javascript
function show(a, b) {
  console.log(this.name, a, b);
}

const obj = {
  name: "John"
};

show.apply(obj, [10, 20]);
```

> **Output:**

```text
John 10 20
```

---

# 8. Predict the output

```javascript
function show(a) {
  console.log(a);
}

show.call(null, [1, 2]);
```

> **Output:**

```text
[1, 2]
```

Only one argument is passed.

---

# 9. What is the output?

```javascript
function show(...args) {
  console.log(args);
}

show.call(null, ...[1, 2, 3]);
```

> **Output:**

```text
[1, 2, 3]
```

---

