# 7. Constructor + `bind()`

```javascript
function Person(name) {
  this.name = name;
}

const Bound = Person.bind({
  name: "Old"
});

const p = new Bound("John");

console.log(p.name);
```

<details><summary>Show Output</summary>


```text
John
```

`new` ignores the bound `this`.

---


</details>

