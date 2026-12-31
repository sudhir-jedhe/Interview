# String.prototype.repeat

### 10. **String.prototype.repeat**

```javascript
if (!String.prototype.repeat) {
  String.prototype.repeat = function(count) {
    let result = '';
    for (let i = 0; i < count; i++) {
      result += this;
    }
    return result;
  };
}
```

---

