# 17. What is the output?

```javascript
let a = 1;

function test() {
    console.log(a);

    if (true) {
        let a = 2;
    }
}

test();
```

> **Output:**

```text
1
```

The inner `let` exists only inside the `if` block.

---

