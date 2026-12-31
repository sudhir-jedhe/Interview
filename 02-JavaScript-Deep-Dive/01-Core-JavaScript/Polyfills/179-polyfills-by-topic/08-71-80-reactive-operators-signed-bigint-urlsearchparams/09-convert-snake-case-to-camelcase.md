# Convert Snake Case To Camelcase

**79. Convert `snake_case` to `camelCase**`

```javascript
function snakeToCamel(str) {
  return str.replace(/([^_])_([^_])/g, (_, p1, p2) => p1 + p2.toUpperCase());
}
```

