# 6. What is the output?

```javascript
const person = {
  name: "John",

  greet: () => {
    console.log(this.name);
  }
};

person.greet.call({ name: "Alice" });
```

<details><summary>Show Output</summary>


```
undefined
```


</details>

### Why?

Arrow functions don't have their own `this`.

`call()`, `apply()`, and `bind()` cannot change the `this` value of an arrow function.

---

