# Approach 1: Array.isArray() – recommended

### **Approach 1: Array.isArray() – recommended**

```javascript
function isArray(value) {
    return Array.isArray(value);
}
```

Advantages:

- Cross-realm compatible.
- Handles `null` safely.
- Does not depend on a particular realm's prototype.
- Clear and reliable.

