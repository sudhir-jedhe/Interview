# Method 1: Using Arithmetic Operations (Addition and Subtraction)

### **Method 1: Using Arithmetic Operations (Addition and Subtraction)**

```javascript
function swapNumbers(a, b){
    console.log('Before swapping a = '+a+' and b = '+b);
    
    // Step 1: b = b - a
    b = b - a;  // Subtract a from b, so b becomes b - a

    // Step 2: a = a + b
    a = a + b;  // Add the new value of b to a, so a becomes a + (b - a) which is the original value of b

    // Step 3: b = a - b
    b = a - b;  // Now subtract the new value of b from a to get the original value of a, and assign it to b

    console.log('After swapping a = '+a+' and b = '+b);
}

swapNumbers(10, 15);
```

**Explanation**:

- **Step 1**: We subtract `a` from `b`, so `b = b - a`.
- **Step 2**: Then, we add the new value of `b` to `a`, making `a` hold the value of the original `b`.
- **Step 3**: Finally, we subtract the new value of `b` from `a`, giving us the original value of `a` and assign it to `b`.

**Output**:

```text
Before swapping a = 10 and b = 15
After swapping a = 15 and b = 10
```

---

