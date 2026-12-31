# 7. What is the output?

```javascript
function show(a, b) {
  console.log(this.name, a, b);
}

const obj = {
  name: "John"
};

show.apply(obj, [10, 20]);
```

<details><summary>Show Output</summary>


```
John 10 20
```

---


</details>

# 8. Predict the output

```javascript
function show(a) {
  console.log(a);
}

show.call(null, [1, 2]);
```

<details><summary>Show Output</summary>


```
[1, 2]
```

Only one argument is passed.

---


</details>

# 9. What is the output?

```javascript
function show(...args) {
  console.log(args);
}

show.call(null, ...[1, 2, 3]);
```

<details><summary>Show Output</summary>


```
[1, 2, 3]
```

---


</details>

