# Why is NaN not equal to itself?

#### 40. Why is `NaN` not equal to itself?

`NaN` (Not-a-Number) represents an invalid or unrepresentable numeric result (such as `0 / 0` or `'text' * 5`).

According to IEEE 754 specifications, any comparison involving `NaN` (including `NaN === NaN`) must evaluate to `false` because two invalid numeric computations cannot be assumed to be identical.

```javascript
console.log(NaN === NaN); // Output: false

// Use Number.isNaN() to safely test for NaN values:
console.log(Number.isNaN(NaN)); // Output: true

```

---

