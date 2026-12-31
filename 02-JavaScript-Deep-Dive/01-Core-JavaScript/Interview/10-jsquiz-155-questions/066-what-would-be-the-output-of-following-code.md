# What would be the output of following code?

### 10. What would be the output of following code?

```javascript
(function foo() {
  bar();

  function bar() {
    abc();
    console.log(typeof abc);
  }

  function abc() {
    console.log(typeof bar);
  }
})();
```

1. undefined undefined
2. Type Error
3. function function
4. ReferenceError: bar is not defined

<details><summary><b>Answer</b></summary>

1. function function

</details>

## Objects

