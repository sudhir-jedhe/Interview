# Add Commas to Number

**65. Add Commas to Number**

```javascript
function addComma(num) {
  const [i, f] = String(num).split(".");
  const intFmt = i.replace(/\B(?=(\d{3})+(?!\d))/g, ",");
  return f !== undefined ? `${intFmt}.${f}` : intFmt;
}
```

