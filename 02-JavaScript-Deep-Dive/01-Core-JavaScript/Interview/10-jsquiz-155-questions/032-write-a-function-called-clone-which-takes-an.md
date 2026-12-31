# Question 31. Write a function called Clone which takes an object and creates a object copy

## Question 31. Write a function called `Clone` which takes an object and creates a object copy of it but not copy deep property of object

```javascript
var objectLit = { foo: "Bar" };
var cloneObj = Clone(obj); // Clone is the function which you have to write
console.log(cloneObj === Clone(objectLit)); // this should return false
console.log(cloneObj == Clone(objectLit)); // this should return true
```

<details><summary><b>Answer</b></summary>

```javascript
function Clone(object) {
  var newObject = {};
  for (var key in object) {
    newObject[key] = object[key];
  }
  return newObject;
}
```

</details>

