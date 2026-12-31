# Add Comma to Number (Thousands Separator)

### 65. Add Comma to Number (Thousands Separator)

```javascript
function addComma(num) {
  const [integerPart, fractionPart] = String(num).split('.');

  // Insert comma before every group of 3 digits from the right
  const formattedInteger = integerPart.replace(/\B(?=(\d{3})+(?!\d))/g, ',');

  return fractionPart !== undefined
    ? `${formattedInteger}.${fractionPart}`
    : formattedInteger;
}

```

---

