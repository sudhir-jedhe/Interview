# String Interpolation

**149. String Interpolation**

```javascript
function interpolate(str, data) {
  return str.replace(/\{\{\s*(\w+)\s*\}\}/g, (_, key) => data[key] ?? "");
}
```

