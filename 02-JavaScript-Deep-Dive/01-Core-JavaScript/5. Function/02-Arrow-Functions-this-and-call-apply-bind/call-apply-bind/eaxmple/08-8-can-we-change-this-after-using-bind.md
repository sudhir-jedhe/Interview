# 8. Can we change `this` after using `bind()`?

No.

```javascript
function show() {
    console.log(this.name);
}

const obj1 = { name: "Alice" };
const obj2 = { name: "Bob" };

const bound = show.bind(obj1);

bound.call(obj2);
```

Output:

```text
Alice
```

Once a function is bound, `call()` and `apply()` cannot change its `this`.

---

