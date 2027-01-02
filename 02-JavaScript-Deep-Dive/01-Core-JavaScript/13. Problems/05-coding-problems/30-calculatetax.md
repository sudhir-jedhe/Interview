### Explanation of the Code

The function `calculateTax` is designed to calculate the total tax based on income and a set of progressive tax brackets. In a progressive tax system, the tax rate increases as the income increases, and different portions of income are taxed at different rates.

#### **Steps Involved in Tax Calculation:**

1. **Input Parameters:**
   - `brackets`: An array of tax brackets where each element is an array `[upperBound, taxRate]`. `upperBound` represents the upper limit for that tax bracket, and `taxRate` represents the percentage rate applied to the portion of income that falls within the bracket.
   - `income`: The total income that needs to be taxed.

2. **Logic:**
   - We loop through each tax bracket.
   - For each bracket, we check how much of the remaining income falls under the current bracket.
   - We calculate the tax for that portion of the income by multiplying the portion of income by the tax rate and adding it to the `totalTax`.
   - After calculating the tax for that bracket, we subtract the portion of income taxed from the `remainingIncome`.
   - We stop when the `remainingIncome` becomes zero, meaning all income has been taxed.

3. **Calculation Example:**
   - Let's break down the example with `income = 25000` and `brackets = [[10000, 10], [20000, 20], [30000, 30]]`:
     - **First Bracket:** The first bracket taxes income up to $10,000 at 10%. Since the remaining income is $25,000, the taxable income for this bracket is $10,000. The tax is `10,000 * 10% = 1,000`.
     - **Second Bracket:** The second bracket taxes income from $10,001 to $20,000 at 20%. The remaining income after the first bracket is $15,000, so the taxable income for this bracket is $10,000. The tax is `10,000 * 20% = 2,000`.
     - **Third Bracket:** The third bracket taxes income from $20,001 to $30,000 at 30%. The remaining income after the second bracket is $5,000, so the taxable income for this bracket is $5,000. The tax is `5,000 * 30% = 1,500`.

   - **Total Tax:** The total tax is the sum of taxes from each bracket: `1,000 + 2,000 + 1,500 = 4,500`.

### **Corrected Code (Fixed Example Explanation):**

In the initial code, there's a small issue with how tax is calculated in each bracket. You need to apply the tax only to the portion of the income that falls into the current bracket, which is why we subtract the already taxed income.

Here is the correct code:

```javascript
function calculateTax(brackets, income) {
  let totalTax = 0;
  let remainingIncome = income;

  for (let bracketIndex = 0; bracketIndex < brackets.length; bracketIndex++) {
    const [upperBound, taxRate] = brackets[bracketIndex];
    if (remainingIncome <= 0) break;

    // Calculate the taxable income for this bracket
    const taxableIncome = Math.min(
      remainingIncome,
      upperBound - (bracketIndex > 0 ? brackets[bracketIndex - 1][0] : 0),
    );
    const taxForBracket = (taxableIncome * taxRate) / 100;
    totalTax += taxForBracket;

    // Subtract the taxed income from remaining income
    remainingIncome -= taxableIncome;
  }

  return totalTax;
}

const brackets = [
  [10000, 10], // 10% tax on income up to $10,000
  [20000, 20], // 20% tax on income between $10,001 and $20,000
  [30000, 30], // 30% tax on income between $20,001 and $30,000
];

const income = 25000; // Income for calculation

console.log(calculateTax(brackets, income)); // Output: 4500
```

### **Detailed Breakdown:**

For `income = 25,000` and `brackets = [[10,000, 10%], [20,000, 20%], [30,000, 30%]]`, the tax calculation works as follows:

- **First Bracket (up to $10,000 at 10%)**:
  - Taxable income is `$10,000`.
  - Tax = `10,000 * 10% = 1,000`.

- **Second Bracket (from $10,001 to $20,000 at 20%)**:
  - Taxable income is `$10,000` (the remaining amount after the first bracket).
  - Tax = `10,000 * 20% = 2,000`.

- **Third Bracket (from $20,001 to $25,000 at 30%)**:
  - Taxable income is `$5,000` (remaining income after the second bracket).
  - Tax = `5,000 * 30% = 1,500`.

**Total Tax** = `1,000 + 2,000 + 1,500 = 4,500`.

This code works as expected now! It correctly handles tax calculations for multiple brackets.

**********************

# **JavaScript **`calculateTax()`** – Progressive Tax Calculation**

This is a practical JavaScript coding interview problem that tests:

1. Array iteration.
2. Destructuring.
3. `Math.min()`.
4. Conditional logic.
5. Accumulator patterns.
6. Boundary conditions.
7. Input validation and edge-case handling.

The most important concept is understanding **progressive taxation**.

In a progressive tax system, different portions of income are taxed at different rates. The highest tax rate does not apply to the entire income.

## **1. Understanding the problem**

Suppose the tax brackets are:

```javascript
const brackets = [
  [10000, 10],
  [20000, 20],
  [30000, 30]
];
```

Each bracket contains:

```javascript
[upperBound, taxRate]
```

| Income range  | Tax rate |
| ------------- | -------- |
| 0–10,000      | 10%      |
| 10,000–20,000 | 20%      |
| 20,000–30,000 | 30%      |

Suppose the income is `25,000`.

The tax calculation is:

- First 10,000 × 10% = 1,000
- Next 10,000 × 20% = 2,000
- Remaining 5,000 × 30% = 1,500

**Tax calculation breakdown**

First bracket

**1,000**

Second bracket

**2,000**

Third bracket

**1,500**

**Total tax**

# **4,500**

Illustrative amounts using the supplied example, not actual tax advice or a real tax schedule.

## **2. Understanding the solution step by step**

Your implementation:

```javascript
function calculateTax(brackets, income) {
  let totalTax = 0;
  let remainingIncome = income;

  for (let bracketIndex = 0; bracketIndex < brackets.length; bracketIndex++) {
    const [upperBound, taxRate] = brackets[bracketIndex];

    if (remainingIncome <= 0) break;

    const taxableIncome = Math.min(
      remainingIncome,
      upperBound - (bracketIndex > 0 ? brackets[bracketIndex - 1][0] : 0)
    );

    const taxForBracket = (taxableIncome * taxRate) / 100;

    totalTax += taxForBracket;

    remainingIncome -= taxableIncome;
  }

  return totalTax;
}
```

Let's understand the important statements.

### **A. Initialize variables**

```javascript
let totalTax = 0;
let remainingIncome = income;
```

- `totalTax`: Stores accumulated tax.
- `remainingIncome`: Stores the portion of income that has not yet been allocated to a tax bracket.

For our example:

```javascript
totalTax = 0;
remainingIncome = 25000;
```

### **B. Iterate through tax brackets**

```javascript
for (let bracketIndex = 0; bracketIndex < brackets.length; bracketIndex++) {
  const [upperBound, taxRate] = brackets[bracketIndex];
}
```

Here, array destructuring extracts two values.

For example:

```javascript
const bracket = [10000, 10];

const [upperBound, taxRate] = bracket;

console.log(upperBound); // 10000
console.log(taxRate);    // 10
```

### **C. Stop when no income remains**

```javascript
if (remainingIncome <= 0) break;
```

If all income has already been allocated to previous brackets, there is no need to continue.

### **D. Calculate taxable income**

```javascript
const taxableIncome = Math.min(
  remainingIncome,
  upperBound - (bracketIndex > 0 ? brackets[bracketIndex - 1][0] : 0)
);
```

This is the most important line.

It calculates the smaller of:

1. The remaining income.
2. The width of the current tax bracket.

For the first bracket:

```javascript
10000 - 0 = 10000
```

For the second bracket:

```javascript
20000 - 10000 = 10000
```

For the third bracket:

```javascript
30000 - 20000 = 10000
```

`Math.min()` ensures that we never allocate more income to a bracket than the bracket can contain.

### **E. Calculate tax**

```javascript
const taxForBracket =
  (taxableIncome * taxRate) / 100;
```

For example:

```javascript
(10000 * 10) / 100; // 1000
```

### **F. Accumulate total tax**

```javascript
totalTax += taxForBracket;
```

This adds the tax from the current bracket to the previous total.

### **G. Reduce remaining income**

```javascript
remainingIncome -= taxableIncome;
```

This ensures that income already taxed is not taxed again.

## **3. Dry run: How the loop executes**

Let's trace the values for `income = 25000`.

Initial values:

```javascript
totalTax = 0;
remainingIncome = 25000;
```

| Iteration | Upper bound | Rate | Taxable income | Tax   | Remaining income |
| --------- | ----------- | ---- | -------------- | ----- | ---------------- |
| 1         | 10,000      | 10%  | 10,000         | 1,000 | 15,000           |
| 2         | 20,000      | 20%  | 10,000         | 2,000 | 5,000            |
| 3         | 30,000      | 30%  | 5,000          | 1,500 | 0                |

Final result:

```javascript
console.log(calculateTax(brackets, 25000));

// 4500
```

Notice that the remaining income changes after every iteration.

This is what prevents double taxation of the same income portion.

## **4. Alternative implementation using **`previousBound`

There is another implementation that I find easier to understand during interviews.

Instead of maintaining `remainingIncome`, calculate the taxable portion using the difference between the current income and the previous bracket boundary.

```javascript
function calculateTax(brackets, income) {
  let totalTax = 0;
  let previousBound = 0;

  for (const [upperBound, taxRate] of brackets) {
    const taxableIncome = Math.max(
      0,
      Math.min(income, upperBound) - previousBound
    );

    totalTax += (taxableIncome * taxRate) / 100;

    previousBound = upperBound;

    if (income <= upperBound) {
      break;
    }
  }

  return totalTax;
}
```

Example:

```javascript
const brackets = [
  [10000, 10],
  [20000, 20],
  [30000, 30]
];

console.log(calculateTax(brackets, 25000));
// 4500
```

### **Why does this approach work?**

The important calculation is:

```javascript
Math.min(income, upperBound) - previousBound
```

For the second bracket:

```javascript
Math.min(25000, 20000) - 10000
```

Result:

```javascript
10000
```

For the third bracket:

```javascript
Math.min(25000, 30000) - 20000
```

Result:

```javascript
5000
```

This calculates the income falling within each bracket directly.

## **5. Important bug and edge cases in your original implementation**

Your implementation works for the given example, but there are some important cases to consider.

### **Case 1: Income exceeds the highest tax bracket**

```javascript
const brackets = [
  [10000, 10],
  [20000, 20],
  [30000, 30]
];

console.log(calculateTax(brackets, 50000));
```

Your original function taxes only the first 30,000 and silently ignores the remaining 20,000.

This happens because the tax brackets end at 30,000.

**Solution:** Define the last bracket with an unlimited upper bound.

```javascript
const brackets = [
  [10000, 10],
  [20000, 20],
  [Infinity, 30]
];
```

Now the final bracket also covers income above 30,000.

### **Case 2: Income is zero**

```javascript
console.log(calculateTax(brackets, 0));
// 0
```

No taxable income means no tax.

### **Case 3: Income is negative**

```javascript
console.log(calculateTax(brackets, -5000));
```

The original function returns zero because it immediately stops.

However, negative income should normally be rejected as invalid input rather than silently treated as zero.

### **Case 4: Income falls exactly on a bracket boundary**

```javascript
console.log(calculateTax(brackets, 10000));
// 1000
```

Only the first bracket applies.

```javascript
console.log(calculateTax(brackets, 20000));
// 3000
```

The first two brackets apply.

This is an important boundary-condition test.

## **6. Production-style implementation with input validation**

For an interview, you can improve the solution by validating income and the bracket configuration.

```javascript
function calculateTax(brackets, income) {
  if (!Number.isFinite(income) || income < 0) {
    throw new TypeError("Income must be a non-negative finite number");
  }

  if (!Array.isArray(brackets) || brackets.length === 0) {
    throw new TypeError("Tax brackets must be a non-empty array");
  }

  let totalTax = 0;
  let previousBound = 0;

  for (const bracket of brackets) {
    if (
      !Array.isArray(bracket) ||
      bracket.length !== 2
    ) {
      throw new TypeError("Each bracket must contain an upper bound and rate");
    }

    const [upperBound, taxRate] = bracket;

    if (
      !(upperBound > previousBound) ||
      !(Number.isFinite(upperBound) || upperBound === Infinity)
    ) {
      throw new Error("Tax bracket upper bounds must increase");
    }

    if (!Number.isFinite(taxRate) || taxRate < 0 || taxRate > 100) {
      throw new Error("Tax rate must be between 0 and 100");
    }

    const taxableIncome = Math.max(
      0,
      Math.min(income, upperBound) - previousBound
    );

    totalTax += taxableIncome * taxRate / 100;

    previousBound = upperBound;

    if (income <= upperBound) {
      return totalTax;
    }
  }

  if (previousBound !== Infinity) {
    throw new Error("Tax brackets do not cover the entire income");
  }

  return totalTax;
}
```

Example:

```javascript
const brackets = [
  [10000, 10],
  [20000, 20],
  [30000, 30],
  [Infinity, 40]
];

console.log(calculateTax(brackets, 25000));
// 4500

console.log(calculateTax(brackets, 50000));
// 11000

console.log(calculateTax(brackets, 0));
// 0
```

For 50,000:

- First 10,000 × 10% = 1,000
- Next 10,000 × 20% = 2,000
- Next 10,000 × 30% = 3,000
- Remaining 20,000 × 40% = 8,000

Total = 14,000.

**Correction:** The output for 50,000 is `14000`, not `11000`. This is a useful reminder to verify calculations independently.

## **7. Time and space complexity**

Let `n` be the number of tax brackets.

| Complexity | Value | Explanation                                |
| ---------- | ----- | ------------------------------------------ |
| Time       | O(n)  | Each bracket is visited at most once.      |
| Space      | O(1)  | Only a fixed number of variables are used. |

The implementation does not create another array or sort the brackets.

## **8. Real-world application**

Imagine building a financial planning dashboard in React.

A user enters annual income, and the application displays:

- Total taxable income.
- Tax amount in each bracket.
- Total estimated tax.
- Effective tax rate.
- Remaining income after estimated tax.

You can reuse `calculateTax()` as a separate utility function.

```javascript
function getEffectiveTaxRate(income, totalTax) {
  if (income <= 0) {
    return 0;
  }

  return (totalTax / income) * 100;
}

const income = 25000;
const totalTax = calculateTax(brackets, income);

console.log(getEffectiveTaxRate(income, totalTax));
// 18
```

The effective tax rate is 18%, even though the highest marginal bracket reached is 30%.

This distinction is important:

- **Marginal tax rate:** Rate applied to the last portion of income.
- **Effective tax rate:** Total tax divided by total income.

## **9. Senior JavaScript interview questions**

**Interview practice**

7/7 reviewed

**1. Why do we use Math.min() when calculating taxable income?**

To ensure that the taxable portion does not exceed either the remaining income or the current bracket's capacity.

Hide answer

**2. Why do we subtract the previous bracket's upper bound?**

Because each tax rate applies only to the income portion within that bracket, not to income already taxed in previous brackets.

Hide answer

**3. What is progressive taxation?**

Different portions of income are taxed at different marginal rates. The highest rate does not apply to the entire income.

Hide answer

**4. What happens if income exceeds the highest bracket?**

If the final bracket has a finite upper bound, the original implementation may ignore the excess income. Use an unlimited final bracket or validate coverage.

Hide answer

**5. What is the difference between marginal and effective tax rates?**

Marginal rate applies to the last income portion; effective rate is total tax divided by total income.

Hide answer

**6. What is the time complexity?**

O(n) time and O(1) auxiliary space, where n is the number of brackets.

Hide answer

**7. How would you test bracket boundaries?**

Test zero, values below a threshold, exactly at a threshold, just above it, and values above the final threshold.

Hide answer

## **10. Final interview takeaway**

The key formula to remember is:

\\[ \text{Taxable Income} = \max(0,\min(\text{Income},\text{Upper Bound})-\text{Previous Bound}) \\]

Then:

\\[ \text{Total Tax} = \sum(\text{Taxable Income}\times\text{Tax Rate}/100) \\]

**My recommendation for interviews:** Practice the `previousBound` approach. It makes the progressive tax calculation easier to explain, avoids maintaining a separate remaining-income variable, and makes the bracket boundaries explicit.
