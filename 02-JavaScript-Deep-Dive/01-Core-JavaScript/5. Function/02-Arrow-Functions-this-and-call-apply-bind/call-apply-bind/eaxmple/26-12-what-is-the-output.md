# 12. What is the output?

```javascript
function show() {
  console.log(this.name);
}

const obj = {
  name: "John"
};

const bound = show.bind(obj);

bound.apply({ name: "Alice" });
```

<details><summary>Show Output</summary>


```
John
```

---


</details>

