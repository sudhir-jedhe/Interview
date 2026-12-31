# What would be the output of following code ?

### 1. What would be the output of following code ?

```javascript
function getDataFromServer(apiUrl) {
  var name = "John";
  return {
    then: function (fn) {
      fn(name);
    },
  };
}

getDataFromServer("www.google.com").then(function (name) {
  console.log(name);
});
```

1. John
2. undefined
3. Reference Error
4. fn is not defined

<details><summary><b>Answer</b></summary>

1. John

</details>

