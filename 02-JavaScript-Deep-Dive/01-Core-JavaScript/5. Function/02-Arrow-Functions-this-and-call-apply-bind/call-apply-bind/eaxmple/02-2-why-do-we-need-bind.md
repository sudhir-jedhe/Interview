# 2. Why do we need `bind()`?

`bind()` is used when we want to execute a function later while preserving the value of `this`.

Example:

```javascript
const person = {
    name: "Alice",

    sayHi() {
        console.log(this.name);
    }
};

setTimeout(person.sayHi, 1000); // undefined

setTimeout(person.sayHi.bind(person), 1000); // Alice
```

---

