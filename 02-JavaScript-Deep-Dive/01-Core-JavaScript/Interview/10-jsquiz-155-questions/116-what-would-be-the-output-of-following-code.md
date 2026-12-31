# What would be the output of following code ?

### 4. What would be the output of following code ?

```javascript
function mul(x) {
  return function (y) {
    return [
      x * y,
      function (z) {
        return x * y + z;
      },
    ];
  };
}

console.log(mul(2)(3)[0]);
console.log(mul(2)(3)[1](4));
```

1. 6, 10
2. undefined undefined
3. Reference Error
4. 10, 6

<details><summary><b>Answer</b></summary>

1. 6, 10

</details>

