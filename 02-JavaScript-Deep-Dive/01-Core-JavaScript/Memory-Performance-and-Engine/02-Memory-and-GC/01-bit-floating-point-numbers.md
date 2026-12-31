# IEEE 754 Double-Precision Floating-Point Numbers in JavaScript

> Fills the previously empty note `01-bit-floating-point-numbers.md`.  
> Every JavaScript `number` (except `BigInt`) is a **64-bit IEEE 754 binary64 float**.

---

## 1. 64-Bit Memory Layout

```text
[ 1 bit: Sign ] [ 11 bits: Exponent (bias 1023) ] [ 52 bits: Mantissa / Fraction ]
```

- **Max safe integer:** `Number.MAX_SAFE_INTEGER` = `2**53 - 1` (`9007199254740991`) — exact 53 bits of significand precision (52 stored + 1 implicit leading bit).
- Beyond `2**53`, consecutive integers can no longer be represented distinctly:
  ```js
  console.log(9007199254740992 === 9007199254740993); // true!
  ```
- **Special values:** `NaN`, `+Infinity`, `-Infinity`, `+0`, `-0` (`Object.is(+0, -0) === false`).

---

## 2. Why `0.1 + 0.2 !== 0.3`

In base 2, `1/10` and `1/5` are repeating fractions (just like `1/3` = `0.3333...` in base 10). Rounding to 53 bits introduces tiny drift:

```js
console.log(0.1 + 0.2); // 0.30000000000000004
console.log(Math.abs(0.1 + 0.2 - 0.3) < Number.EPSILON); // true ✅

// Best practice for money: store integer cents!
const totalCents = 10 + 20; // 30
```

---

## 3. Self-Check Trap

```js
console.log(1 / 0, 1 / -0, -0 === 0, Object.is(-0, 0));
```

<details><summary>Show Answer</summary>

`Infinity -Infinity true false` — IEEE 754 distinguishes signed zeros; `===` treats them equal while `Object.is` differentiates them.
</details>
