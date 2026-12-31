# Solution 2: Use a tolerance for comparisons

### **Solution 2: Use a tolerance for comparisons**

Avoid comparing floating-point calculations directly with `===` when approximate equality is intended.

```js
function areApproximatelyEqual(a, b, tolerance = 1e-10) {
  return Math.abs(a - b) < tolerance;
}

console.log(areApproximatelyEqual(0.1 + 0.2, 0.3));
// true
```

For values with very different magnitudes, a relative tolerance may be more appropriate:

```js
function nearlyEqual(a, b, tolerance = 1e-10) {
  return Math.abs(a - b) <=
    tolerance * Math.max(1, Math.abs(a), Math.abs(b));
}
```

## **7. Financial calculation pitfalls**

This is particularly important in banking, insurance, payments, investment, and wealth-management applications.

Using ordinary floating-point arithmetic for financial calculations can introduce rounding errors.

### **Scenario 1: Incorrect currency addition**

```js
const amount1 = 0.1;
const amount2 = 0.2;

const total = amount1 + amount2;

console.log(total);
// 0.30000000000000004
```

For financial applications, this can create problems when calculating balances, premiums, taxes, and transaction totals.

### **Recommended approach: Store money in minor units**

For currencies with two decimal places, store amounts as integer minor units (such as paise or cents).

```js
const amount1 = 10; // 10 paise
const amount2 = 20; // 20 paise

const total = amount1 + amount2;

console.log(total);
// 30 paise
```

For rupees:

```js
const amountInPaise = 105050;

const amountInRupees = amountInPaise / 100;

console.log(amountInRupees);
// 1050.5
```

This approach avoids many decimal addition errors, provided values remain within the safe integer range.

For currencies with different minor-unit rules, use the appropriate scale.

### **Scenario 2: Percentage calculation**

Suppose a banking application calculates a 7.5% interest amount.

```js
const principal = 10000;
const interestRate = 7.5;

const interest = principal * interestRate / 100;

console.log(interest);
// 750
```

This simple calculation works, but more complex interest calculations can introduce floating-point rounding.

For production financial systems, define:

- Currency precision.
- Rounding mode.
- Rounding stage.
- Tax and interest calculation rules.

Do not rely on arbitrary `toFixed(2)` calls throughout the application.

### **Scenario 3: Division by zero in a financial dashboard**

Suppose an investment dashboard calculates portfolio return percentage.

```js
const investmentAmount = 0;
const currentValue = 15000;

const returnPercentage =
  ((currentValue - investmentAmount) / investmentAmount) * 100;

console.log(returnPercentage);
// Infinity
```

The calculation is mathematically undefined for a zero initial investment.

Handle it explicitly:

```js
function calculateReturnPercentage(initialAmount, currentValue) {
  if (
    !Number.isFinite(initialAmount) ||
    !Number.isFinite(currentValue) ||
    initialAmount <= 0
  ) {
    return null;
  }

  return (
    ((currentValue - initialAmount) / initialAmount) * 100
  );
}

console.log(calculateReturnPercentage(0, 15000));
// null

console.log(calculateReturnPercentage(10000, 12000));
// 20
```

Returning `null` communicates that the percentage cannot be calculated rather than displaying infinity to the user.

### **Scenario 4: API returns an invalid amount**

```js
const apiResponse = {
  accountBalance: "invalid"
};

const balance = Number(apiResponse.accountBalance);

console.log(balance);
// NaN
```

Validate before calculating:

```js
function parseAmount(value) {
  if (value === null || value === undefined || value === "") {
    return null;
  }

  const amount = Number(value);

  if (!Number.isFinite(amount)) {
    return null;
  }

  return amount;
}

console.log(parseAmount("1000"));
// 1000

console.log(parseAmount("invalid"));
// null

console.log(parseAmount(Infinity));
// null
```

For production financial applications, also validate the expected currency, scale, sign, and allowed business limits.

## **8. BigInt for large integer calculations**

When working with integers beyond the safe integer range, JavaScript provides `BigInt`.

```js
const first = 9007199254740991n;
const second = 1n;

console.log(first + second);
// 9007199254740992n
```

BigInt supports arbitrary-size integers, subject to available memory and runtime limits.

### **Number vs BigInt**

| Feature                 | Number               | BigInt              |
| ----------------------- | -------------------- | ------------------- |
| Decimal values          | Supported            | Not supported       |
| Large integer precision | Limited              | Arbitrary precision |
| Infinity                | Supported            | Not supported       |
| NaN                     | Supported            | Not supported       |
| Division                | Floating-point       | Integer division    |
| JSON serialization      | Supported by default | Throws by default   |

Example:

```js
console.log(10n / 3n);
// 3n

console.log(10 / 3);
// 3.3333333333333335
```

Mixing BigInt and Number in arithmetic throws an error:

```js
console.log(10n + 5);
// TypeError
```

Convert explicitly when appropriate:

```js
console.log(10n + BigInt(5));
// 15n

console.log(Number(10n) + 5);
// 15
```

**Financial application note:** BigInt can be useful for storing large integer minor-unit amounts. It does not automatically solve currency calculations involving fractional interest rates, exchange rates, or rounding. For those, use a decimal arithmetic library or a carefully designed fixed-point approach.

## **9. Practical React debugging scenarios**

### **Scenario 1: React component displays Infinity**

Suppose an investment component calculates percentage growth:

```js
function InvestmentGrowth({ initialValue, currentValue }) {
  const growth =
    ((currentValue - initialValue) / initialValue) * 100;

  return <p>Growth: {growth}%</p>;
}
```

If `initialValue` is zero, React may display `Infinity%`.

**Improved implementation:**

```js
function InvestmentGrowth({ initialValue, currentValue }) {
  const valid =
    Number.isFinite(initialValue) &&
    Number.isFinite(currentValue) &&
    initialValue > 0;

  if (!valid) {
    return <p>Growth percentage is unavailable.</p>;
  }

  const growth =
    ((currentValue - initialValue) / initialValue) * 100;

  if (!Number.isFinite(growth)) {
    return <p>Unable to calculate growth.</p>;
  }

  return <p>Growth: {growth.toFixed(2)}%</p>;
}
```

### **Scenario 2: Prevent invalid values from entering React state**

```jsx
import { useState } from "react";

function AmountCalculator() {
  const [amount, setAmount] = useState("");

  function handleChange(event) {
    setAmount(event.target.value);
  }

  const numericAmount = Number(amount);

  const isValid =
    amount.trim() !== "" &&
    Number.isFinite(numericAmount);

  return (
    <div>
      <input
        type="number"
        value={amount}
        onChange={handleChange}
      />

      {isValid ? (
        <p>Amount: {numericAmount}</p>
      ) : (
        <p>Please enter a valid amount.</p>
      )}
    </div>
  );
}
```

Keeping input state as a string preserves the distinction between an empty field and a numeric zero.

### **Scenario 3: Prevent invalid API calculations**

```js
async function calculateAccountRatio() {
  const response = await fetch("/api/account");

  if (!response.ok) {
    throw new Error("Failed to fetch account details");
  }

  const data = await response.json();

  const assets = Number(data.assets);
  const liabilities = Number(data.liabilities);

  if (
    !Number.isFinite(assets) ||
    !Number.isFinite(liabilities) ||
    liabilities === 0
  ) {
    return null;
  }

  return assets / liabilities;
}
```

The UI should handle `null` as unavailable rather than treating it as a valid ratio.

## **10. Common interview questions and answers**

**Q1. What is the difference between **`Infinity`** and **`Number.MAX_VALUE`**?**

`Infinity` represents a value beyond the finite numeric range. `Number.MAX_VALUE` is the largest finite positive JavaScript Number.

**Q2. Does JavaScript throw an error when dividing by zero?**

No. Number division by zero produces `Infinity`, `-Infinity`, or `NaN`. BigInt division by zero throws a `RangeError`.

```js
console.log(10 / 0);
// Infinity

console.log(0 / 0);
// NaN

console.log(10n / 0n);
// RangeError
```

**Q3. What is the difference between **`Number.MAX_VALUE`** and **`Number.MAX_SAFE_INTEGER`**?**

`MAX_VALUE` describes the largest finite floating-point Number. `MAX_SAFE_INTEGER` describes the largest integer that can be represented exactly and safely distinguished from adjacent integers.

**Q4. How do you check whether a calculation produced Infinity?**

```js
const result = 10 / 0;

console.log(result === Infinity);
// true

console.log(Number.isFinite(result));
// false
```

Use `Number.isFinite()` when you want to reject all non-finite results, including NaN.

**Q5. Why does **`0.1 + 0.2 !== 0.3`**?**

Because binary floating-point cannot exactly represent many decimal fractions. The result is an approximation.

**Q6. How do you handle financial calculations in JavaScript?**

Use integer minor units where appropriate or a decimal arithmetic library. Define rounding rules explicitly, validate inputs, and avoid relying on binary floating-point for exact monetary calculations.

**Q7. Can BigInt represent Infinity?**

No. BigInt represents integers and has no `Infinity`, `-Infinity`, or `NaN` values.

**Q8. What happens when Infinity is serialized using JSON?**

```js
console.log(JSON.stringify({
  amount: Infinity,
  negative: -Infinity,
  invalid: NaN
}));

// {"amount":null,"negative":null,"invalid":null}
```

This is important when sending calculated values to backend APIs. Validate and normalize values before serialization.

## **11. Quick revision cheat sheet**

| Expression                               | Result      |
| ---------------------------------------- | ----------- |
| `10 / 0`                                 | `Infinity`  |
| `-10 / 0`                                | `-Infinity` |
| `0 / 0`                                  | `NaN`       |
| `Infinity + 100`                         | `Infinity`  |
| `Infinity - Infinity`                    | `NaN`       |
| `Infinity * 0`                           | `NaN`       |
| `Infinity / Infinity`                    | `NaN`       |
| `100 / Infinity`                         | `0`         |
| `Number.MAX_VALUE * 2`                   | `Infinity`  |
| `Number.isFinite(Infinity)`              | `false`     |
| `Number.isFinite(100)`                   | `true`      |
| `Number.isSafeInteger(100)`              | `true`      |
| `Number.isSafeInteger(9007199254740992)` | `false`     |
| `0.1 + 0.2 === 0.3`                      | `false`     |

## **12. Interview practice quiz**

**Test your understanding**

8/8 answered

**1. What is the result of 10 / 0?**

NaN

Infinity

TypeError

0

Correct

Positive finite Number divided by positive zero produces Infinity.

**2. What is the largest finite positive JavaScript Number?**

Number.MAX_SAFE_INTEGER

Infinity

Number.MAX_VALUE

Number.MIN_VALUE

Correct answer: Number.MAX_VALUE

Number.MAX_VALUE is the largest finite positive Number.

**3. What is the result of Infinity - Infinity?**

Infinity

0

NaN

-Infinity

Correct

Subtracting two infinite values produces NaN.

**4. Which method rejects Infinity, -Infinity, and NaN without coercion?**

isNaN()

isFinite()

Number.isFinite()

Number.isInteger()

Correct

Number.isFinite() checks for finite Number values without coercion.

**5. What does Number.MAX_SAFE_INTEGER represent?**

Largest finite Number

Largest safely distinguishable integer

Largest BigInt

Smallest positive Number

Correct

It is the largest integer that can be represented exactly and safely distinguished from adjacent integers.

**6. Why can 0.1 + 0.2 differ from 0.3?**

JavaScript uses strings

Binary floating-point representation

React rounding

Integer overflow

Correct answer: Binary floating-point representation

Many decimal fractions cannot be represented exactly in binary floating-point.

**7. What does JSON.stringify({value: Infinity}) produce?**

{"value":Infinity}

{"value":"Infinity"}

{"value":null}

It throws

Correct answer: {"value":null}

JSON serialization converts non-finite Number values to null.

**8. What happens when 10n / 0n is evaluated?**

Infinity

NaN

RangeError

0n

Correct answer: RangeError

BigInt division by zero throws a RangeError.

