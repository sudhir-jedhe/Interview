# 15. Real Interview Question

### What is the output?

```javascript
const person = {
    name: "John"
};

function greet(city) {
    console.log(this.name, city);
}

const bound = greet.bind(person);

bound.call({ name: "Alice" }, "Delhi");
```

> **Answer:**

```text
John Delhi
```

Reason: `bind()` permanently binds `this`. `call()` cannot override it.

---

