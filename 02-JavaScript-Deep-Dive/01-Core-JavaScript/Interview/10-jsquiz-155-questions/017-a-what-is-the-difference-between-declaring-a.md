# Question 17a. What is the difference between declaring a function in the formats listed be

## Question 17a. What is the difference between declaring a function in the formats listed below?

```javascript
var foo = function () {
  // Some code
};
```

```javascript
function bar() {
  // Some code
}
```

<details><summary><b>Answer</b></summary>

The main difference is that function `foo` is defined at `run-time` and is called a function expression, whereas function `bar` is defined at `parse time` and is called a function statement. To understand it better, let's take a look at the code below :

```javascript
// Run-Time function declaration
foo(); // Call foo function here, It will give an error
var foo = function () {
  console.log("Hi I am inside Foo");
};
```

```javascript
// Parse-Time function declaration
bar(); // Call bar function here, It will not give an Error
function bar() {
  console.log("Hi I am inside Foo");
}
```

</details>

