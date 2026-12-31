# 7. Does `bind()` execute the function?

No.

```javascript
function hello() {
    console.log("Hello");
}

const fn = hello.bind(null);

console.log("Before");

// Nothing printed yet

fn();

// Hello
```

---

