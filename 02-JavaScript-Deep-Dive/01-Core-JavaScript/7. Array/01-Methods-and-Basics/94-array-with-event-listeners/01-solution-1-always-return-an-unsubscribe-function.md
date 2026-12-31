# Solution 1: Always return an unsubscribe function

### **Solution 1: Always return an unsubscribe function**

```javascript
const unsubscribe = emitter.on("user.updated", callback);

// When no longer needed:
unsubscribe();
```

This is the approach already used in our class.

