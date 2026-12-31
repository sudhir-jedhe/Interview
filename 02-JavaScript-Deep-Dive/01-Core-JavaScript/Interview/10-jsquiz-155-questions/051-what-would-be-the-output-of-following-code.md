# What would be the output of following code?

### 2. What would be the output of following code?

```javascript
var objA = { prop1: 42 };
var objB = objA;
objB.prop1 = 90;
console.log(objA);
```

<details><summary><b>Answer</b></summary>

The output will be `{prop1: 90}` because we're dealing with objects here. Objects are
passed by reference, that is, `objA` and `objB` point to the same object in memory.

</details>

