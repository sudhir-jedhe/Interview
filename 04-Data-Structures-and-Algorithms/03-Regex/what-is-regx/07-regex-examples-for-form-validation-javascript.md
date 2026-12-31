# Regex Examples for Form Validation (JavaScript)

## 1\. Email Validation

const emailRegex = /^[^\s@]+@[^\s@]+.[^\s@]+$/;

emailRegex.test("<john.doe@gmail.com>");

// true

Matches:

<john@gmail.com>

<test.user@yahoo.in>

Rejects:

john@

@gmail.com

john.com

Uses start/end anchors and basic email structure validation. [[geeksforgeeks.org]](https://www.geeksforgeeks.org/dsa/write-regular-expressions/), [[developer....ozilla.org]](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet)

---

## 2\. Mobile Number Validation (India)

const mobileRegex = /^[6-9]\d{9}$/;

mobileRegex.test("9876543210");

// true

Rules:

- Starts with 6, 7, 8, or 9
- Exactly 10 digits

Uses `\d` (digit) and `{9}` repetition. [[developer....ozilla.org]](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet), [[geeksforgeeks.org]](https://www.geeksforgeeks.org/dsa/write-regular-expressions/)

---

## 3\. Password Validation

Requirements:

- Minimum 8 characters
- One uppercase letter
- One lowercase letter
- One number
- One special character

const passwordRegex =

  /^(?=._[a-z])(?=._[A-Z])(?=._\d)(?=._[@$!%*?&]).{8,}$/;

passwordRegex.test("React@123");

// true

Interview favourite pattern using lookaheads.

---

## 4\. Username Validation

Allow:

- Letters
- Numbers
- Underscore

Length:

- 3-15 characters

const usernameRegex =

  /^[a-zA-Z0-9_]{3,15}$/;

usernameRegex.test("sudhir_jedhe");

// true

Uses character classes and length constraints. [[developer....ozilla.org]](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Regular_expressions/Cheatsheet)

---

## 5\. PAN Card Validation

const panRegex =

  /^[A-Z]{5}[0-9]{4}[A-Z]$/;

panRegex.test("ABCDE1234F");

// true

---

## 6\. Aadhaar Validation

const aadhaarRegex = /^\d{12}$/;

aadhaarRegex.test("123456789012");

// true

---

## 7\. URL Validation

const urlRegex =

  /^https?://.+/;

urlRegex.test("[https://google.com](https://google.com/)");

// true

Supports:

http://

https://

---

## 8\. ZIP / PIN Code Validation

Indian PIN:

const pinRegex =

  /^[1-9][0-9]{5}$/;

pinRegex.test("411057");

// true

---

## 9\. Only Alphabets

const nameRegex =

  /^[A-Za-z ]+$/;

nameRegex.test("Sudhir Jedhe");

// true

Rejects:

Sudhir123

Sudhir@

---

## 10\. Date Validation (DD/MM/YYYY)

const dateRegex =

  /^(0[1-9]|[12][0-9]|3[01])/

    (0[1-9]|1[0-2])/

    \d{4}$/x;

JavaScript version:

const dateRegex =

  /^(0[1-9]|[12][0-9]|3[01])/(0[1-9]|1[0-2])/\d{4}$/;

Examples:

12/07/2026 ✅

31/12/2026 ✅

32/12/2026 ❌

---

