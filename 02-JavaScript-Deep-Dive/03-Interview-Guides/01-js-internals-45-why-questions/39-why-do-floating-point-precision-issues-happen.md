# Why do floating-point precision issues happen?

## **39. Why do floating-point precision issues happen?**

JavaScript uses IEEE 754 binary floating-point numbers for ordinary `Number` values.

Some decimal fractions cannot be represented exactly in binary.

```javascript
console.log(0.1 + 0.2);
```

Output:

```plaintext
0.30000000000000004
```

For money calculations, use integer minor units:

```javascript
const price = 1000; // ₹10.00 in paise
const tax = 180; // ₹1.80

const total = price + tax;

console.log(total); // 1180
```

For more complex financial calculations, use an appropriate decimal arithmetic library.

