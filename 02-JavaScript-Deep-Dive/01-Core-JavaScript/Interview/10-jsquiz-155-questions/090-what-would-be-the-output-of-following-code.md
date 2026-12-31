# What would be the output of following code ?

### 1. What would be the output of following code ?

```javascript
function funcA() {
  console.log("funcA ", this);
  (function innerFuncA1() {
    console.log("innerFunc1", this);
    (function innerFunA11() {
      console.log("innerFunA11", this);
    })();
  })();
}

console.log(funcA());
```

1. funcA Window {...}
    innerFunc1 Window {...}
    innerFunA11 Window {...}
2. undefined
3. Type Error
4. ReferenceError: this is not defined

<details><summary><b>Answer</b></summary>

1. funcA Window {...}
    innerFunc1 Window {...}
    innerFunA11 Window {...}

</details>

