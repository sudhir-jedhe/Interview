# 4. What is the output?

```javascript
function add(a, b) {
  return a + b;
}

const add10 = add.bind(null, 10);

console.log(add10(5));
```

<details><summary>Show Output</summary>


```
15
```

This is called **partial application**.

---


</details>

