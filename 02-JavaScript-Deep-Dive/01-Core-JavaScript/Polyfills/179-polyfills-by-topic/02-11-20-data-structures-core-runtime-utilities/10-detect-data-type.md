# Detect Data Type

**20. Detect Data Type**

```javascript
function detectType(data) {
  return Object.prototype.toString.call(data).slice(8, -1).toLowerCase();
}
```

---

