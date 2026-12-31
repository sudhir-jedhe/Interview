# Validate Number String

**166. Validate Number String**

```javascript
function validateNumber(str) {
  return /^[+-]?(\d+(\.\d*)?|\.\d+)([eE][+-]?\d+)?$/.test(str.trim());
}
```

