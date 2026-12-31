# 1. What is the output?

```javascript
const obj = {
  name: "John"
};

function show() {
  console.log(this.name);
}

const bound = show.bind(obj);

bound.call({ name: "Alice" });
```

<details><summary>Show Output</summary>


```
John
```


</details>

### Why?

`bind()` permanently binds `this`. Once a function is bound, `call()` and `apply()` cannot change its `this`.

---

