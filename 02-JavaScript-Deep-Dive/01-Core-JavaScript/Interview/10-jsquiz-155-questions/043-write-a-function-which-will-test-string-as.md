# Question 42 . Write a function which will test string as a literal and as an object ?

## Question 42 . Write a function which will test string as a literal and as an object ?

For example: We can create string using string literal and using String constructor function.

```javascript
// using string literal
var ltrlStr = "Hi I am string literal";
// using String constructor function
var objStr = new String("Hi I am string object");
```

<details><summary><b>Answer</b></summary>

We can use typeof operator to test string literal and instanceof operator to test String object.

```javascript
function isString(str) {
  return typeof str == "string" || str instanceof String;
}

var ltrlStr = "Hi I am string literal";
var objStr = new String("Hi I am string object");
console.log(isString(ltrlStr)); // true
console.log(isString(objStr)); // true
```

</details>

