# 7. What is the output?

```javascript
for (let i = 0; i < 3; i++) {
    setTimeout(() => console.log(i), 0);
}
```

> **Output:**

```text
0
1
2
```

**Reason:** `let` creates a new binding for each loop iteration.

---

