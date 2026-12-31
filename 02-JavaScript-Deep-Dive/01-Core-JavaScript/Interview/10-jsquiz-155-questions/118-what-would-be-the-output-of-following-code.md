# What would be the output of following code ?

### 6. What would be the output of following code ?

```javascript
function mul(x) {
  return function (y) {
    return function (z) {
      return function (w) {
        return function (p) {
          return x * y * z * w * p;
        };
      };
    };
  };
}
console.log(mul(2)(3)(4)(5)(6));
```

1. 720
2. undefined
3. Reference Error
4. Type Error

<details><summary><b>Answer</b></summary>

1. 720

</details>

