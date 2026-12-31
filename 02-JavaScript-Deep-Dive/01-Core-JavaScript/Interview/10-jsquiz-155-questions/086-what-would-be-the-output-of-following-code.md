# What would be the output of following code?

### 9. What would be the output of following code?

```javascript
(function () {
  var containers = [2, 0, false, "", "12", true];
  var containers = containers.filter(Boolean);
  console.log(containers);
  var containers = containers.filter(Number);
  console.log(containers);
  var containers = containers.filter(String);
  console.log(containers);
  var containers = containers.filter(Object);
  console.log(containers);
})();
```

1. [ 2, '12', true ]
   [ 2, '12', true ]
   [ 2, '12', true ]
   [ 2, '12', true ]
2. [false, true]
   [ 2 ]
   ['12']
   [ ]
3. [2,0,false,"", '12', true]
   [2,0,false,"", '12', true]
   [2,0,false,"", '12', true]
   [2,0,false,"", '12', true]
4. [ 2, '12', true ]
   [ 2, '12', true, false ]
   [ 2, '12', true,false ]
   [ 2, '12', true,false]

<details><summary><b>Answer</b></summary>

1. [ 2, '12', true ]
    [ 2, '12', true ]
    [ 2, '12', true ]
    [ 2, '12', true ]

</details>

