# Convert Snake_case to CamelCase

### 79. Convert Snake_case to CamelCase

```javascript
function snakeToCamel(str) {
  return str.replace(/([a-zA-Z0-9])_([a-zA-Z0-9])/g, (_, p1, p2) => {
    return p1 + p2.toUpperCase();
  });
}

```

---

