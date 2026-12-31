# 9. What is function borrowing?

Using `call()` or `apply()` to use another object's method.

```javascript
const person1 = {
    name: "Alice",

    greet() {
        console.log(this.name);
    }
};

const person2 = {
    name: "Bob"
};

person1.greet.call(person2);
```

Output:

```text
Bob
```

---

