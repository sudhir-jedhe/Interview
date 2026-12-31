# 11. What is partial application using `bind()`?

`bind()` can pre-fill arguments.

```javascript
function multiply(a, b) {
    return a * b;
}

const double = multiply.bind(null, 2);

console.log(double(5));
```

Output:

```text
10
```

---

