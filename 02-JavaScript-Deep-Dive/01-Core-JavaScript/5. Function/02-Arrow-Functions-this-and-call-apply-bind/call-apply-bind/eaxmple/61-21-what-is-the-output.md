# 21. What is the output?

```javascript
let x = 10;

{
    console.log(x);

    let x = 20;
}
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

The inner `x` shadows the outer one and is in the TDZ.

---


</details>

