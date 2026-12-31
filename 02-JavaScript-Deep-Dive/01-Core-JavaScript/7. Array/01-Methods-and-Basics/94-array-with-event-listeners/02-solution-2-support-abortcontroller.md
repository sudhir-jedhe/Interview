# Solution 2: Support AbortController

### **Solution 2: Support AbortController**

This is particularly useful when managing multiple subscriptions together.

```javascript
const controller = new AbortController();

emitter.on("user.login", handleLogin, {
    signal: controller.signal
});

emitter.on("user.logout", handleLogout, {
    signal: controller.signal
});

// Remove both subscriptions
controller.abort();
```

We'll implement this fully in question 8.

