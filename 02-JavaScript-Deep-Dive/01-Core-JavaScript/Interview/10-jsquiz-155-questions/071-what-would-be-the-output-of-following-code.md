# What would be the output of following code ?

### 5. What would be the output of following code ?

```javascript
(function () {
  var objA = Object.create({
    foo: "foo",
  });
  var objB = Object.create({
    foo: "foo",
  });
  console.log(objA == objB);
  console.log(objA === objB);
})();
```

1. false true
2. false false
3. true false
4. true true

<details><summary><b>Answer</b></summary>

1. false false

</details>

