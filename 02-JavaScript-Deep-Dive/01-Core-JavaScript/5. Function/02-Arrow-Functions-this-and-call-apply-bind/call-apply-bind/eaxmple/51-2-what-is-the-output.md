# 2. What is the output?

```javascript
var a = 10;

function test() {
    console.log(a);
    var a = 20;
}

test();
```

<details><summary>Show Output</summary>


```text
undefined
```

Equivalent to:

```javascript
function test() {
    var a;
    console.log(a);
    a = 20;
}
```

---


</details>

