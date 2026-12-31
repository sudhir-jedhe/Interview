# String Prototype Trim

**95. `String.prototype.trim()**`

```javascript
function trim(str) {
  return str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
}
```

