# What would be the output of following code ?

### 7. What would be the output of following code ?

```javascript
(function () {
  var objA = Object.create({
    foo: "foo",
  });
  var objB = Object.create(objA);
  console.log(objA.toString() == objB.toString());
  console.log(objA.toString() === objB.toString());
})();
```

1. false true
2. false false
3. true false
4. true true

> **Answer:**

1. true true

