# 8. Multiple `bind()`

```javascript
function show() {
  console.log(this.name);
}

const fn1 = show.bind({
  name: "John"
});

const fn2 = fn1.bind({
  name: "Alice"
});

fn2();
```

<details><summary>Show Output</summary>


```text
John
```

Only the first `bind()` affects `this`.

---


</details>

