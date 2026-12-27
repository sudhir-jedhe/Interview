***isFinite.md***

// The isFinite() function is used to determine whether a number is a finite, legal number. It returns false if the value is +infinity, -infinity, or NaN (Not-a-Number), otherwise it returns true.

The `isFinite()` function is a global JavaScript function that checks whether a given value is a finite number. Here’s a detailed explanation:

---

### **Behavior of `isFinite()`**

1. **Finite Numbers:**  
   - If the value is a number and within the range of finite numbers, it returns `true`.  
   Example:

   ```javascript
   isFinite(100); // true
   isFinite(-9999); // true
   isFinite(0); // true
   ```

2. **Infinity:**  
   - Returns `false` for positive or negative infinity.  
   Example:

   ```javascript
   isFinite(Infinity); // false
   isFinite(-Infinity); // false
   ```

3. **NaN (Not-a-Number):**  
   - Returns `false` for `NaN`.  
   Example:

   ```javascript
   isFinite(NaN); // false
   ```

4. **Non-Numeric Strings and Non-Numeric Values:**  
   - Non-numeric strings or other non-number values are first coerced to numbers. If the result is not finite, it returns `false`.  
   Example:

   ```javascript
   isFinite("hello"); // false
   isFinite("100"); // true (string is coerced to a number)
   isFinite(""); // true (empty string is coerced to 0)
   isFinite(null); // true (null is coerced to 0)
   isFinite(undefined); // false
   ```

---

### **Difference Between `isFinite()` and `Number.isFinite()`**

- **`isFinite()`:** Coerces the value to a number before checking.  
- **`Number.isFinite()`:** Does not coerce the value; it only returns `true` for finite numbers.  

Examples:

```javascript
isFinite("100"); // true
Number.isFinite("100"); // false (strictly checks without coercion)

isFinite(null); // true
Number.isFinite(null); // false
```

---

### **Examples of Usage**

1. **Filter Finite Numbers in an Array:**

   ```javascript
   const values = [100, "200", NaN, Infinity, -Infinity, 0];
   const finiteValues = values.filter(value => isFinite(value));
   console.log(finiteValues); // [100, "200", 0]
   ```

2. **Check Valid Inputs:**

   ```javascript
   const input = prompt("Enter a number:");
   if (isFinite(input)) {
     console.log("Valid number!");
   } else {
     console.log("Invalid number!");
   }
   ```

---

### **Limitations**

- Be cautious with `isFinite()` as it coerces values, which might not always be desirable. For strict checks, prefer `Number.isFinite()`.

**************

# **JavaScript&#x20;**`isFinite()`**&#x20;– Complete Explanation**

Your notes are correct. The most important interview concept is the difference between **global&#x20;**`isFinite()`**&#x20;and&#x20;**`Number.isFinite()`, especially how type coercion affects the result.

## **1. What is&#x20;**`isFinite()`**?**

`isFinite()` is a built-in global JavaScript function that checks whether a value becomes a finite number after JavaScript converts it to a number.

It returns:

- `true` – if the converted value is a finite number.
- `false` – if the converted value is `Infinity`, `-Infinity`, or `NaN`.

### **Basic examples**

```javascript
console.log(isFinite(100));       // true
console.log(isFinite(-100));      // true
console.log(isFinite(0));         // true

console.log(isFinite(Infinity));  // false
console.log(isFinite(-Infinity)); // false
console.log(isFinite(NaN));       // false
```

## **2. Type coercion in&#x20;**`isFinite()`

This is where interviewers often test your understanding.

The global `isFinite()` converts the supplied value to a number before checking it.

```javascript
console.log(isFinite("100"));     // true
console.log(isFinite("10.5"));    // true
console.log(isFinite("hello"));   // false

console.log(isFinite(""));        // true
console.log(isFinite("   "));     // true
console.log(isFinite(null));      // true
console.log(isFinite(undefined)); // false

console.log(isFinite(true));      // true
console.log(isFinite(false));     // true
```

Why?

| Input       | Numeric conversion | Result  |
| ----------- | ------------------ | ------- |
| `"100"`     | 100                | `true`  |
| `"hello"`   | NaN                | `false` |
| `""`        | 0                  | `true`  |
| `"   "`     | 0                  | `true`  |
| `null`      | 0                  | `true`  |
| `undefined` | NaN                | `false` |
| `true`      | 1                  | `true`  |
| `false`     | 0                  | `true`  |

**Important:** `isFinite("")` returning `true` does not mean an empty string is a valid user-entered number. It only means the empty string converts to zero.

## **3. Difference between&#x20;**`isFinite()`**&#x20;and&#x20;**`Number.isFinite()`

Important interview question

| Feature                  | `isFinite()`     | `Number.isFinite()` |
| ------------------------ | ---------------- | ------------------- |
| Type coercion            | Yes              | No                  |
| Checks strings           | After conversion | Returns false       |
| Checks `null`            | Returns true     | Returns false       |
| Checks booleans          | After conversion | Returns false       |
| Checks `NaN`             | False            | False               |
| Checks Infinity          | False            | False               |
| Strict number validation | No               | Yes                 |

Example:

```javascript
console.log(isFinite("100"));        // true
console.log(Number.isFinite("100")); // false

console.log(isFinite(null));         // true
console.log(Number.isFinite(null));  // false

console.log(isFinite(true));         // true
console.log(Number.isFinite(true));  // false

console.log(isFinite(100));          // true
console.log(Number.isFinite(100));   // true
```

**Interview answer:**

`isFinite()` performs implicit type conversion before checking finiteness, whereas `Number.isFinite()` checks whether the original value is already a number and finite, without coercion.

For strict numeric validation, prefer `Number.isFinite()`.

## **4. Real-world use cases**

### **Scenario 1: Validate API response values**

Imagine an API returns an account balance.

```javascript
const balance = 15000;

if (Number.isFinite(balance)) {
  console.log("Valid balance");
} else {
  console.log("Invalid balance");
}
```

Why use `Number.isFinite()`?

Because you want to ensure the API returned an actual finite number, not a numeric string or `null`.

### **Scenario 2: Validate user input**

The value from an HTML input is usually a string.

```javascript
const input = "2500";

const amount = Number(input);

if (input.trim() !== "" && Number.isFinite(amount)) {
  console.log("Valid amount:", amount);
} else {
  console.log("Please enter a valid amount");
}
```

Notice that we check for an empty string separately because:

```javascript
Number(""); // 0
```

### **Scenario 3: Filter finite numbers**

```javascript
const values = [100, "200", NaN, Infinity, -Infinity, 0];

const result = values.filter(Number.isFinite);

console.log(result);
// [100, 0]
```

Compare with:

```javascript
const result = values.filter(isFinite);

console.log(result);
// [100, "200", 0]
```

The global function accepts `"200"` because it converts the string to a number.

## **5. Advanced interview examples**

Predict the output before checking the answers.

```javascript
console.log(isFinite([]));           // ?
console.log(isFinite([100]));        // ?
console.log(isFinite([1, 2]));       // ?
console.log(isFinite({}));           // ?
console.log(isFinite("Infinity"));   // ?
console.log(isFinite("0xFF"));       // ?
console.log(Number.isFinite(0));     // ?
console.log(Number.isFinite("0"));  // ?
```

ANSWERS AND EXPLANATIONS

**1.&#x20;**`{q.q}`

Reveal answer

**2.&#x20;**`{q.q}`

Reveal answer

**3.&#x20;**`{q.q}`

Reveal answer

**4.&#x20;**`{q.q}`

Reveal answer

**5.&#x20;**`{q.q}`

Reveal answer

**6.&#x20;**`{q.q}`

Reveal answer

**7.&#x20;**`{q.q}`

Reveal answer

**8.&#x20;**`{q.q}`

Reveal answer

Reset answers

## **6. Common interview questions**

1. What is the difference between `isFinite()` and `Number.isFinite()`?
2. Why does `isFinite(null)` return `true`?
3. Why does `isFinite("")` return `true`?
4. Why does `isFinite([])` return `true`?
5. Does `Number.isFinite("100")` convert the string to a number?
6. How would you validate a numeric value received from an API?
7. What is the difference between `isNaN()` and `Number.isNaN()`?

## **7. Key takeaways**

- `isFinite()` checks finiteness after type coercion.
- `Number.isFinite()` checks only actual finite numbers.
- `Infinity`, `-Infinity`, and `NaN` are never finite.
- Empty strings, `null`, booleans, and arrays can produce surprising results with global `isFinite()`.
- Prefer `Number.isFinite()` for strict numeric validation.

**Senior developer interview tip:** Never use `isFinite()` alone to validate form inputs or API data. First decide whether coercion is acceptable, explicitly convert if necessary, validate empty input, and then use `Number.isFinite()` on the resulting number.

## **1. What is the difference between&#x20;**`isFinite()`**&#x20;and&#x20;**`Number.isFinite()`**?**

Both check whether a value is a finite number, but they handle type conversion differently.

- `isFinite()` converts the value to a number before checking.
- `Number.isFinite()` does not convert the value. It returns `true` only if the original value is a finite number.

```javascript
console.log(isFinite("100"));        // true
console.log(Number.isFinite("100")); // false

console.log(isFinite(null));         // true
console.log(Number.isFinite(null));  // false

console.log(isFinite(100));          // true
console.log(Number.isFinite(100));   // true
```

**Interview tip:** Prefer `Number.isFinite()` when you need strict numeric validation.

## **2. Why does&#x20;**`isFinite(null)`**&#x20;return&#x20;**`true`**?**

Because JavaScript implicitly converts `null` to `0` when using the global `isFinite()`.

```javascript
console.log(Number(null)); // 0
console.log(isFinite(null)); // true
```

Since zero is a finite number, the result is `true`.

Compare:

```javascript
console.log(Number.isFinite(null)); // false
```

`Number.isFinite()` does not perform type coercion.

## **3. Why does&#x20;**`isFinite("")`**&#x20;return&#x20;**`true`**?**

An empty string converts to zero when JavaScript performs numeric conversion.

```javascript
console.log(Number("")); // 0
console.log(isFinite("")); // true
```

Similarly, whitespace-only strings convert to zero.

```javascript
console.log(Number("   ")); // 0
console.log(isFinite("   ")); // true
```

**Real-world scenario:** When validating a form input, an empty string should not automatically be accepted as a valid number.

```javascript
const input = "";

if (input.trim() !== "" && Number.isFinite(Number(input))) {
  console.log("Valid number");
} else {
  console.log("Please enter a number");
}
```

## **4. Why does&#x20;**`isFinite([])`**&#x20;return&#x20;**`true`**?**

This happens because of JavaScript's type coercion process.

Let's understand it step by step:

```javascript
console.log(String([]));  // ""
console.log(Number([]));  // 0
console.log(isFinite([])); // true
```

Conversion process:

**Empty array&#x20;**`[]`

**String conversion:&#x20;**`""`

**Number conversion:&#x20;**`0`

isFinite([]) = true

Compare these examples:

```javascript
console.log(isFinite([]));       // true
console.log(isFinite([100]));    // true
console.log(isFinite([1, 2]));   // false
```

`[100]` converts to `"100"` and then to `100`. `[1, 2]` converts to `"1,2"`, which becomes `NaN`.

## **5. Does&#x20;**`Number.isFinite("100")`**&#x20;convert the string to a number?**

No. `Number.isFinite()` does not perform type coercion.

```javascript
console.log(Number.isFinite("100")); // false
```

If you want to validate a numeric string, convert it explicitly:

```javascript
const value = "100";
const numberValue = Number(value);

console.log(Number.isFinite(numberValue)); // true
```

Be careful with empty strings:

```javascript
console.log(Number("")); // 0
```

Therefore, validate the original input before converting it if an empty value should be rejected.

## **6. How would you validate a numeric value received from an API?**

**Real-world scenario:** An API returns a customer's account balance.

Expected response:

```javascript
{
  "accountId": 101,
  "balance": 25000
}
```

We should validate the value before performing calculations.

**Approach 1: Strict validation**

Use this when the API contract requires a JavaScript number.

```javascript
function validateBalance(balance) {
  if (!Number.isFinite(balance)) {
    throw new Error("Invalid account balance");
  }

  return balance;
}

console.log(validateBalance(25000)); // 25000
console.log(validateBalance("25000")); // Throws error
console.log(validateBalance(null)); // Throws error
console.log(validateBalance(NaN)); // Throws error
```

**Approach 2: Accept numeric strings**

Use this when the API contract allows numbers to arrive as strings.

```javascript
function validateBalance(balance) {
  if (
    balance === null ||
    balance === undefined ||
    (typeof balance === "string" && balance.trim() === "")
  ) {
    throw new Error("Balance is required");
  }

  const amount = Number(balance);

  if (!Number.isFinite(amount)) {
    throw new Error("Balance must be a finite number");
  }

  return amount;
}

console.log(validateBalance(25000));    // 25000
console.log(validateBalance("25000"));  // 25000
console.log(validateBalance("abc"));    // Throws error
console.log(validateBalance(""));       // Throws error
console.log(validateBalance(Infinity)); // Throws error
```

**Senior developer answer:** I would first validate the API response structure, check whether the field is required, decide whether numeric strings are allowed by the API contract, explicitly convert when appropriate, and finally use `Number.isFinite()` to reject `NaN` and infinite values.

## **7. What is the difference between&#x20;**`isNaN()`**&#x20;and&#x20;**`Number.isNaN()`**?**

Both check for `NaN` (Not-a-Number), but they differ in type coercion.

- `isNaN()` converts the supplied value to a number before checking whether it is `NaN`.
- `Number.isNaN()` checks whether the original value is actually the numeric value `NaN`.

### **Examples**

```javascript
console.log(isNaN("hello"));        // true
console.log(Number.isNaN("hello")); // false

console.log(isNaN("100"));          // false
console.log(Number.isNaN("100"));   // false

console.log(isNaN(undefined));        // true
console.log(Number.isNaN(undefined)); // false

console.log(isNaN(NaN));        // true
console.log(Number.isNaN(NaN)); // true
```

### **Comparison table**

| Input       | `isNaN()` | `Number.isNaN()` |
| ----------- | --------- | ---------------- |
| `NaN`       | true      | true             |
| `"hello"`   | true      | false            |
| `"100"`     | false     | false            |
| `undefined` | true      | false            |
| `null`      | false     | false            |
| `""`        | false     | false            |
| `0`         | false     | false            |

### **Practical example**

```javascript
const value = "hello";

console.log(isNaN(value)); // true

const convertedValue = Number(value);

console.log(Number.isNaN(convertedValue)); // true
```

### **Bonus: Difference between&#x20;**`isFinite()`**&#x20;and&#x20;**`isNaN()`

| Function            | Purpose                                              |
| ------------------- | ---------------------------------------------------- |
| `isFinite()`        | Checks whether the converted value is finite         |
| `Number.isFinite()` | Checks whether the original value is a finite number |
| `isNaN()`           | Checks whether the converted value is NaN            |
| `Number.isNaN()`    | Checks whether the original value is NaN             |

## **Senior JavaScript interview practice**

Try these five questions without running the code.

**JavaScript quiz**

5/5 answered

**1. What is the output of isNaN([])?**

true

false

TypeError

Incorrect

Answer: false

[] converts to an empty string, then to 0. Zero is not NaN.

**2. What is the output of Number.isNaN('hello')?**

true

false

undefined

Correct

Answer: false

Number.isNaN does not convert strings. 'hello' is a string, not the numeric NaN value.

**3. What is the output of isNaN({})?**

true

false

TypeError

Incorrect

Answer: true

A plain object converts to NaN, so global isNaN returns true.

**4. What is the output of Number.isFinite('')?**

true

false

NaN

Correct

Answer: false

Number.isFinite does not coerce. An empty string is not a number.

**5. Which is best for checking whether an API field is already a finite number?**

isFinite(value)

Number.isFinite(value)

isNaN(value)

Incorrect

Answer: Number.isFinite(value)

Number.isFinite strictly checks the original value without implicit conversion.

# **2 / 5 correct**

Try again

**Remember these two rules for interviews:**

1. Use `Number.isFinite()` for strict finite-number validation.
2. Use `Number.isNaN()` for strict NaN detection.

Both avoid unexpected results caused by JavaScript's implicit type coercion.
