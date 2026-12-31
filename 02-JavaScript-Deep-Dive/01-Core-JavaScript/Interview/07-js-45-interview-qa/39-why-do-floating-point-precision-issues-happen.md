# Why do floating-point precision issues happen?

#### 39. Why do floating-point precision issues happen?

JavaScript numbers are represented using the **IEEE 754 standard for double-precision 64-bit binary floating-point numbers**.

Decimals like $0.1$ and $0.2$ cannot be represented precisely in base-2 binary floating point, resulting in tiny rounding precision errors during arithmetic calculations.

```javascript
console.log(0.1 + 0.2); // Output: 0.30000000000000004
console.log(0.1 + 0.2 === 0.3); // Output: false

// Fix using Number.EPSILON comparison:
const isEqual = Math.abs((0.1 + 0.2) - 0.3) < Number.EPSILON;
console.log(isEqual); // Output: true

```

---

