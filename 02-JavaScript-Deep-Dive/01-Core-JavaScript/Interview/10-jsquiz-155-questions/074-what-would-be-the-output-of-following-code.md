# What would be the output of following code ?

### 8. What would be the output of following code ?

```javascript
(function () {
  var objA = Object.create({
    foo: "foo",
  });
  var objB = objA;
  console.log(objA == objB);
  console.log(objA === objB);
  console.log(objA.toString() == objB.toString());
  console.log(objA.toString() === objB.toString());
})();
```

1. true true true false
2. true false true true
3. true true true true
4. true true false false

<details><summary><b>Answer</b></summary>

1. true true true true

</details>

