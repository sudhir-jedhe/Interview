# **JavaScript **`Number`** vs **`BigInt`** — IEEE 754, Binary Representation, Safe Integers, Precision Loss, and Financial Application Design**

JavaScript provides two main numeric types:

1. `Number` – Used for integers, decimals, floating-point calculations, and special values such as `Infinity` and `NaN`.
2. `BigInt` – Used for integers of arbitrary size when Number's safe integer range is insufficient.

Understanding their differences is important for senior JavaScript interviews, banking applications, payment systems, investment platforms, and large-scale data processing.

## **1. Number vs BigInt**

| Feature            | Number                  | BigInt              |
| ------------------ | ----------------------- | ------------------- |
| Data type          | `number`                | `bigint`            |
| Integer values     | Yes                     | Yes                 |
| Decimal values     | Yes                     | No                  |
| Floating-point     | IEEE 754 binary64       | Not applicable      |
| Safe integer range | Limited                 | Arbitrary precision |
| Infinity           | Supported               | Not supported       |
| NaN                | Supported               | Not supported       |
| Division           | Floating-point division | Integer division    |
| Arithmetic mixing  | Number with Number      | BigInt with BigInt  |
| JSON serialization | Supported               | Throws by default   |

### **Basic examples**

```js
// Number
const price = 99.99;
const quantity = 10;

console.log(price * quantity);
// 999.9000000000001

console.log(typeof price);
// "number"

// BigInt
const largeNumber = 9007199254740993n;

console.log(largeNumber);
// 9007199254740993n

console.log(typeof largeNumber);
// "bigint"
```

**Key point:** Use Number for general numeric calculations. Use BigInt when exact integer arithmetic is required beyond the safe integer range.

## **2. Understanding IEEE 754 and Number representation**

JavaScript's standard `Number` type uses the IEEE 754 double-precision binary floating-point format, also called binary64.

A binary64 value occupies 64 bits:

**IEEE 754 binary64 structure**

## **1**

Sign

## **11 bits**

Exponent

## **52 bits**

Fraction (significand field)

1 bit

11 bits

52 bits

