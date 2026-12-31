# 3. What happens if you don't use `bind()` in callbacks?

`this` may refer to another object (or `undefined` in strict mode).

```javascript
const obj = {
    name: "John",

    show() {
        console.log(this.name);
    }
};

const fn = obj.show;

fn(); // undefined
```

Correct:

```javascript
const fn = obj.show.bind(obj);

fn(); // John
```

---

