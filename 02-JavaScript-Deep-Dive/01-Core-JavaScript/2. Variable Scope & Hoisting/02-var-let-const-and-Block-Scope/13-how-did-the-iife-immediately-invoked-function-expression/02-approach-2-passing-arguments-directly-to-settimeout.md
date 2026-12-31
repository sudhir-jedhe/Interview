# Approach 2: Passing arguments directly to setTimeout

### **Approach 2: Passing arguments directly to **`setTimeout`

```
for (var i = 0; i < 3; i++) {
  setTimeout(function (index) {
    console.log(index);
  }, 100, i);
}
```

<details><summary>Show Output</summary>


```
0
1
2
```

The third and subsequent arguments to `setTimeout` are passed to the callback when it executes.

This is a convenient alternative, although callback argument support should be considered when targeting older environments or custom timer implementations.


</details>

