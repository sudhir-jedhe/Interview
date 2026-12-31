# Question 17b. What is the output of the following?

## Question 17b. What is the output of the following?

```javascript
bar();
(function abc() {
  console.log("something");
})();
function bar() {
  console.log("bar got called");
}
```

<details><summary><b>Answer</b></summary>

The output will be :

```
bar got called
something
```

Since the function is called first and defined during parse time the JS engine will try to find any possible parse time definitions and start the execution loop which will mean function is called first even if the definition is post another function.

</details>

