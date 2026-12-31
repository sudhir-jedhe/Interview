# Detect Accurate Data Type

### 20. Detect Accurate Data Type

Extracts the exact object tag to distinguish types like `null`, `array`, `map`, `set`, and primitive wrappers.

```javascript
function detectType(data) {
  // Object.prototype.toString returns '[object Type]'
  return Object.prototype.toString.call(data).slice(8, -1).toLowerCase();
}

```

