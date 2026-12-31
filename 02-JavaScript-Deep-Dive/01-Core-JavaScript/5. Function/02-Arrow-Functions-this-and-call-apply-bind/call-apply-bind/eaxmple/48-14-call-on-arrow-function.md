# 14. `call()` on Arrow Function

```javascript
const show = () => {
  console.log(this);
};

show.call({
  x: 10
});
```

<details><summary>Show Output</summary>


The lexical `this` (not `{ x: 10 }`).

`call()` cannot change the `this` of an arrow function.

---


</details>

