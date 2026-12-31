# Integer to Roman Numerals

**163. Integer to Roman Numerals**

```javascript
function intToRoman(num) {
  const lookup = [
    [1000, "M"],
    [900, "CM"],
    [500, "D"],
    [400, "CD"],
    [100, "C"],
    [90, "XC"],
    [50, "L"],
    [40, "XL"],
    [10, "X"],
    [9, "IX"],
    [5, "V"],
    [4, "IV"],
    [1, "I"],
  ];
  let res = "";
  for (const [val, roman] of lookup) {
    while (num >= val) {
      res += roman;
      num -= val;
    }
  }
  return res;
}
```

