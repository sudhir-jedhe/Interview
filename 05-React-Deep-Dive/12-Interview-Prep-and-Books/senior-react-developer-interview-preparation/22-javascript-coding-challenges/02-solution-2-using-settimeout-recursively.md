# Solution 2: Using setTimeout() recursively

### **Solution 2: Using **`setTimeout()`** recursively**

```javascript
function printNumbers(num) {
  if (num > 10) return;

  setTimeout(() => {
    console.log(num);
    printNumbers(num + 1);
  }, 1000);
}

printNumbers(1);
```

