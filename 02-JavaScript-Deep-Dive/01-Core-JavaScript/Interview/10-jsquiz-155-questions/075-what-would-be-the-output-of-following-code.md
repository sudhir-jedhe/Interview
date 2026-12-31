# What would be the output of following code ?

### 9. What would be the output of following code ?

```javascript
(function () {
  var objA = Object.create({
    foo: "foo",
  });
  var objB = objA;
  objB.foo = "bar";
  console.log(objA.foo);
  console.log(objB.foo);
})();
```

1. foo bar
2. bar bar
3. foo foo
4. bar foo

<details><summary><b>Answer</b></summary>

1. bar bar

</details>

