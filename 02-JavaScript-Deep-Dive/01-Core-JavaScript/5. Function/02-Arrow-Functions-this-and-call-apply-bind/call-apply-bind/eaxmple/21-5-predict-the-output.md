# 5. Predict the output

```javascript
function show() {
  console.log(this);
}

show.call(null);
```

> **Answer:**

Strict mode:

```text
null
```

Non-strict mode:

```text
window
```

---

