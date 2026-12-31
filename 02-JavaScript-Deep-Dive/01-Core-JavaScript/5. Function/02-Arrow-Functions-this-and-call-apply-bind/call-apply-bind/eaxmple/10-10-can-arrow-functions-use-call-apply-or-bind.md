# 10. Can arrow functions use `call()`, `apply()`, or `bind()`?

No. Arrow functions do not have their own `this`; they inherit it lexically.

```javascript
const name = "Global";

const obj = {
    name: "John",

    arrow: () => {
        console.log(this.name);
    }
};

obj.arrow.call({ name: "Alice" });
```

Output:

```text
Global
```

`call()` cannot change the `this` of an arrow function.

---

