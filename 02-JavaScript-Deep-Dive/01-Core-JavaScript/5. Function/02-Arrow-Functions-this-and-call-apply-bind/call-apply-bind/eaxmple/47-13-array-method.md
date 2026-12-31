# 13. Array Method

```javascript
const obj = {
  nums: [1, 2, 3],

  print() {
    this.nums.forEach(function (n) {
      console.log(this, n);
    });
  }
};

obj.print();
```

<details><summary>Show Output</summary>


```text
undefined 1
undefined 2
undefined 3
```


</details>

### Fix

```javascript
this.nums.forEach((n) => {
  console.log(this.nums, n);
});
```

---

