# **Format a Phone Number in Human-Readable Format**

## **1. Problem Statement**

Given a phone number as a string, format it into a human-readable pattern:

```plaintext
Input:  "4445556678"
Output: "444-555-6678"
```

We can solve this using either **regular expressions** or **string methods**.

## **2. Approach 1: Using Regular Expressions**

```javascript
const rawPhoneNumber = "4445556678";

function formatPhoneNumber() {
  console.log(rawPhoneNumber.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3"));
}

formatPhoneNumber();

// Output: 444-555-6678
```

### **Explanation**

Regex:

```javascript
/(\d{3})(\d{3})(\d{4})/;
```

| Part    | Meaning        | Match  |
| ------- | -------------- | ------ |
| `\d{3}` | First 3 digits | `444`  |
| `\d{3}` | Next 3 digits  | `555`  |
| `\d{4}` | Last 4 digits  | `6678` |

Parentheses create **capturing groups**.

Replacement:

```javascript
"$1-$2-$3";
```

- `$1` → First group (`444`)
- `$2` → Second group (`555`)
- `$3` → Third group (`6678`)

Final result: `444-555-6678`.

## **3. Approach 2: Using String Methods**

```javascript
const rawPhoneNumber = "4445556678";

function formatPhoneNumber() {
  const formattedPhoneNumber =
    rawPhoneNumber.substr(0, 3) +
    "-" +
    rawPhoneNumber.substr(3, 3) +
    "-" +
    rawPhoneNumber.substr(6, 4);

  console.log(formattedPhoneNumber);
}

formatPhoneNumber();

// Output: 444-555-6678
```

### **Explanation**

| Code                          | Result |
| ----------------------------- | ------ |
| `rawPhoneNumber.substr(0, 3)` | `444`  |
| `rawPhoneNumber.substr(3, 3)` | `555`  |
| `rawPhoneNumber.substr(6, 4)` | `6678` |

**Note:** `substr()` is deprecated. Prefer `slice()` in modern JavaScript.

```javascript
function formatPhoneNumber(phoneNumber) {
  return (
    phoneNumber.slice(0, 3) +
    "-" +
    phoneNumber.slice(3, 6) +
    "-" +
    phoneNumber.slice(6, 10)
  );
}

console.log(formatPhoneNumber("4445556678"));
// 444-555-6678
```

## **4. Recommended Approach: With Validation**

The previous implementations assume the input always contains exactly 10 digits. A production-ready implementation should validate the input first.

```javascript
function formatPhoneNumber(phoneNumber) {
  if (!/^\d{10}$/.test(phoneNumber)) {
    throw new Error("Phone number must contain exactly 10 digits");
  }

  return phoneNumber.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
}

console.log(formatPhoneNumber("4445556678"));
// 444-555-6678
```

## **5. Alternative: Using&#x20;**`match()`**&#x20;and&#x20;**`join()`

```javascript
function formatPhoneNumber(phoneNumber) {
  const matchedDigitGroups = phoneNumber.match(/^(\d{3})(\d{3})(\d{4})$/);

  if (!matchedDigitGroups) {
    throw new Error("Invalid phone number");
  }

  return matchedDigitGroups.slice(1).join("-");
}

console.log(formatPhoneNumber("4445556678"));
// 444-555-6678
```

## **6. Complexity Analysis**

Let `n` be the length of the phone number.

| Approach             | Time | Space |
| -------------------- | ---- | ----- |
| Regex + replace      | O(n) | O(n)  |
| `slice()`            | O(n) | O(n)  |
| `match()` + `join()` | O(n) | O(n)  |

For a fixed 10-digit input, these operations take constant practical time and space.

## **7. Interview Follow-up Questions**

1. How would you format an international phone number with a country code?
2. How would you support different formats such as `(444) 555-6678`?
3. How would you remove spaces, brackets, and hyphens before formatting?
4. How would you format a phone number while the user types?
5. What is the difference between `slice()`, `substring()`, and `substr()`?
6. What is the difference between `replace()` and `replaceAll()`?
7. How would you handle phone numbers with fewer or more than 10 digits?
8. How would you preserve a leading `+` country code?
9. Why should phone numbers generally be stored as strings rather than numbers?
10. How would you write Jest unit tests for this function?

**Interview recommendation:** Use regex for grouping and validation, and `slice()` when you want straightforward positional extraction. Always validate the input before formatting.

# **Phone Number Formatting – Interview Follow-up Questions**

## **1. How would you format an international phone number with a country code?**

Use a string because phone numbers can contain a leading `+`.

```javascript
function formatInternationalNumber(phoneNumber) {
  const extractedDigits = phoneNumber.replace(/\D/g, "");

  if (extractedDigits.length < 10 || extractedDigits.length > 15) {
    throw new Error("Invalid phone number length");
  }

  return `+${extractedDigits}`;
}

console.log(formatInternationalNumber("+91 98765 43210"));
// +919876543210
```

This normalizes the input but does not validate whether the country code and national number are valid.

For real international validation and formatting, use a phone-number library such as Google's `libphonenumber`.

## **2. How would you support different formats such as&#x20;**`(444) 555-6678`**?**

First normalize the input, then apply the desired output format.

```javascript
function formatPhoneNumber(phoneNumber) {
  const extractedDigits = phoneNumber.replace(/\D/g, "");

  if (extractedDigits.length !== 10) {
    throw new Error("Enter a 10-digit phone number");
  }

  return `(${extractedDigits.slice(0, 3)}) ${extractedDigits.slice(3, 6)}-${extractedDigits.slice(6)}`;
}

console.log(formatPhoneNumber("4445556678"));
// (444) 555-6678

console.log(formatPhoneNumber("(444) 555-6678"));
// (444) 555-6678
```

## **3. How would you remove spaces, brackets, and hyphens before formatting?**

Use `replace()` with a regular expression.

```javascript
const rawPhoneNumber = "+91 (98765)-43210";

const cleanedPhoneNumber = rawPhoneNumber.replace(/[()\s-]/g, "");

console.log(cleanedPhoneNumber);
// +919876543210
```

Alternatively, remove everything except digits and an optional leading `+`:

```javascript
function cleanPhoneNumber(phoneNumber) {
  return phoneNumber.replace(/[^\d+]/g, "");
}

console.log(cleanPhoneNumber("+91 (98765)-43210"));
// +919876543210
```

Note that this second version does not validate that `+` appears only once at the beginning.

## **4. How would you format a phone number while the user types?**

Use an input handler and format the digits entered so far.

```javascript
function formatPhoneAsYouType(inputValue) {
  const extractedDigits = inputValue.replace(/\D/g, "").slice(0, 10);

  if (extractedDigits.length <= 3) {
    return extractedDigits;
  }

  if (extractedDigits.length <= 6) {
    return `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3)}`;
  }

  return `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3, 6)}-${extractedDigits.slice(6)}`;
}

console.log(formatPhoneAsYouType("444"));
// 444

console.log(formatPhoneAsYouType("444555"));
// 444-555

console.log(formatPhoneAsYouType("4445556678"));
// 444-555-6678
```

**React example:**

```javascript
import { useState } from "react";

function PhoneInput() {
  const [phoneNumber, setPhoneNumber] = useState("");

  const handlePhoneChange = (event) => {
    setPhoneNumber(formatPhoneAsYouType(event.target.value));
  };

  return (
    <input
      type="tel"
      value={phoneNumber}
      onChange={handlePhoneChange}
      placeholder="444-555-6678"
    />
  );
}
```

**Senior interview considerations:**

- Cursor position should remain stable when inserting formatting characters.
- Backspace should behave naturally around separators.
- Paste should work with formatted and unformatted input.
- Avoid losing the leading country code.
- Do not treat visual formatting as phone-number validation.

## **5. What is the difference between&#x20;**`slice()`**,&#x20;**`substring()`**, and&#x20;**`substr()`**?**

| Feature         | `slice()`       | `substring()` | `substr()`      |
| --------------- | --------------- | ------------- | --------------- |
| Parameters      | Start, end      | Start, end    | Start, length   |
| Negative start  | Counts from end | Treated as 0  | Counts from end |
| Negative end    | Counts from end | Treated as 0  | Not applicable  |
| Swaps start/end | No              | Yes           | No              |
| Status          | Recommended     | Supported     | Deprecated      |

Example:

```javascript
const languageName = "JavaScript";

console.log(languageName.slice(0, 4));
// Java

console.log(languageName.substring(4, 0));
// Java

console.log(languageName.substr(4, 6));
// Script
```

Remember:

- `slice()` uses start and end positions.
- `substring()` swaps arguments when start is greater than end.
- `substr()` uses start position and length and is deprecated.

## **6. What is the difference between&#x20;**`replace()`**&#x20;and&#x20;**`replaceAll()`**?**

`replace()` replaces the first matching occurrence when given a string.

```javascript
const phoneNumberWithExtraSegment = "444-555-6678-999";

console.log(phoneNumberWithExtraSegment.replace("-", ""));
// 444555-6678-999
```

`replaceAll()` replaces all matching occurrences.

```javascript
const phoneNumberWithExtraSegment = "444-555-6678-999";

console.log(phoneNumberWithExtraSegment.replaceAll("-", ""));
// 4445556678999
```

With regular expressions:

```javascript
const formattedPhoneNumber = "444-555-6678";

console.log(formattedPhoneNumber.replace(/-/g, ""));
// 4445556678

console.log(formattedPhoneNumber.replaceAll(/-/g, ""));
// 4445556678
```

Important: `replaceAll()` requires a global regular expression when its pattern is a RegExp. Without `g`, it throws a `TypeError`.

## **7. How would you handle phone numbers with fewer or more than 10 digits?**

Validate the input before formatting.

```javascript
function formatPhoneNumber(phoneNumber) {
  const extractedDigits = phoneNumber.replace(/\D/g, "");

  if (extractedDigits.length < 10) {
    return "Phone number is too short";
  }

  if (extractedDigits.length > 10) {
    return "Phone number is too long";
  }

  return `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3, 6)}-${extractedDigits.slice(6)}`;
}

console.log(formatPhoneNumber("4445556678"));
// 444-555-6678

console.log(formatPhoneNumber("444555"));
// Phone number is too short
```

For international numbers, a fixed 10-digit restriction is not appropriate. Define validation according to the country and numbering plan.

## **8. How would you preserve a leading&#x20;**`+`**&#x20;country code?**

Separate the country-code prefix from the national number according to a known format.

For example, if the input is an Indian number:

```javascript
function formatIndianNumber(phoneNumber) {
  const cleanedPhoneNumber = phoneNumber.replace(/[^\d+]/g, "");

  const matchedParts = cleanedPhoneNumber.match(/^\+91(\d{10})$/);

  if (!matchedParts) {
    throw new Error("Invalid Indian phone number format");
  }

  const nationalNumber = matchedParts[1];

  return `+91 ${nationalNumber.slice(0, 5)} ${nationalNumber.slice(5)}`;
}

console.log(formatIndianNumber("+91 98765 43210"));
// +91 98765 43210
```

The country code should not be removed accidentally when cleaning the input.

## **9. Why should phone numbers generally be stored as strings rather than numbers?**

Phone numbers are identifiers, not quantities.

Consider:

```javascript
const phoneNumberString = "0987654321";
const numericPhoneNumber = 987654321;

console.log(phoneNumberString); // 0987654321
console.log(numericPhoneNumber); // 987654321
```

Converting to a number removes leading zeros.

Other reasons:

- Phone numbers may contain `+`.
- They may contain formatting characters.
- Arithmetic operations are not meaningful.
- Number types have precision limitations.
- Phone numbers can have different lengths.

**Recommendation:** Store phone numbers as normalized strings and keep display formatting separate.

## **10. How would you write Jest unit tests for this function?**

Implementation:

```javascript
export function formatPhoneNumber(phoneNumber) {
  if (typeof phoneNumber !== "string") {
    throw new TypeError("Phone number must be a string");
  }

  const extractedDigits = phoneNumber.replace(/\D/g, "");

  if (!/^\d{10}$/.test(extractedDigits)) {
    throw new Error("Invalid phone number");
  }

  return extractedDigits.replace(/(\d{3})(\d{3})(\d{4})/, "$1-$2-$3");
}
```

Jest tests:

```javascript
import { formatPhoneNumber } from "./phone";

describe("formatPhoneNumber", () => {
  test("formats a 10-digit number", () => {
    expect(formatPhoneNumber("4445556678")).toBe("444-555-6678");
  });

  test("handles spaces and hyphens", () => {
    expect(formatPhoneNumber("444 555-6678")).toBe("444-555-6678");
  });

  test("handles parentheses", () => {
    expect(formatPhoneNumber("(444) 555-6678")).toBe("444-555-6678");
  });

  test("rejects fewer than 10 digits", () => {
    expect(() => formatPhoneNumber("444555")).toThrow("Invalid phone number");
  });

  test("rejects more than 10 digits", () => {
    expect(() => formatPhoneNumber("444555667899")).toThrow(
      "Invalid phone number",
    );
  });

  test("rejects non-string input", () => {
    expect(() => formatPhoneNumber(4445556678)).toThrow(TypeError);
  });
});
```

## **Important interview summary**

| Topic                 | Key takeaway                                 |
| --------------------- | -------------------------------------------- |
| International numbers | Preserve country code and `+`                |
| Input formatting      | Format progressively                         |
| Cleaning              | Use regex                                    |
| `slice()`             | Preferred for positional extraction          |
| `replace()`           | First match for string patterns              |
| `replaceAll()`        | All matches                                  |
| Validation            | Validate length and country rules            |
| Storage               | Use strings                                  |
| Testing               | Include valid, invalid, and formatted inputs |

## **More advanced interview challenges**

1. Build a reusable phone formatter supporting multiple countries.
2. Implement a React phone input with cursor-position preservation.
3. Implement formatting without regular expressions.
4. Build a phone-number validator that distinguishes formatting from actual validity.
5. Implement a formatter that supports extensions such as `ext. 123`.

# **Advanced JavaScript Phone Number Challenges**

These five problems cover reusable formatting, React input handling, validation, string manipulation, and international phone-number support.

One important distinction for interviews:

- **Formatting** changes how a phone number is displayed.
- **Validation** checks whether the number follows a country's numbering rules.
- **Verification** confirms that the user actually controls the phone number, typically through an OTP.

A number can be formatted correctly but still be invalid.

## **1. Build a reusable phone formatter supporting multiple countries**

### **Problem Statement**

Create a reusable function that formats phone numbers according to a selected country.

Examples:

| Country | Input         | Expected output   |
| ------- | ------------- | ----------------- |
| US      | `4445556678`  | `(444) 555-6678`  |
| India   | `9876543210`  | `+91 98765 43210` |
| UK      | `02079460000` | `020 7946 0000`   |

### **Approach**

Maintain country-specific formatting configuration instead of hardcoding formatting logic inside the function.

**Implementation:**

```javascript
const countryFormats = {
  US: {
    countryCode: "+1",
    format: (phoneDigits) => {
      if (phoneDigits.length !== 10) return null;

      return `(${phoneDigits.slice(0, 3)}) ${phoneDigits.slice(3, 6)}-${phoneDigits.slice(6)}`;
    },
  },

  IN: {
    countryCode: "+91",
    format: (phoneDigits) => {
      if (phoneDigits.length !== 10) return null;

      return `${phoneDigits.slice(0, 5)} ${phoneDigits.slice(5)}`;
    },
  },

  UK: {
    countryCode: "+44",
    format: (phoneDigits) => {
      if (phoneDigits.length !== 11) return null;

      return `${phoneDigits.slice(0, 3)} ${phoneDigits.slice(3, 7)} ${phoneDigits.slice(7)}`;
    },
  },
};

function formatPhoneNumber(phoneNumber, countryCodeKey) {
  const countryFormatConfig = countryFormats[countryCodeKey];

  if (!countryFormatConfig) {
    throw new Error("Unsupported country");
  }

  const extractedDigits = phoneNumber.replace(/\D/g, "");
  const formattedNationalNumber = countryFormatConfig.format(extractedDigits);

  if (!formattedNationalNumber) {
    throw new Error("Invalid phone number length");
  }

  return countryCodeKey === "US"
    ? formattedNationalNumber
    : `${countryFormatConfig.countryCode} ${formattedNationalNumber}`;
}

console.log(formatPhoneNumber("4445556678", "US"));
// (444) 555-6678

console.log(formatPhoneNumber("9876543210", "IN"));
// +91 98765 43210

console.log(formatPhoneNumber("02079460000", "UK"));
// +44 020 7946 0000
```

**Important limitation:** This is a demonstration of country-specific formatting, not a complete international numbering implementation. The UK example also illustrates why simply prepending a country code can be incorrect: a national trunk prefix may need to be removed when converting to international format.

For production, use Google's `libphonenumber` or its JavaScript port, `libphonenumber-js`.

### **Complexity**

- Time: O(n)
- Space: O(n)

## **2. Implement a React phone input with cursor-position preservation**

### **Problem Statement**

When a user types:

```plaintext
4445556678
```

The input becomes:

```plaintext
444-555-6678
```

But inserting hyphens can move the cursor unexpectedly.

We need to preserve the cursor position relative to the actual digits.

### **Solution**

The key idea is:

1. Count how many digits are before the cursor.
2. Format the complete input.
3. Find the position immediately after the same number of digits.
4. Restore the cursor using `setSelectionRange()`.

**React implementation:**

```javascript
import { useLayoutEffect, useRef, useState } from "react";

function formatUSPhoneNumber(phoneDigits) {
  const cappedDigits = phoneDigits.slice(0, 10);

  if (cappedDigits.length <= 3) return cappedDigits;
  if (cappedDigits.length <= 6) {
    return `${cappedDigits.slice(0, 3)}-${cappedDigits.slice(3)}`;
  }

  return `${cappedDigits.slice(0, 3)}-${cappedDigits.slice(3, 6)}-${cappedDigits.slice(6)}`;
}

function countDigits(phoneText) {
  return phoneText.replace(/\D/g, "").length;
}

function findCaretPosition(formattedPhoneNumber, targetDigitCount) {
  if (targetDigitCount === 0) return 0;

  let matchedDigitCount = 0;

  for (
    let charIndex = 0;
    charIndex < formattedPhoneNumber.length;
    charIndex++
  ) {
    if (/\d/.test(formattedPhoneNumber[charIndex])) {
      matchedDigitCount++;
    }

    if (matchedDigitCount === targetDigitCount) {
      return charIndex + 1;
    }
  }

  return formattedPhoneNumber.length;
}

export default function PhoneInput() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const phoneInputRef = useRef(null);
  const pendingCaretPositionRef = useRef(null);

  function handlePhoneChange(event) {
    const inputElement = event.target;
    const cursorPosition =
      inputElement.selectionStart ?? inputElement.value.length;

    const digitsBeforeCursor = countDigits(
      inputElement.value.slice(0, cursorPosition),
    );

    const extractedDigits = inputElement.value.replace(/\D/g, "");
    const formattedPhoneNumber = formatUSPhoneNumber(extractedDigits);

    pendingCaretPositionRef.current = findCaretPosition(
      formattedPhoneNumber,
      digitsBeforeCursor,
    );

    setPhoneNumber(formattedPhoneNumber);
  }

  useLayoutEffect(() => {
    if (pendingCaretPositionRef.current !== null && phoneInputRef.current) {
      phoneInputRef.current.setSelectionRange(
        pendingCaretPositionRef.current,
        pendingCaretPositionRef.current,
      );

      pendingCaretPositionRef.current = null;
    }
  }, [phoneNumber]);

  return (
    <input
      ref={phoneInputRef}
      type="tel"
      value={phoneNumber}
      onChange={handlePhoneChange}
      placeholder="444-555-6678"
    />
  );
}
```

### **How cursor preservation works**

Suppose the user enters:

```plaintext
444555
```

The formatted result is:

```plaintext
444-555
```

If the cursor was after the sixth digit, we count six digits before the cursor.

After formatting, we locate the sixth digit and restore the cursor immediately after it.

**Important interview edge cases:**

- Typing in the middle of the number.
- Pasting a formatted number.
- Deleting digits around separators.
- Selecting and replacing a range.
- Mobile keyboard input.
- Changing the country while editing.

This implementation handles basic cursor preservation. A production-grade phone input needs more sophisticated handling of selection ranges and deletion around formatting characters. For example, deleting a hyphen should have predictable behavior rather than unexpectedly deleting an adjacent digit.

## **3. Implement formatting without regular expressions**

### **Problem Statement**

Format:

```plaintext
Input:  4445556678
Output: 444-555-6678
```

Do not use regular expressions.

### **Solution**

Use a loop and character comparisons.

```javascript
function formatPhoneNumber(phoneNumber) {
  let numericDigits = "";

  // Keep only numeric characters.
  for (let charIndex = 0; charIndex < phoneNumber.length; charIndex++) {
    const currentChar = phoneNumber[charIndex];

    if (currentChar >= "0" && currentChar <= "9") {
      numericDigits += currentChar;
    }
  }

  if (numericDigits.length !== 10) {
    throw new Error("Phone number must contain 10 digits");
  }

  let formattedPhoneNumber = "";

  for (
    let digitIndex = 0;
    digitIndex < numericDigits.length;
    digitIndex++
  ) {
    if (digitIndex === 3 || digitIndex === 6) {
      formattedPhoneNumber += "-";
    }

    formattedPhoneNumber += numericDigits[digitIndex];
  }

  return formattedPhoneNumber;
}

console.log(formatPhoneNumber("(444) 555-6678"));
// 444-555-6678
```

### **Step-by-step execution**

| Index | Digit | Action     | Result       |
| ----- | ----- | ---------- | ------------ |
| 0     | 4     | Append     | 4            |
| 1     | 4     | Append     | 44           |
| 2     | 4     | Append     | 444          |
| 3     | 5     | Add hyphen | 444-5        |
| 4     | 5     | Append     | 444-55       |
| 5     | 5     | Append     | 444-555      |
| 6     | 6     | Add hyphen | 444-555-6    |
| 7     | 6     | Append     | 444-555-66   |
| 8     | 7     | Append     | 444-555-667  |
| 9     | 8     | Append     | 444-555-6678 |

### **Complexity**

- Time: O(n)
- Space: O(n)

The solution uses neither `replace()` nor regex.

## **4. Build a phone-number validator that distinguishes formatting from actual validity**

### **Problem Statement**

Consider these inputs:

```plaintext
444-555-6678
4445556678
(444) 555-6678
1234567890
```

The first three have different formatting but can represent the same number.

The fourth may have the correct number of digits but is not necessarily a valid assigned number.

We need to distinguish:

1. Formatting validity.
2. Structural validity.
3. Actual numbering-plan validity.
4. Number ownership verification.

### **Recommended production solution**

Use `libphonenumber-js`.

Install:

```bash
npm install libphonenumber-js
```

Implementation:

```javascript
import { parsePhoneNumberFromString } from "libphonenumber-js";

function validatePhoneNumber(phoneNumber, countryCode) {
  const parsedPhoneNumber = parsePhoneNumberFromString(
    phoneNumber,
    countryCode,
  );

  if (!parsedPhoneNumber) {
    return {
      valid: false,
      message: "Unable to parse phone number",
    };
  }

  if (!parsedPhoneNumber.isPossible()) {
    return {
      valid: false,
      message: "Invalid phone number length",
    };
  }

  if (!parsedPhoneNumber.isValid()) {
    return {
      valid: false,
      message: "Invalid phone number",
    };
  }

  return {
    valid: true,
    country: parsedPhoneNumber.country,
    countryCode: `+${parsedPhoneNumber.countryCallingCode}`,
    internationalFormat: parsedPhoneNumber.formatInternational(),
    nationalFormat: parsedPhoneNumber.formatNational(),
    number: parsedPhoneNumber.number,
  };
}

console.log(validatePhoneNumber("+919876543210", "IN"));
```

### **Difference between validation methods**

| Method           | What it checks                                  |
| ---------------- | ----------------------------------------------- |
| Regex            | Input pattern                                   |
| Digit count      | Number of digits                                |
| `isPossible()`   | Whether length is plausible                     |
| `isValid()`      | Whether it matches numbering-plan metadata      |
| OTP verification | Whether the user can receive and confirm a code |

Even `isValid()` does not prove that a number is currently assigned, reachable, or owned by the user.

**Senior interview point:** Never treat a regex matching ten digits as proof that a phone number is valid.

## **5. Implement a formatter that supports extensions such as&#x20;**`ext. 123`

### **Problem Statement**

Some phone numbers contain an extension.

Examples:

```plaintext
Input:  4445556678 ext. 123
Output: 444-555-6678 ext. 123

Input:  (444) 555-6678 x123
Output: 444-555-6678 ext. 123

Input:  4445556678 #123
Output: 444-555-6678 ext. 123
```

### **Solution using regular expressions**

```javascript
function formatPhoneWithExtension(phoneNumber) {
  const extensionMatch = phoneNumber.match(/(?:ext\.?|x|#)\s*(\d+)$/i);

  const extensionDigits = extensionMatch ? extensionMatch[1] : "";

  const mainPhonePart = extensionMatch
    ? phoneNumber.slice(0, extensionMatch.index)
    : phoneNumber;

  const extractedDigits = mainPhonePart.replace(/\D/g, "");

  if (extractedDigits.length !== 10) {
    throw new Error("Invalid phone number");
  }

  const formattedMainNumber =
    `${extractedDigits.slice(0, 3)}-` +
    `${extractedDigits.slice(3, 6)}-` +
    `${extractedDigits.slice(6)}`;

  return extensionDigits
    ? `${formattedMainNumber} ext. ${extensionDigits}`
    : formattedMainNumber;
}

console.log(formatPhoneWithExtension("4445556678 ext. 123"));
// 444-555-6678 ext. 123

console.log(formatPhoneWithExtension("(444) 555-6678 x123"));
// 444-555-6678 ext. 123

console.log(formatPhoneWithExtension("4445556678 #123"));
// 444-555-6678 ext. 123
```

### **Explanation**

1. Identify the extension using `match()`.
2. Extract the extension digits.
3. Remove the extension from the original string.
4. Extract the main phone number digits.
5. Validate the main number.
6. Format the main number.
7. Append the extension.

### **Complexity**

- Time: O(n)
- Space: O(n)

## **6. Interview comparison: all five challenges**

| Challenge          | Main concept                    | Important consideration        |
| ------------------ | ------------------------------- | ------------------------------ |
| Multiple countries | Configuration-driven formatting | Country-specific rules         |
| React input        | Refs and cursor management      | Selection preservation         |
| No regex           | String traversal                | Character comparisons          |
| Phone validation   | Numbering-plan metadata         | Format isn't validity          |
| Extensions         | Parsing and normalization       | Separate extension from number |

## **7. Additional senior-level edge cases**

These are particularly useful in senior JavaScript and React interviews:

1. What happens when a user changes the country after entering a complete phone number?
2. How would you support pasted numbers containing country codes?
3. How would you prevent an infinite update loop in a controlled React input?
4. How would you handle IME composition events?
5. How would you preserve both `selectionStart` and `selectionEnd`?
6. How would you avoid formatting on every keystroke while still validating?
7. How would you handle a phone number that is valid in multiple countries?
8. How would you handle extensions independently from the main number?
9. How would you avoid accepting malformed country-code combinations?
10. How would you test the component using React Testing Library?

**Recommended architecture for a production application:**

**Phone Input Component**

Typing, pasting, cursor handling

**Normalization Layer**

Separate country code, national number and extension

**Phone Number Library**

Parsing, formatting and numbering-plan validation

**Application / API**

Store normalized number and extension separately; verify ownership when required.

This separation makes the implementation reusable, testable, and easier to maintain.

# **Advanced React Phone Input – Senior Interview Answers**

These questions focus on building a production-quality phone input that supports international numbers, country switching, cursor management, validation, and testing.

The most important architectural decision is to **keep the phone number's actual value separate from its displayed formatting**.

For example:

**User input**

# **+91 98765 43210**

**Normalized value**\
`+919876543210`

**Country**\
`IN`

**Extension**\
`123`

**Display value**\
`+91 98765 43210 ext. 123`

This separation avoids many React input bugs.

## **1. What happens when a user changes the country after entering a complete phone number?**

### **Problem**

Suppose the user enters an Indian number:

```plaintext
Country: India (+91)
Phone:   98765 43210
```

Then changes the country to the US.

We should not blindly reinterpret the existing digits as a US number.

### **Recommended behavior**

1. Preserve the existing international number if it has already been parsed.
2. Change the selected country.
3. Reformat the number according to the new display context.
4. Validate whether the number is compatible with the selected country.
5. If the number is incompatible, show a validation message rather than silently changing its digits.

**React example using&#x20;**`libphonenumber-js`**:**

```javascript
import { useState } from "react";
import { parsePhoneNumberFromString } from "libphonenumber-js";

function PhoneCountryInput() {
  const [selectedCountry, setSelectedCountry] = useState("IN");
  const [phoneNumber, setPhoneNumber] = useState("");
  const [validationError, setValidationError] = useState("");

  function handleCountryChange(event) {
    const nextCountry = event.target.value;
    setSelectedCountry(nextCountry);

    if (!phoneNumber) {
      setValidationError("");
      return;
    }

    const parsedPhoneNumber = parsePhoneNumberFromString(phoneNumber);

    if (!parsedPhoneNumber) {
      setValidationError("Invalid phone number");
      return;
    }

    if (parsedPhoneNumber.country !== nextCountry) {
      setValidationError("Number does not belong to selected country");
      return;
    }

    setPhoneNumber(parsedPhoneNumber.formatNational());
    setValidationError("");
  }

  return (
    <>
      <select value={selectedCountry} onChange={handleCountryChange}>
        <option value="IN">India</option>
        <option value="US">USA</option>
        <option value="GB">UK</option>
      </select>

      <input
        type="tel"
        value={phoneNumber}
        onChange={(event) => setPhoneNumber(event.target.value)}
      />

      {validationError && <p role="alert">{validationError}</p>}
    </>
  );
}
```

This is an illustrative policy. A more flexible application can preserve the international number and let the user explicitly choose whether to reinterpret it or keep its original country.

**Interview takeaway:** Country switching must be a deliberate state transition, not simply a formatting operation.

## **2. How would you support pasted numbers containing country codes?**

Users may paste:

```plaintext
+919876543210
+1 444 555 6678
+44 20 7946 0000
```

Use a phone-number parser instead of assuming the selected country determines the number's country.

```javascript
import { parsePhoneNumberFromString } from "libphonenumber-js";

function parsePastedPhone(pastedValue, selectedCountry) {
  const trimmedInput = pastedValue.trim();

  const hasInternationalPrefix = trimmedInput.startsWith("+");

  const parsedPhoneNumber = parsePhoneNumberFromString(
    trimmedInput,
    hasInternationalPrefix ? undefined : selectedCountry,
  );

  if (!parsedPhoneNumber) {
    return {
      valid: false,
      error: "Unable to parse phone number",
    };
  }

  return {
    valid: parsedPhoneNumber.isValid(),
    country: parsedPhoneNumber.country,
    internationalNumber: parsedPhoneNumber.number,
    nationalNumber: parsedPhoneNumber.nationalNumber,
    display: parsedPhoneNumber.formatInternational(),
  };
}

console.log(parsePastedPhone("+919876543210", "US"));
```

Notice that an explicit `+91` takes precedence over the currently selected US country.

**Important:** Do not remove every non-digit character before parsing. Doing so can destroy the `+` prefix and make an international number ambiguous.

## **3. How would you prevent an infinite update loop in a controlled React input?**

### **Problem**

A common mistake is updating state from an effect that depends on the same state.

```javascript
// Avoid this pattern.
useEffect(() => {
  setPhoneNumber(formatPhoneNumber(phoneNumber));
}, [phoneNumber]);
```

This can repeatedly trigger updates if the formatter returns a new value each time or is not idempotent.

### **Solution 1: Format inside the event handler**

```javascript
function PhoneInput() {
  const [phoneNumber, setPhoneNumber] = useState("");

  function handlePhoneChange(event) {
    const extractedDigits = event.target.value.replace(/\D/g, "");

    const formattedPhoneNumber =
      extractedDigits.length > 6
        ? `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3, 6)}-${extractedDigits.slice(6, 10)}`
        : extractedDigits.length > 3
          ? `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3)}`
          : extractedDigits;

    setPhoneNumber((previousPhoneNumber) =>
      previousPhoneNumber === formattedPhoneNumber
        ? previousPhoneNumber
        : formattedPhoneNumber,
    );
  }

  return <input value={phoneNumber} onChange={handlePhoneChange} />;
}
```

### **Solution 2: Make formatting idempotent**

A formatter should satisfy:

```javascript
formatPhone(formatPhone(inputValue)) === formatPhone(inputValue);
```

For example:

```javascript
const firstFormattedPhone = formatPhoneNumber("4445556678");
const secondFormattedPhone = formatPhoneNumber(firstFormattedPhone);

console.log(firstFormattedPhone === secondFormattedPhone);
```

This prevents formatting from repeatedly changing an already formatted value.

**Interview takeaway:** Prefer event-driven state updates for user input. Use effects for synchronization with external systems, not for transformations that can happen directly in an event handler.

## **4. How would you handle IME composition events?**

### **Problem**

IME (Input Method Editor) is used to enter characters through input methods, such as Japanese, Chinese, and other language keyboards.

While the user is composing text, React should not immediately replace the input value with a formatted version.

Otherwise, the composition process can be interrupted.

### **Solution**

Use two events:

- `onCompositionStart`: Pause formatting.
- `onCompositionEnd`: Resume formatting and process the completed input.

```javascript
import { useState } from "react";

function PhoneInput() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [isComposing, setIsComposing] = useState(false);

  function formatPhoneNumber(rawInputValue) {
    const extractedDigits = rawInputValue.replace(/\D/g, "").slice(0, 10);

    if (extractedDigits.length <= 3) return extractedDigits;
    if (extractedDigits.length <= 6) {
      return `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3)}`;
    }

    return `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3, 6)}-${extractedDigits.slice(6)}`;
  }

  function handlePhoneChange(event) {
    const inputValue = event.target.value;

    if (isComposing || event.nativeEvent.isComposing) {
      setPhoneNumber(inputValue);
      return;
    }

    setPhoneNumber(formatPhoneNumber(inputValue));
  }

  function handleCompositionEnd(event) {
    setIsComposing(false);
    setPhoneNumber(formatPhoneNumber(event.currentTarget.value));
  }

  return (
    <input
      type="tel"
      value={phoneNumber}
      onChange={handlePhoneChange}
      onCompositionStart={() => setIsComposing(true)}
      onCompositionEnd={handleCompositionEnd}
    />
  );
}
```

**Interview takeaway:** Don't transform input while the browser is in the middle of an IME composition session.

## **5. How would you preserve both&#x20;**`selectionStart`**&#x20;and&#x20;**`selectionEnd`**?**

### **Problem**

Suppose the user selects a portion of the phone number:

```plaintext
444-555-6678
    ^---^
```

After formatting, we need to preserve the selection, not just the cursor position.

### **Approach**

Instead of preserving raw character positions, preserve the number of digits before each selection boundary.

For example:

```plaintext
Before formatting: 4445556678
Selection:             ^---^

After formatting: 444-555-6678
Selection:              ^---^
```

### **Implementation**

```javascript
function countDigitsBefore(phoneText, cursorPosition) {
  let matchedDigitCount = 0;

  for (let charIndex = 0; charIndex < cursorPosition; charIndex++) {
    if (phoneText[charIndex] >= "0" && phoneText[charIndex] <= "9") {
      matchedDigitCount++;
    }
  }

  return matchedDigitCount;
}

function findPositionByDigitCount(phoneText, targetDigitCount) {
  if (targetDigitCount === 0) return 0;

  let matchedDigitCount = 0;

  for (let charIndex = 0; charIndex < phoneText.length; charIndex++) {
    if (phoneText[charIndex] >= "0" && phoneText[charIndex] <= "9") {
      matchedDigitCount++;
    }

    if (matchedDigitCount === targetDigitCount) {
      return charIndex + 1;
    }
  }

  return phoneText.length;
}
```

React implementation:

```javascript
import { useLayoutEffect, useRef, useState } from "react";

function PhoneInput() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const phoneInputRef = useRef(null);
  const pendingSelectionRef = useRef(null);

  function formatPhoneNumber(rawInputValue) {
    const extractedDigits = rawInputValue.replace(/\D/g, "").slice(0, 10);

    if (extractedDigits.length <= 3) return extractedDigits;

    if (extractedDigits.length <= 6) {
      return `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3)}`;
    }

    return `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3, 6)}-${extractedDigits.slice(6)}`;
  }

  function handlePhoneChange(event) {
    const inputElement = event.target;
    const currentValue = inputElement.value;

    const selectionStart = inputElement.selectionStart ?? currentValue.length;
    const selectionEnd = inputElement.selectionEnd ?? selectionStart;

    const digitsBeforeStart = countDigitsBefore(currentValue, selectionStart);
    const digitsBeforeEnd = countDigitsBefore(currentValue, selectionEnd);

    const formattedPhoneNumber = formatPhoneNumber(currentValue);

    pendingSelectionRef.current = {
      start: findPositionByDigitCount(formattedPhoneNumber, digitsBeforeStart),
      end: findPositionByDigitCount(formattedPhoneNumber, digitsBeforeEnd),
    };

    setPhoneNumber(formattedPhoneNumber);
  }

  useLayoutEffect(() => {
    const pendingSelection = pendingSelectionRef.current;
    const inputElement = phoneInputRef.current;

    if (!pendingSelection || !inputElement) return;

    inputElement.setSelectionRange(
      pendingSelection.start,
      pendingSelection.end,
    );
    pendingSelectionRef.current = null;
  }, [phoneNumber]);

  return (
    <input
      ref={phoneInputRef}
      type="tel"
      value={phoneNumber}
      onChange={handlePhoneChange}
    />
  );
}
```

### **Why use&#x20;**`useLayoutEffect()`**?**

React first updates the DOM and then runs layout effects before the browser paints.

Restoring the selection in `useLayoutEffect()` reduces visible cursor jumps.

**Important edge case:** If the selection starts and ends inside formatting separators, digit-based mapping can collapse or shift the selection. A production implementation should define how separator-only selections behave and test backward selections as well.

## **6. How would you avoid formatting on every keystroke while still validating?**

### **Problem**

Formatting every keystroke can make editing difficult.

For example, a user may want to enter:

```plaintext
4445556678
```

without hyphens being inserted while typing.

### **Recommended approach**

Use three separate values or stages:

1. Draft input: what the user is currently typing.
2. Validation: whether the draft represents a valid number.
3. Display formatting: applied on blur or submission.

```javascript
import { useState } from "react";
import { parsePhoneNumberFromString } from "libphonenumber-js";

function PhoneInput() {
  const [draftPhoneInput, setDraftPhoneInput] = useState("");
  const [formattedPhoneNumber, setFormattedPhoneNumber] = useState("");
  const [validationError, setValidationError] = useState("");

  function validatePhoneNumber(phoneInput) {
    const parsedPhoneNumber = parsePhoneNumberFromString(phoneInput, "IN");

    if (!parsedPhoneNumber || !parsedPhoneNumber.isPossible()) {
      setValidationError("Please enter a possible phone number");
      return null;
    }

    if (!parsedPhoneNumber.isValid()) {
      setValidationError("Invalid phone number");
      return null;
    }

    setValidationError("");
    return parsedPhoneNumber;
  }

  function handleBlur() {
    const parsedPhoneNumber = validatePhoneNumber(draftPhoneInput);

    if (parsedPhoneNumber) {
      setFormattedPhoneNumber(parsedPhoneNumber.formatNational());
    }
  }

  function handleSubmit(event) {
    event.preventDefault();

    const parsedPhoneNumber = validatePhoneNumber(draftPhoneInput);

    if (parsedPhoneNumber) {
      console.log("Submit:", parsedPhoneNumber.number);
    }
  }

  return (
    <form onSubmit={handleSubmit}>
      <input
        type="tel"
        value={draftPhoneInput}
        onChange={(event) => {
          setDraftPhoneInput(event.target.value);
          setFormattedPhoneNumber("");
        }}
        onBlur={handleBlur}
      />

      {validationError && <p role="alert">{validationError}</p>}

      <p>{formattedPhoneNumber}</p>

      <button type="submit">Submit</button>
    </form>
  );
}
```

Here validation happens on blur and submit, rather than on every keystroke.

For better UX, you can also debounce validation while the user is typing.

**Important:** Client-side validation is for user experience. The server should validate the number again before accepting it.

## **7. How would you handle a phone number that is valid in multiple countries?**

### **Problem**

Some countries share the same calling code.

For example, the North American Numbering Plan includes the US, Canada, and several other territories using `+1`.

Therefore:

```plaintext
+1 ...
```

does not always identify a unique country.

### **Recommended approach**

Use the selected country as context, and let the phone-number library determine whether the number matches a region.

```javascript
import { parsePhoneNumberFromString } from "libphonenumber-js";

function identifyCountry(phoneNumber) {
  const parsedPhoneNumber = parsePhoneNumberFromString(phoneNumber);

  if (!parsedPhoneNumber) {
    return {
      valid: false,
      message: "Unable to parse number",
    };
  }

  return {
    valid: parsedPhoneNumber.isValid(),
    callingCode: `+${parsedPhoneNumber.countryCallingCode}`,
    country: parsedPhoneNumber.country ?? null,
    international: parsedPhoneNumber.formatInternational(),
  };
}

console.log(identifyCountry("+14165552671"));
```

### **Important distinction**

| Information      | Meaning                                      |
| ---------------- | -------------------------------------------- |
| Calling code     | Shared international dialing prefix          |
| Country          | Region determined by numbering-plan metadata |
| Selected country | User's intended region                       |
| Valid number     | Matches numbering-plan rules                 |

If the library cannot identify a unique country, do not invent one. Ask the user to select the intended region.

**Interview takeaway:** A calling code is not necessarily a unique country identifier.

## **8. How would you handle extensions independently from the main number?**

### **Problem**

Consider:

```plaintext
+91 98765 43210 ext. 123
```

Store the phone number and extension separately.

**Recommended data structure**

```javascript
{
  country: "IN",
  number: "+919876543210",
  extension: "123"
}
```

### **Implementation**

```javascript
import { parsePhoneNumberFromString } from "libphonenumber-js";

function parsePhoneWithExtension(rawPhoneInput, countryCode) {
  const parsedPhoneNumber = parsePhoneNumberFromString(
    rawPhoneInput,
    countryCode,
  );

  if (!parsedPhoneNumber) {
    throw new Error("Invalid phone number");
  }

  return {
    number: parsedPhoneNumber.number,
    country: parsedPhoneNumber.country,
    extension: parsedPhoneNumber.ext ?? "",
    valid: parsedPhoneNumber.isValid(),
  };
}

console.log(parsePhoneWithExtension("+919876543210 ext. 123", "IN"));
```

Expected structure:

```javascript
{
  number: "+919876543210",
  country: "IN",
  extension: "123",
  valid: true
}
```

The exact parsing behavior depends on the library version and metadata. If you collect extensions in a separate field, validate and store them independently.

**Why separate them?**

- The extension is not part of the international E.164 number.
- The main number can be used for SMS verification.
- Extensions are relevant to certain office and landline systems.
- You can update an extension without changing the main number.

## **9. How would you avoid accepting malformed country-code combinations?**

### **Problem**

Consider these inputs:

```plaintext
++91 9876543210
+999 9876543210
+91+1 9876543210
+91 98765
```

A simple regex that removes non-digits might accidentally normalize malformed input into something that looks valid.

### **Recommended solution**

Use a dedicated international phone parser and validate the result.

```javascript
import { parsePhoneNumberFromString } from "libphonenumber-js";

function validateInternationalPhone(rawPhoneInput) {
  if (typeof rawPhoneInput !== "string") {
    return {
      valid: false,
      error: "Phone number must be a string",
    };
  }

  const trimmedPhoneInput = rawPhoneInput.trim();

  // Reject multiple or misplaced plus signs.
  if ((trimmedPhoneInput.match(/\+/g) || []).length > 1) {
    return {
      valid: false,
      error: "Invalid country code format",
    };
  }

  if (trimmedPhoneInput.includes("+") && !trimmedPhoneInput.startsWith("+")) {
    return {
      valid: false,
      error: "Country code must start with +",
    };
  }

  const parsedPhoneNumber = parsePhoneNumberFromString(trimmedPhoneInput);

  if (!parsedPhoneNumber) {
    return {
      valid: false,
      error: "Unable to parse phone number",
    };
  }

  if (!parsedPhoneNumber.isValid()) {
    return {
      valid: false,
      error: "Invalid international phone number",
    };
  }

  return {
    valid: true,
    number: parsedPhoneNumber.number,
    country: parsedPhoneNumber.country,
    countryCode: `+${parsedPhoneNumber.countryCallingCode}`,
  };
}
```

### **Additional checks**

- Require a valid international prefix when international mode is selected.
- Reject unexpected characters.
- Check that the country calling code exists.
- Validate the national number using country metadata.
- Enforce the application's maximum input length.
- Do not manually concatenate arbitrary country codes and national numbers.

For APIs, store the normalized international number in E.164 format, for example:

```plaintext
+919876543210
```

## **10. How would you test the component using React Testing Library?**

### **Problem Statement**

Test the phone input for:

- Normal typing.
- Formatting.
- Pasting.
- Country selection.
- Invalid numbers.
- Extensions.
- Keyboard interaction.

### **Example component**

```javascript
import { useState } from "react";

export function PhoneInput() {
  const [phoneNumber, setPhoneNumber] = useState("");
  const [selectedCountry, setSelectedCountry] = useState("US");

  function handlePhoneChange(event) {
    const extractedDigits = event.target.value.replace(/\D/g, "").slice(0, 10);

    let formattedPhoneNumber = extractedDigits;

    if (extractedDigits.length > 6) {
      formattedPhoneNumber =
        `${extractedDigits.slice(0, 3)}-` +
        `${extractedDigits.slice(3, 6)}-` +
        extractedDigits.slice(6);
    } else if (extractedDigits.length > 3) {
      formattedPhoneNumber = `${extractedDigits.slice(0, 3)}-${extractedDigits.slice(3)}`;
    }

    setPhoneNumber(formattedPhoneNumber);
  }

  return (
    <div>
      <label htmlFor="country">Country</label>

      <select
        id="country"
        value={selectedCountry}
        onChange={(event) => setSelectedCountry(event.target.value)}
      >
        <option value="US">USA</option>
        <option value="IN">India</option>
      </select>

      <label htmlFor="phone">Phone number</label>

      <input
        id="phone"
        type="tel"
        value={phoneNumber}
        onChange={handlePhoneChange}
      />
    </div>
  );
}
```

### **Jest + React Testing Library tests**

Install the testing dependencies if needed:

```bash
npm install -D jest @testing-library/react @testing-library/user-event @testing-library/jest-dom
```

Test implementation:

```javascript
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import "@testing-library/jest-dom";

import { PhoneInput } from "./PhoneInput";

describe("PhoneInput", () => {
  test("renders country and phone inputs", () => {
    render(<PhoneInput />);

    expect(screen.getByLabelText("Country")).toBeInTheDocument();

    expect(screen.getByLabelText("Phone number")).toBeInTheDocument();
  });

  test("formats phone number while typing", async () => {
    const userAction = userEvent.setup();

    render(<PhoneInput />);

    const phoneInput = screen.getByLabelText("Phone number");

    await userAction.type(phoneInput, "4445556678");

    expect(phoneInput).toHaveValue("444-555-6678");
  });

  test("supports pasted phone numbers", async () => {
    const userAction = userEvent.setup();

    render(<PhoneInput />);

    const phoneInput = screen.getByLabelText("Phone number");

    await userAction.click(phoneInput);

    await userAction.paste("4445556678");

    expect(phoneInput).toHaveValue("444-555-6678");
  });

  test("limits input to 10 digits", async () => {
    const userAction = userEvent.setup();

    render(<PhoneInput />);

    const phoneInput = screen.getByLabelText("Phone number");

    await userAction.type(phoneInput, "444555667899");

    expect(phoneInput).toHaveValue("444-555-6678");
  });

  test("changes selected country", async () => {
    const userAction = userEvent.setup();

    render(<PhoneInput />);

    const countrySelect = screen.getByLabelText("Country");

    await userAction.selectOptions(countrySelect, "IN");

    expect(countrySelect).toHaveValue("IN");
  });

  test("ignores non-digit characters", async () => {
    const userAction = userEvent.setup();

    render(<PhoneInput />);

    const phoneInput = screen.getByLabelText("Phone number");

    await userAction.type(phoneInput, "444-555-6678");

    expect(phoneInput).toHaveValue("444-555-6678");
  });
});
```

These tests cover the example component's behavior. They do not yet test international validation, extension parsing, cursor restoration, or IME composition; those should be tested in the corresponding implementations.

### **Advanced test cases for a production phone input**

| Test                       | Expected behavior                  |
| -------------------------- | ---------------------------------- |
| Type 10 digits             | Correct formatting                 |
| Paste international number | Country code preserved             |
| Delete separator           | Adjacent digits handled correctly  |
| Select middle digits       | Selection preserved                |
| Change country             | Number not silently corrupted      |
| Invalid country code       | Validation error                   |
| Enter extension            | Extension stored separately        |
| IME composition            | Composition not interrupted        |
| Empty input                | No validation error until required |
| Submit invalid number      | Submission prevented               |

## **Final architecture: Senior-level interview answer**

For a production React phone input, I would separate the implementation into these modules:

**PhoneInput**

React component, typing, selection and accessibility

**CountrySelector**

Country and calling code

**InputController**

Cursor, paste and IME

**PhoneParser**

Normalization and parsing

**PhoneValidator**

Country-specific validation

**Application Data**

E.164 number + separate extension + country metadata

### **What I would emphasize in a senior interview**

1. Keep raw input separate from formatted output.
2. Use a proven international numbering library instead of maintaining country regexes.
3. Preserve cursor and selection when transforming input.
4. Respect IME composition.
5. Avoid unnecessary React state synchronization effects.
6. Separate country selection from country detection.
7. Store the normalized phone number and extension independently.
8. Validate on both client and server.
9. Test typing, paste, selection, deletion, and international edge cases.

**Most important interview principle:** A phone input is not just a string-formatting problem. It is a combination of input-state management, international parsing, validation, accessibility, and user interaction.
