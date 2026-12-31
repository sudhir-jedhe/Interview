# Method 3: Using Array Destructuring (ES6)

### **Method 3: Using Array Destructuring (ES6)**

```javascript
function swapNumbers(a, b){
    console.log('Before swapping a = '+a+' and b = '+b);
    
    // Swap using array destructuring
    [a, b] = [b, a];
    
    console.log('After swapping a = '+a+' and b = '+b);
}

swapNumbers(10, 15);
```

**Explanation**:

- This method leverages **ES6 destructuring** syntax, which allows swapping two variables in a single line.
- The expression `[a, b] = [b, a]` creates a new array with the values of `b` and `a` and then assigns them back to `a` and `b` respectively.

**Output**:

```text
Before swapping a = 10 and b = 15
After swapping a = 15 and b = 10
```

---

### Summary of Methods

1. **Arithmetic Operations** (Addition/Subtraction) – Does not require extra space and works with numbers.
2. **Bitwise XOR** – Efficient for swapping but a little harder to understand for beginners. It works directly with binary operations.
3. **Array Destructuring** – Simple and clean syntax for swapping, especially in JavaScript.

All three methods achieve the same result: swapping the values of `a` and `b` without using a temporary variable.
