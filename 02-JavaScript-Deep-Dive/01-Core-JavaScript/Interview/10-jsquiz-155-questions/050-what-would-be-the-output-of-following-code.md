# What would be the output of following code?

### 1. What would be the output of following code?

```javascript
var strA = "hi there";
var strB = strA;
strB = "bye there!";
console.log(strA);
```

<details><summary><b>Answer</b></summary>

The output will be `'hi there'` because we're dealing with strings here. Strings are
passed by value, that is, copied.

</details>

