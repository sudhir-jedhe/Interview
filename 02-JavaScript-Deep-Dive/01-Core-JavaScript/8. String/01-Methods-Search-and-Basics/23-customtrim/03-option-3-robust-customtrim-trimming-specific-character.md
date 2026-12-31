# Option 3: Robust customTrim (Trimming Specific Character Sets)

#### Option 3: Robust `customTrim` (Trimming Specific Character Sets)

To trim custom characters (like commas, spaces, or dots) from boundaries regardless of their order, use `Set.has()` in a unified outer loop:

```javascript
String.prototype.customTrim = function (charsToTrim = " ") {
  const targetChars = new Set(charsToTrim);
  let start = 0;
  let end = this.length - 1;

  while (start <= end && targetChars.has(this[start])) {
    start++;
  }

  while (end >= start && targetChars.has(this[end])) {
    end--;
  }

  return this.slice(start, end + 1);
};

// Example usage
const str = " ,Hello, World!, ";
console.log(str.customTrim(", ")); // Output: "Hello, World"

```

---

### Comparison Summary

| Method                                 | Correctness         | Performance           | Handles All-Space Strings? | Custom Character Sets?  |
| -------------------------------------- | ------------------- | --------------------- | -------------------------- | ----------------------- |
| **`str.replace(/^[\s...]+.../g, "")`** | 100%                | **Fastest**           | ✅ Yes                      | ❌ Requires custom regex |
| **Two-Pointer Set Scan**               | 100%                | Fast ($O(N)$)         | ✅ Yes                      | ✅ Yes (`Set(chars)`)    |
| **Original Snippet (with `indexOf`)**  | **Broken** (`"\s"`) | Slow ($O(N \cdot M)$) | ❌ Returns original string  | ❌ No                    |

To implement polyfills for **`trimStart()`** (or its legacy alias `trimLeft()`) and **`trimEnd()`** (or `trimRight()`), you can use either a **Regex-based replacement** or a **Two-Pointer Index Scan**.

Both methods strip leading and trailing ECMAScript spec whitespaces (including spaces, tabs, newlines, and non-breaking spaces like `\uFEFF` and `\u00A0`).

---

### Method 1: RegEx-Based Polyfills (Recommended & Standard)

Regular expressions provide the cleanest and fastest implementation for stripping boundary whitespaces.

```javascript
// Whitespace character class including Unicode spaces & BOM
const WHITESPACE_REGEX = /^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g;

// 1. Polyfill String.prototype.trimStart (and legacy trimLeft)
if (!String.prototype.trimStart) {
  const trimStartFn = function () {
    return String(this).replace(/^[\s\uFEFF\xA0]+/, '');
  };

  String.prototype.trimStart = trimStartFn;
  String.prototype.trimLeft = trimStartFn; // Alias for backward compatibility
}

// 2. Polyfill String.prototype.trimEnd (and legacy trimRight)
if (!String.prototype.trimEnd) {
  const trimEndFn = function () {
    return String(this).replace(/[\s\uFEFF\xA0]+$/, '');
  };

  String.prototype.trimEnd = trimEndFn;
  String.prototype.trimRight = trimEndFn; // Alias for backward compatibility
}

```

---

### Method 2: Index-Scanning Polyfills (No RegEx)

If you prefer to avoid regular expression engine calls, use character pointer loops with an $O(1)$ `Set` lookup:

```javascript
const WHITESPACE_SET = new Set([
  ' ', '\t', '\n', '\r', '\v', '\f', '\u00A0', '\uFEFF', '\u3000'
]);

// Polyfill trimStart
if (!String.prototype.trimStart) {
  String.prototype.trimStart = function () {
    const str = String(this);
    let start = 0;

    while (start < str.length && WHITESPACE_SET.has(str[start])) {
      start++;
    }

    return str.slice(start);
  };
  String.prototype.trimLeft = String.prototype.trimStart;
}

// Polyfill trimEnd
if (!String.prototype.trimEnd) {
  String.prototype.trimEnd = function () {
    const str = String(this);
    let end = str.length - 1;

    while (end >= 0 && WHITESPACE_SET.has(str[end])) {
      end--;
    }

    return str.slice(0, end + 1);
  };
  String.prototype.trimRight = String.prototype.trimEnd;
}

```

---

### Verification & Usage Examples

```javascript
const sampleText = "   Hello, World!   ";

console.log(`"${sampleText.trimStart()}"`); 
// Output: "Hello, World!   "

console.log(`"${sampleText.trimEnd()}"`);   
// Output: "   Hello, World!"

console.log(`"${sampleText.trimStart().trimEnd()}"`); 
// Output: "Hello, World!"

```

---

### Key Details for Polyfills

1. **`String(this)` Coercion:** Ensures calling the method on boxed String objects or primitives works safely without throwing errors.
2. **Aliases (`trimLeft` / `trimRight`):** ES2019 standardized `trimStart` and `trimEnd`, but mapped `trimLeft` and `trimRight` as direct aliases for legacy web compatibility.

`String.prototype.padStart()` and `String.prototype.padEnd()` format strings by padding them with another string until they reach a specified target length.

* **`padStart(targetLength [, padString])`**: Adds padding to the **beginning** (left) of the string.
* **`padEnd(targetLength [, padString])`**: Adds padding to the **end** (right) of the string.

---

### Syntax & Parameters

```javascript
str.padStart(targetLength, padString)
str.padEnd(targetLength, padString)

```

1. **`targetLength`**: The total desired length of the resulting string after padding.

* If `targetLength` is **less than or equal to** `str.length`, the original string is returned unchanged.

1. **`padString`** *(Optional)*: The string to pad with. Defaults to a single space (`" "`) if omitted.

* If `padString` is too long to fit exactly within `targetLength`, it will be truncated from the right.

---

### Practical Examples

#### 1. Number Formatting (Dates & Time)

Add leading zeros to single-digit numbers for consistent timestamps or dates:

```javascript
const hours = "9";
const minutes = "5";

const formattedTime = `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}`;
console.log(formattedTime); 
// Output: "09:05"

```

#### 2. Masking Sensitive Information

Mask credit card or account numbers, leaving only the last 4 digits visible:

```javascript
const cardNumber = "4532112398761234";
const last4Digits = cardNumber.slice(-4);

const maskedCard = last4Digits.padStart(cardNumber.length, "*");
console.log(maskedCard); 
// Output: "************1234"

```

#### 3. CLI or Console Text Alignment

Align output columns neatly in a terminal or log display:

```javascript
const items = [
  { name: "Apple", price: "$1.50" },
  { name: "Watermelon", price: "$5.00" },
  { name: "Kiwi", price: "$0.75" },
];

items.forEach((item) => {
  const name = item.name.padEnd(15, ".");
  const price = item.price.padStart(8, " ");
  console.log(`${name}${price}`);
});

/* Output:
Apple..........   $1.50
Watermelon.....   $5.00
Kiwi...........   $0.75
*/

```

#### 4. Truncating Long `padString`

If the padding string exceeds the remaining space required to hit `targetLength`, JavaScript truncates `padString`:

```javascript
const str = "5";

// Only needs 4 extra characters to reach target length of 5
console.log(str.padStart(5, "abcdef")); 
// Output: "abcd5" (Truncates "ef")

```

---

### Key Rules to Remember

| Scenario                         | Behavior                     | Example                                            |
| -------------------------------- | ---------------------------- | -------------------------------------------------- |
| **`targetLength <= str.length`** | Returns original string      | `"hello".padStart(3, "0")` $\rightarrow$ `"hello"` |
| **`padString` omitted**          | Defaults to space `" "`      | `"42".padStart(5)` $\rightarrow$ `"   42"`         |
| **Numeric inputs**               | Must convert to string first | `String(9).padStart(2, "0")` $\rightarrow$ `"09"`  |

`String.prototype.padStart()` and `String.prototype.padEnd()` format strings by padding them with another string until they reach a specified target length.

* **`padStart(targetLength [, padString])`**: Adds padding to the **beginning** (left) of the string.
* **`padEnd(targetLength [, padString])`**: Adds padding to the **end** (right) of the string.

---

### Syntax & Parameters

```javascript
str.padStart(targetLength, padString)
str.padEnd(targetLength, padString)

```

1. **`targetLength`**: The total desired length of the resulting string after padding.

* If `targetLength` is **less than or equal to** `str.length`, the original string is returned unchanged.

1. **`padString`** *(Optional)*: The string to pad with. Defaults to a single space (`" "`) if omitted.

* If `padString` is too long to fit exactly within `targetLength`, it will be truncated from the right.

---

### Practical Examples

#### 1. Number Formatting (Dates & Time)

Add leading zeros to single-digit numbers for consistent timestamps or dates:

```javascript
const hours = "9";
const minutes = "5";

const formattedTime = `${hours.padStart(2, "0")}:${minutes.padStart(2, "0")}`;
console.log(formattedTime); 
// Output: "09:05"

```

#### 2. Masking Sensitive Information

Mask credit card or account numbers, leaving only the last 4 digits visible:

```javascript
const cardNumber = "4532112398761234";
const last4Digits = cardNumber.slice(-4);

const maskedCard = last4Digits.padStart(cardNumber.length, "*");
console.log(maskedCard); 
// Output: "************1234"

```

#### 3. CLI or Console Text Alignment

Align output columns neatly in a terminal or log display:

```javascript
const items = [
  { name: "Apple", price: "$1.50" },
  { name: "Watermelon", price: "$5.00" },
  { name: "Kiwi", price: "$0.75" },
];

items.forEach((item) => {
  const name = item.name.padEnd(15, ".");
  const price = item.price.padStart(8, " ");
  console.log(`${name}${price}`);
});

/* Output:
Apple..........   $1.50
Watermelon.....   $5.00
Kiwi...........   $0.75
*/

```

#### 4. Truncating Long `padString`

If the padding string exceeds the remaining space required to hit `targetLength`, JavaScript truncates `padString`:

```javascript
const str = "5";

// Only needs 4 extra characters to reach target length of 5
console.log(str.padStart(5, "abcdef")); 
// Output: "abcd5" (Truncates "ef")

```

---

### Key Rules to Remember

| Scenario                         | Behavior                     | Example                                            |
| -------------------------------- | ---------------------------- | -------------------------------------------------- |
| **`targetLength <= str.length`** | Returns original string      | `"hello".padStart(3, "0")` $\rightarrow$ `"hello"` |
| **`padString` omitted**          | Defaults to space `" "`      | `"42".padStart(5)` $\rightarrow$ `"   42"`         |
| **Numeric inputs**               | Must convert to string first | `String(9).padStart(2, "0")` $\rightarrow$ `"09"`  |
