# 10. What is the output?

```javascript
function show() {
  console.log(this.name);
}

const obj = {
  name: "John"
};

const fn = show.bind(obj);

setTimeout(fn, 1000);
```

<details><summary>Show Output</summary>


```
John
```

Without `bind()`, `this` would not refer to `obj`.

---


</details>

