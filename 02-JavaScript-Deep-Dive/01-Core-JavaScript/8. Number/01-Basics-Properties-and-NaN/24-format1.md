# Currency Formatting

JavaScript’s built-in `Intl.NumberFormat` API handles locale-sensitive currency, percentages, compact notation, and physical units natively without external libraries or brittle regex replacements.

### 1. Currency Formatting

Set `style: 'currency'` along with an ISO 4217 `currency` code. `Intl.NumberFormat` automatically handles symbol placement, thousands separators, and currency-specific decimal rules (such as 0 decimals for JPY vs. 2 for USD/INR).

```javascript
// US Dollars
const usd = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
});
usd.format(12500.5); // "$12,500.50"

// Indian Rupees (automatically uses Indian numbering system: lakhs/crores)
const inr = new Intl.NumberFormat('en-IN', {
  style: 'currency',
  currency: 'INR',
  maximumFractionDigits: 0,
});
inr.format(1250000); // "₹12,50,000"

// Accounting sign style (wraps negatives in parentheses instead of a minus sign)
const accounting = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  currencySign: 'accounting',
});
accounting.format(-420.75); // "($420.75)"

```

---

### 2. Percentages

With `style: 'percent'`, `Intl.NumberFormat` multiplies the input by `100` automatically (`0.125` becomes `12.5%`). Use `minimumFractionDigits` and `maximumFractionDigits` to control precision, and `signDisplay` to show explicit `+` signs for deltas.

```javascript
const percent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  minimumFractionDigits: 1,
  maximumFractionDigits: 2,
});
percent.format(0.8465); // "84.65%"

// Showing positive/negative change indicators (e.g., stock tickers or analytics)
const deltaPercent = new Intl.NumberFormat('en-US', {
  style: 'percent',
  signDisplay: 'exceptZero',
  maximumFractionDigits: 1,
});
deltaPercent.format(0.042);  // "+4.2%"
deltaPercent.format(-0.018); // "-1.8%"
deltaPercent.format(0);      // "0%"

```

---

### 3. Compact Numbers (`1.2K`, `3.4M`, `12L`)

Set `notation: 'compact'` to shorten large numbers for dashboards, follower counts, or chart axes. Use `compactDisplay: 'long'` for full words.

```javascript
const compactShort = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  compactDisplay: 'short',
  maximumFractionDigits: 1,
});
compactShort.format(1_450);       // "1.5K"
compactShort.format(2_800_000);   // "2.8M"

// Locale-aware compact units (e.g., Indian English uses Lakh/Crore)
const compactIndia = new Intl.NumberFormat('en-IN', {
  notation: 'compact',
  compactDisplay: 'short',
});
compactIndia.format(500_000);     // "5L"
compactIndia.format(25_000_000);  // "2.5Cr"

// Long form
const compactLong = new Intl.NumberFormat('en-US', {
  notation: 'compact',
  compactDisplay: 'long',
});
compactLong.format(1_200_000);    // "1.2 million"

```

---

### 4. Physical & Digital Units

Set `style: 'unit'` and provide a standardized ECMAScript `unit` identifier (such as `'kilometer-per-hour'`, `'megabyte'`, `'celsius'`, or `'millisecond'`).

```javascript
const speed = new Intl.NumberFormat('en-US', {
  style: 'unit',
  unit: 'kilometer-per-hour',
  unitDisplay: 'short', // 'short' | 'long' | 'narrow'
});
speed.format(110); // "110 km/h"

const fileSize = new Intl.NumberFormat('en-US', {
  style: 'unit',
  unit: 'gigabyte',
  unitDisplay: 'long',
});
fileSize.format(2.5); // "2.5 gigabytes"

const temp = new Intl.NumberFormat('en-GB', {
  style: 'unit',
  unit: 'celsius',
  unitDisplay: 'narrow',
});
temp.format(24); // "24°C"

```

---

### 5. Advanced Patterns: Ranges, Parts, and Performance

#### Formatting Ranges with `.formatRange()`

Avoid concatenating two formatted strings manually—`.formatRange()` deduplicates repeated currency symbols or units automatically:

```javascript
const priceRange = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
  maximumFractionDigits: 0,
});

priceRange.formatRange(150, 300); // "$150 – $300"

const unitRange = new Intl.NumberFormat('en-US', {
  style: 'unit',
  unit: 'day',
});
unitRange.formatRange(3, 5); // "3–5 days"

```

#### Customizing Styling via `.formatToParts()`

When you need to style the currency symbol, integer, and decimal fraction separately in UI components (such as making cents smaller):

```javascript
const parts = new Intl.NumberFormat('en-US', {
  style: 'currency',
  currency: 'USD',
}).formatToParts(1299.95);

/* Returns:
[
  { type: 'currency', value: '$' },
  { type: 'integer', value: '1,299' },
  { type: 'decimal', value: '.' },
  { type: 'fraction', value: '95' }
]
*/

```

#### Performance Best Practice: Reuse Formatter Instances

Instantiating `new Intl.NumberFormat(...)` parses locale data and options each time. In loops, tables, or React components, cache and reuse the formatter instance (or memoize it by locale + options) rather than calling `number.toLocaleString()` repeatedly inside a render loop.
