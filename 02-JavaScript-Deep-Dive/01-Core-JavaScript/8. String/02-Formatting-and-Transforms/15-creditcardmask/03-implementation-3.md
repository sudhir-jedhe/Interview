# Implementation 3

### **Implementation 3**

```javascript
function maskify(cardNumber) {
  if (cardNumber.length < 6) return cardNumber;

  const typeofCardNumber = typeof cardNumber;

  if (typeof cardNumber !== "string" || typeofCardNumber !== "number") {
    return cardNumber;
  }

  // ...
}
```

This implementation has several problems.

**Problem 1: Incorrect type condition**

```javascript
if (typeof cardNumber !== "string" || typeofCardNumber !== "number")
```

This condition is always true for ordinary string and number inputs.

Use `&&` when checking that a value is neither a string nor a number:

```javascript
if (
  typeof cardNumber !== "string" &&
  typeof cardNumber !== "number"
) {
  return "";
}
```

**Problem 2: Strings are immutable**

```javascript
maskedCardNumber[i] = "#";
```

You cannot change an individual character in a JavaScript string.

Instead, construct a new string using `slice()`, `replace()`, or an array.

**Problem 3: Incorrect masking positions**

Your condition:

```javascript
i === 0 || cardNumber.length - i - 1 <= 4
```

selects the first and last four characters, but then replaces them with `#`. This is the opposite of the requirement.

