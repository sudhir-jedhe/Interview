# Approach 1: Linear search

### **Approach 1: Linear search**

```javascript
function upperBoundLinear(arr, x) {
    for (let i = 0; i < arr.length; i++) {
        if (arr[i] > x) {
            return i;
        }
    }

    return arr.length;
}
```

- Time: \\(O(n)\\)
- Space: \\(O(1)\\)
- Best for small arrays or unsorted data when you need the first qualifying element in the existing order.

