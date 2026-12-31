# 25. What is the output?

```javascript
var a = 10;

(function () {
    console.log(a);

    var a = 20;
})();
```

<details><summary>Show Output</summary>


```text
undefined
```

The `var a` inside the IIFE is hoisted within that function.

---


</details>

## ⭐ Most Frequently Asked Theory Questions

1. What is hoisting?
2. What is the Temporal Dead Zone (TDZ)?
3. Why is `let` preferred over `var`?
4. Why should `const` be the default choice?
5. Can a `const` object be modified?
6. Difference between **scope** and **hoisting**.
7. Difference between **redeclaration** and **reassignment**.
8. What is variable shadowing?
9. What is illegal shadowing?
10. Why does `let` in a `for` loop print `0 1 2`, while `var` prints `3 3 3`?

These questions are commonly used to test a deep understanding of JavaScript's scoping and execution model.

*************************

