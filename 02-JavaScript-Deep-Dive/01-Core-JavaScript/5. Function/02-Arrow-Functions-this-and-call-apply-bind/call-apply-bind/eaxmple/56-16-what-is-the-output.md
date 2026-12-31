# 16. What is the output?

```javascript
var a = 1;

function test() {
    console.log(a);

    if (true) {
        var a = 2;
    }

    console.log(a);
}

test();
```

<details><summary>Show Output</summary>


```text
undefined
2
```

The inner `var a` is hoisted to the top of the function.

---


</details>

