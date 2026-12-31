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

> **Output:**

```text
undefined 1
undefined 2
undefined 3
```

### Fix

```javascript
this.nums.forEach((n) => {
  console.log(this.nums, n);
});
```

---

