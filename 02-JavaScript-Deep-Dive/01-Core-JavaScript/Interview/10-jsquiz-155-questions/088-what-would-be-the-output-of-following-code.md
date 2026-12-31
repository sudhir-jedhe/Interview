# What would be the output of following code?

### 11. What would be the output of following code?

```javascript
(function () {
  var list = ["foo", "bar", "john"];
  console.log(list.splice(1));
  console.log(list.splice(1, 2));
  console.log(list);
})();
```

1. [ 'bar', 'john' ] [] [ 'foo' ]
2. [ 'bar', 'john' ] [] [ 'bar', 'john' ]
3. [ 'bar', 'john' ] [ 'bar', 'john' ] [ 'bar', 'john' ]
4. [ 'bar', 'john' ] [] []

<details><summary><b>Answer</b></summary>

1. [ 'bar', 'john' ] [] [ 'foo' ]

</details>

