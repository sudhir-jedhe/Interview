# Approach 3: Manual parser

### **Approach 3: Manual parser**

```javascript
function tuple(input) {
  const result = [];
  let current = "";
  let insideTuple = false;

  for (const char of input) {
    if (char === "(") {
      if (insideTuple) {
        throw new Error("Nested tuples are not supported");
      }

      insideTuple = true;
      current = "";
    } else if (char === ")") {
      if (!insideTuple) {
        throw new Error("Unexpected closing parenthesis");
      }

      const values = current.split(",").map((value) => {
        const trimmed = value.trim();

        if (!/^-?\d+(?:\.\d+)?$/.test(trimmed)) {
          throw new Error("Invalid number");
        }

        return Number(trimmed);
      });

      result.push(values);
      insideTuple = false;
    } else if (insideTuple) {
      current += char;
    } else if (char.trim() !== "" && char !== ",") {
      throw new Error("Unexpected character outside tuple");
    }
  }

  if (insideTuple) {
    throw new Error("Unclosed tuple");
  }

  if (result.length === 0) {
    throw new Error("No tuples found");
  }

  return result;
}
```

- Provides explicit control over parsing.
- Easier to customize for more complex formats.
- More code to maintain.
- Still needs dimension validation if equal-length tuples are required.

**Complexity:** O(n).

## **4. Alternative multiplication implementations**

Assume:

```javascript
const data = [
  [1, 2, 3],
  [4, 5, 6],
  [7, 8, 9]
];
```

**A. Using **`reduce()`

```javascript
function multiply(data, position) {
  const index = position - 1;

  return data.reduce(
    (product, row) => product * row[index],
    1
  );
}

console.log(multiply(data, 2)); // 80
```

**B. Using a **`for...of`** loop**

```javascript
function multiply(data, position) {
  const index = position - 1;
  let product = 1;

  for (const row of data) {
    product *= row[index];
  }

  return product;
}
```

**C. Using **`map()`** and **`reduce()`

```javascript
function multiply(data, position) {
  return data
    .map((row) => row[position - 1])
    .reduce((product, value) => product * value, 1);
}
```

| Approach             | Extra space | Notes                      |
| -------------------- | ----------- | -------------------------- |
| `reduce()`           | O(1)        | Concise                    |
| `for...of`           | O(1)        | Explicit control           |
| `map()` + `reduce()` | O(n)        | Creates intermediate array |

All three have O(n) time complexity for n tuples.

## **5. If the requirement specifically asks for **`item.multiply()`

You can attach the method directly to the returned array rather than changing `Array.prototype`.

```javascript
function tuple(input) {
  const result = [
    [1, 2, 3],
    [4, 5, 6],
    [7, 8, 9]
  ];

  result.multiply = function (position) {
    if (!Number.isInteger(position) || position < 1) {
      throw new RangeError("Invalid position");
    }

    return this.reduce((product, row) => {
      const value = row[position - 1];

      if (value === undefined) {
        throw new RangeError("Position out of bounds");
      }

      return product * value;
    }, 1);
  };

  return result;
}
```

Usage:

```javascript
const item = tuple("(1,2,3), (4,5,6), (7,8,9)");

console.log(item.multiply(2)); // 80
```

This is safer than modifying `Array.prototype`, although it adds an own property to the returned array.

## **6. Real-world scenarios**

| Scenario             | Example                                               |
| -------------------- | ----------------------------------------------------- |
| Product inventory    | Multiply quantities across selected warehouse records |
| Financial reporting  | Calculate the product of values in a selected column  |
| Data processing      | Parse CSV-like tuple records                          |
| Matrix operations    | Perform column-wise calculations                      |
| Test data generation | Parse coordinate or numeric test fixtures             |

For financial applications, multiplication of decimal values may introduce floating-point precision errors. Consider integer minor units or a decimal arithmetic library when exact monetary calculations are required.

## **7. Edge cases to discuss in an interview**

| Input / operation                | Expected behavior                                |
| -------------------------------- | ------------------------------------------------ |
| `(1,2), (3,4)`                   | `[[1,2],[3,4]]`                                  |
| `(-1,2), (3,4)`                  | Support negative numbers                         |
| `(1.5,2), (3,4)`                 | Support decimals                                 |
| `(1,2), (3)`                     | Reject unequal dimensions                        |
| `(1,a), (3,4)`                   | Reject invalid number                            |
| `(1,2), (3,4`                    | Reject unclosed tuple                            |
| `multiply(0)`                    | Reject invalid position                          |
| `multiply(5)` on 2-column tuples | Reject out-of-range position                     |
| Empty input                      | Reject or return `[]`, according to the contract |

## **8. Senior JavaScript interview questions**

**Interview practice**

15/15 revealed

1.Why should we avoid modifying Array.prototype?

It changes behavior globally, can conflict with libraries, and may create unexpected behavior for all arrays.

2.Why is matchAll() useful here?

It returns an iterator of all regex matches, including capture groups, without manually managing match positions.

3.Why can the original regex silently accept invalid input?

It searches for matching tuple fragments instead of validating the entire input string.

4.What is the difference between parseInt() and Number()?

parseInt('12abc') returns 12, while Number('12abc') returns NaN. Number() requires the whole string to represent a valid number.

5.Why is reduce() suitable for multiplication?

It accumulates a product while iterating through the selected column, without creating another array.

6.What is the identity value for multiplication?

1, because multiplying any value by 1 leaves it unchanged.

7.What happens when reduce() is called on an empty array without an initial value?

It throws a TypeError. Providing an initial value avoids this.

8.How do you support negative and decimal values?

Use a numeric validation pattern such as /^-?\d+(?:\\.\d+)?$/ before converting with Number().

9.What is the time complexity of parsing?

O(n) for a single-pass parser or regex-based extraction, assuming ordinary input and bounded regex behavior.

10.Why should tuple dimensions be equal?

Column-based multiplication assumes each tuple has the requested position. Unequal lengths can produce undefined and therefore NaN.

11.How can you avoid adding an enumerable method to an array?

Use Object.defineProperty() with enumerable: false, or preferably return a separate object/API.

12.What happens if one selected value is zero?

The entire product becomes zero.

13.How would you handle very large integers?

Use BigInt, with a parser that validates integer-only input. BigInt and Number cannot be mixed directly in arithmetic.

14.What is the difference between a parser and a validator?

A parser converts text into structured data; a validator checks whether the input follows the required rules.

15.How would you extend this to calculate sum, average, minimum and maximum?

Extract the selected column once, then use reduce() or dedicated aggregation functions.

Hide all answers

## **9. Recommended interview answer**

If asked to implement this problem in a senior JavaScript interview, explain it in this order:

1. Parse the tuple string into a two-dimensional array.
2. Validate the input format and numeric values.
3. Validate that all tuples have equal dimensions.
4. Implement column multiplication using `reduce()`.
5. Avoid modifying built-in prototypes.
6. Explain O(n) parsing and O(r) multiplication, where r is the number of tuples.

**Key takeaway:** The algorithm is straightforward. The senior-level discussion is about input validation, API design, prototype pollution risks, numeric precision, and edge-case handling.
