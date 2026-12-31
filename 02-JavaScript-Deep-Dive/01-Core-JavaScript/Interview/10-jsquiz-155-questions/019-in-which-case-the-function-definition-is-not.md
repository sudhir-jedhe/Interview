# Question 18. In which case the function definition is not hoisted in JavaScript?

## Question 18. In which case the function definition is not hoisted in JavaScript?

<details><summary><b>Answer</b></summary>

Let's take the following **function expression**

```javascript
var foo = function foo() {
  return 12;
};
```

In JavaScript `var`-declared variables and functions are `hoisted`. Let's take function `hoisting` first. Basically, the JavaScript interpreter looks ahead to find all the variable declaration and hoists them to the top of the function where it's declared. For example:

```javascript
foo(); // Here foo is still undefined
var foo = function foo() {
  return 12;
};
```

The code above behind the scene look something like this:

```javascript
var foo = undefined;
foo(); // Here foo is undefined
foo = function foo() {
  // Some code stuff
};
```

```javascript
var foo = undefined;
foo = function foo() {
  // Some code stuff
};
foo(); // Now foo is defined here
```

</details>

