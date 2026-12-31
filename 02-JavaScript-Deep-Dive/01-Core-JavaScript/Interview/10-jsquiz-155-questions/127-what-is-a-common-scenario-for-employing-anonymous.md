# What is a common scenario for employing anonymous functions?

### 8. **What is a common scenario for employing anonymous functions?**

Anonymous functions are often used when you need a function for a short time, such as callbacks or inline event handlers, where defining a named function would be unnecessary.

**Example:**

```javascript
setTimeout(function () {
  console.log("Hello after 1 second");
}, 1000);
```

---

