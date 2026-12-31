# Interpolation of String

### 149. Interpolation of String

Replaces template variables formatted as `{{key}}` with corresponding properties from a data map.

```javascript
function t(translation, data = {}) {
  return translation.replace(/\{\{\s*([a-zA-Z0-9_$]+)\s*\}\}/g, (_, key) => {
    return key in data ? String(data[key]) : '';
  });
}

```

---

