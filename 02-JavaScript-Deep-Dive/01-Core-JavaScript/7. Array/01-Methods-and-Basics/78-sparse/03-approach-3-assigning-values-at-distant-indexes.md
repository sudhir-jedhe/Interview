# Approach 3: Assigning values at distant indexes

### **Approach 3: Assigning values at distant indexes**

```javascript
const arr = [];

arr[0] = 10;
arr[4] = 50;

console.log(arr);
// [10, <3 empty items>, 50]

console.log(arr.length); // 5
```

Indexes 1, 2, and 3 are holes.

