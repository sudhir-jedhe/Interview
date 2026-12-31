# What would be the output of following code?

### 3. What would be the output of following code?

```javascript
var objA = { prop1: 42 };
var objB = objA;
objB = {};
console.log(objA);
```

<details><summary><b>Answer</b></summary>

The output will be `{prop1: 42}`.

When we assign `objA` to `objB`, the `objB` variable will point
to the same object as the `objB` variable.

However, when we reassign `objB` to an empty object, we simply change where `objB` variable references to.
This doesn't affect where `objA` variable references to.

</details>

