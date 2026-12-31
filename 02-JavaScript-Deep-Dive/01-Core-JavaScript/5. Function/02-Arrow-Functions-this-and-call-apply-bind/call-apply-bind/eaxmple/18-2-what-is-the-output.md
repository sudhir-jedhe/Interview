# 2. What is the output?

```javascript
const obj = {
  x: 10,

  getX() {
    return this.x;
  }
};

const fn = obj.getX;

console.log(fn());
```

<details><summary>Show Output</summary>


```
undefined
```

(in strict mode)


</details>

### Why?

The method is detached from the object, so `this` is no longer `obj`.

Correct:

```javascript
const fn = obj.getX.bind(obj);
```

---

