# 22. What is the output?

```javascript
var x = 10;

{
    console.log(x);

    var x = 20;
}
```

<details><summary>Show Output</summary>


```text
undefined
```

Equivalent to:

```javascript
var x;

console.log(x);

x = 10;

console.log(x);

x = 20;
```

The `var x` declaration inside the block is the same declaration as the outer `var x`, so the first `console.log(x)` runs before the assignment `x = 10`.

---


</details>

# 23. What is the output?

```javascript
const arr = [1, 2];

arr.push(3);

console.log(arr);
```

<details><summary>Show Output</summary>


```text
[1, 2, 3]
```

---


</details>

# 24. What is the output?

```javascript
const arr = [1, 2];

arr = [];
```

<details><summary>Show Output</summary>


```text
TypeError
```

---


</details>

