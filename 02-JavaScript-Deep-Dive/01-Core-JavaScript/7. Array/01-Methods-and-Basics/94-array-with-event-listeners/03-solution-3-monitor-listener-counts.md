# Solution 3: Monitor listener counts

### **Solution 3: Monitor listener counts**

```javascript
console.log(emitter.listenerCount("user.updated"));
```

Unexpected growth in listener counts can indicate that cleanup is missing.

