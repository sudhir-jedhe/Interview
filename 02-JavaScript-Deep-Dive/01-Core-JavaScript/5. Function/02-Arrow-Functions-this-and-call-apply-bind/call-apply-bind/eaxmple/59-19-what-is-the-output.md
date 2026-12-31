# 19. What is the output?

```javascript
console.log(typeof a);

let a = 10;
```

<details><summary>Show Output</summary>


```text
ReferenceError
```

Many expect `"undefined"`, but `typeof` does **not** bypass the TDZ for `let` and `const`.

---


</details>

