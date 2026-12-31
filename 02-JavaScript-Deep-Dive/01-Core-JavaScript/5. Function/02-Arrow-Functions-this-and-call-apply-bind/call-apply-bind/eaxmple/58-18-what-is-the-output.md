# 18. What is the output?

```javascript
function test() {
    if (true) {
        var a = 10;
        let b = 20;
    }

    console.log(a);
    console.log(b);
}

test();
```

> **Output:**

```text
10
ReferenceError
```

---

