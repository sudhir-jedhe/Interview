# What would be the output of following code?

### 5. What would be the output of following code?

```javascript
var arrA = [0, 1, 2, 3, 4, 5];
var arrB = arrA.slice();
arrB[0] = 42;
console.log(arrA);
```

<details><summary><b>Answer</b></summary>

The output will be `[0,1,2,3,4,5]`.

The `slice` function copies all the elements of the array returning the new array. That's why
`arrA` and `arrB` reference two completely different arrays.

</details>

