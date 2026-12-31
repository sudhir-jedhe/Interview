# Approach 2: Array.from()

### **Approach 2: Array.from()**

```javascript
function createArray(n) {
    return Array.from({ length: n }, (_, i) => i);
}
```

