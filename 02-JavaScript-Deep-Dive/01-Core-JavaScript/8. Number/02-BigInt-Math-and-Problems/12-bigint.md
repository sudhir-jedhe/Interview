# Why 0.1 + 0.2 !== 0.3 Happens

In JavaScript, all standard `Number` values are stored as **IEEE 754 double-precision (64-bit) binary floating-point** numbers. Because computers represent numbers in base-2 (binary) rather than base-10 (decimal), fractions whose denominators are not powers of 2 cannot be represented finitely.

### Why `0.1 + 0.2 !== 0.3` Happens

* In base-10, $\frac{1}{3}$ repeats forever (`0.333333...`).
* In base-2, $\frac{1}{10}$ (`0.1`) and $\frac{2}{10}$ (`0.2`) repeat forever:
* `0.1` in binary: `0.0001100110011001100110011001100110011001100110011001101...`
* `0.2` in binary: `0.0011001100110011001100110011001100110011001100110011010...`

* When JavaScript truncates both infinite binary fractions to 53 bits of significand precision and adds them together, the tiny rounding errors accumulate:

```javascript
0.1 + 0.2; // 0.30000000000000004
0.1 + 0.2 === 0.3; // false

```

---

### Practical Patterns to Fix Precision Issues

Choose the approach that matches your domain requirements:

| Strategy                 | Best For                                         | Pros                                                  | Cons                                                                                       |
| ------------------------ | ------------------------------------------------ | ----------------------------------------------------- | ------------------------------------------------------------------------------------------ |
| **Integer Scaling**      | Currency in cents, fixed-decimal quantities      | Zero dependencies, fastest runtime performance        | Must track scale factor manually; capped at `Number.MAX_SAFE_INTEGER` ($9 \times 10^{15}$) |
| **`BigInt` Fixed-Point** | High-value finance, crypto/wei, ledger balances  | Exact arbitrary-precision integers built into JS      | No native decimal math; requires explicit scaling and formatting                           |
| **Decimal Libraries**    | Complex tax, interest rates, arbitrary precision | Handles division, rounding modes, and scientific math | Adds external dependency and slight runtime overhead                                       |
| **`Number.EPSILON`**     | Physics, graphics, geometry comparisons          | Built-in tolerance check for floating-point drift     | Unsuitable for financial/accounting exactness                                              |

---

### 1. Integer Scaling (Cents / Minor Units)

Store and calculate monetary values in their smallest integer unit (e.g., cents or paise) and convert to major units only when formatting for display. Combine this with numeric separators (`_`) for readability:

```javascript
const itemPriceCents = 19_99; // $19.99
const taxRateBasisPoints = 825; // 8.25%
const quantity = 3;

const subtotalCents = itemPriceCents * quantity; // 5997 ($59.97)
const taxCents = Math.round((subtotalCents * taxRateBasisPoints) / 10_000); // 495 ($4.95)
const totalCents = subtotalCents + taxCents; // 6492 ($64.92)

// Format only at the UI boundary
const formatted = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
}).format(totalCents / 100); // "$64.92"

```

---

### 2. `BigInt` for Arbitrary-Precision Fixed-Point Math

When values can exceed `Number.MAX_SAFE_INTEGER` (`9_007_199_254_740_991`, ~9 quadrillion) or require high fractional precision (such as 6–18 decimal places in financial ledgers or token amounts), use `BigInt` with a fixed scale factor.

```javascript
const SCALE = 10_000n; // 4 decimal places of precision

function toScaledBigInt(amountStr) {
  const [whole, fraction = ''] = amountStr.split('.');
  const paddedFraction = fraction.padEnd(4, '0').slice(0, 4);
  return BigInt(whole) * SCALE + BigInt(paddedFraction);
}

function formatScaledBigInt(scaled) {
  const sign = scaled < 0n ? '-' : '';
  const abs = scaled < 0n ? -scaled : scaled;
  const whole = abs / SCALE;
  const fraction = (abs % SCALE).toString().padStart(4, '0');
  return `${sign}${whole}.${fraction}`;
}

const a = toScaledBigInt('0.1'); // 1000n
const b = toScaledBigInt('0.2'); // 2000n
const sum = a + b;               // 3000n

formatScaledBigInt(sum); // "0.3000"

```

---

### 3. Dedicated Decimal Libraries (`decimal.js` / `big.js`)

For applications performing frequent division, compounding interest, or dynamic decimal places where manual scaling becomes error-prone, use a base-10 decimal library like `decimal.js` or `big.js`.

```javascript
import Decimal from 'decimal.js';

// Always pass strings (or integers) to avoid initial float imprecision
const price = new Decimal('0.1');
const fee = new Decimal('0.2');
const total = price.plus(fee);

total.equals('0.3'); // true
total.toFixed(2);    // "0.30"

// Explicit rounding modes for financial compliance (e.g., Banker's rounding)
const splitBill = new Decimal('100.00')
  .dividedBy(3)
  .toDecimalPlaces(2, Decimal.ROUND_HALF_EVEN); // "33.33"

```

---

### 4. Tolerance Comparison with `Number.EPSILON` (Non-Financial)

When working with geometry, animations, or sensor readings where tiny IEEE 754 drift is expected, check whether two numbers fall within an acceptable margin of error rather than using `===`:

```javascript
function nearlyEqual(a, b, epsilon = Number.EPSILON) {
  return Math.abs(a - b) <= epsilon * Math.max(1, Math.abs(a), Math.abs(b));
}

nearlyEqual(0.1 + 0.2, 0.3); // true

```
