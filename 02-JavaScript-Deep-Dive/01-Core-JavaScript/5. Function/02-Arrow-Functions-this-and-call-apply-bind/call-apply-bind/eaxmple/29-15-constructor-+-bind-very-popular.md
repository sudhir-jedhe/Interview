# 15. Constructor + bind (Very Popular)

```javascript
function Person(name) {
  this.name = name;
}

const BoundPerson = Person.bind({
  name: "Old"
});

const p = new BoundPerson("John");

console.log(p.name);
```

<details><summary>Show Output</summary>


```
John
```


</details>

### Why?

When a bound function is called with `new`, the newly created instance becomes `this`, ignoring the bound `thisArg`.

---

