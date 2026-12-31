# Method 2: Using Bitwise XOR

### **Method 2: Using Bitwise XOR**

```javascript
function swapNumbers(a, b){
    console.log('Before swapping a = '+a+' and b = '+b);

    // Step 1: a = a ^ b
    a = a ^ b;  // XOR a and b, the result is stored in a

    // Step 2: b = a ^ b
    b = a ^ b;  // XOR the new value of a and the original value of b, the result is the original value of a

    // Step 3: a = a ^ b
    a = a ^ b;  // XOR the new values of a and b, the result is the original value of b

    console.log('After swapping a = '+a+' and b = '+b);
}

swapNumbers(10, 15);
```

**Explanation**:

- XOR works by comparing each bit of `a` and `b`:
  - If the bits are different, the result is `1`.
  - If the bits are the same, the result is `0`.
  
  In the case of XORing the numbers:
  
  - **Step 1**: XOR `a` and `b` and store the result in `a`. Now `a` contains a combination of both `a` and `b`.
  - **Step 2**: XOR the new value of `a` with the original `b` to extract the original `a` and store it in `b`.
  - **Step 3**: Finally, XOR the new values of `a` and `b` to extract the original `b` and store it in `a`.

**Output**:

```text
Before swapping a = 10 and b = 15
After swapping a = 15 and b = 10
```

---

