# 13. What is the output?

```javascript
let a = 10;

{
    let a = 20;
    console.log(a);
}

console.log(a);
```

<details><summary>Show Output</summary>


```text
20
10
```

This demonstrates **variable shadowing**.

---


</details>

# 14. What is the output?

```javascript
let a = 10;

{
    var b = 20;
}

console.log(a);
console.log(b);
```

<details><summary>Show Output</summary>


```text
10
20
```

---


</details>

# 15. What is the output?

```javascript
var a = 10;

{
    var a = 20;
}

console.log(a);
```

<details><summary>Show Output</summary>


```text
20
```

`var` ignores block scope.

---


</details>

