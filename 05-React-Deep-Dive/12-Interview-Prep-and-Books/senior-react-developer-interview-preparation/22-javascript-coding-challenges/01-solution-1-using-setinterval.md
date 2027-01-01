# Solution 1: Using setInterval()

### **Solution 1: Using **`setInterval()`

```javascript
let count = 1;

const timer = setInterval(() => {
  console.log(count);

  count++;

  if (count > 10) {
    clearInterval(timer);
  }
}, 1000);
```

