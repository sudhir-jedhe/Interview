# What would be the output of following code ?

### 11. What would be the output of following code ?

```javascript
(function () {
  var objA = {
    foo: "foo",
  };
  var objB = objA;
  objB.foo = "bar";

  delete objA.foo;
  console.log(objA.foo);
  console.log(objB.foo);
})();
```

1. foo bar
2. undefined undefined
3. foo foo
4. undefined bar

<details><summary><b>Answer</b></summary>

1. undefined undefined

</details>

## Arrays

