# 11. Can `bind()` be called multiple times?

```javascript
function show() {
  console.log(this.name);
}

const fn = show.bind({ name: "John" });

const fn2 = fn.bind({ name: "Alice" });

fn2();
```

<details><summary>Show Output</summary>


```
John
```


</details>

### Why?

The first `bind()` wins. Subsequent `bind()` calls cannot change `this`.

---

