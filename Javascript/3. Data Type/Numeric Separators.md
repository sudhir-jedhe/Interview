JavaScript Numeric Separators (`_`, introduced in ES2021) allow you to place underscores between digits in numeric literals to make large numbers, currency values, and bitmasks visually scannable without affecting the underlying runtime value.

### 1. Common Use Cases and Formats

Numeric separators work across every numeric base and type in JavaScript and TypeScript:

```javascript
// 1. Large integers (grouping by thousands)
const maxUploadBytes = 52_428_800; // 50 MB
const globalPopulation = 8_100_000_000;

// 2. Decimals and fractional precision
const pi = 3.141_592_653_589;
const tinyDurationMs = 0.000_005; // 5 nanoseconds

// 3. Currency in cents (avoiding floating-point math)
const subscriptionPriceCents = 199_99; // $199.99

// 4. BigInt literals
const astronomicalDistance = 9_460_730_472_580_800n;

// 5. Binary (grouping by nibbles/bytes)
const permissionMask = 0b1111_0101_0000_1010;

// 6. Hexadecimal (grouping by bytes or 16-bit words)
const memoryAddress = 0xFF_EC_DE_5E;
const brandColorHex = 0x3B_82_F6;

// 7. Octal and scientific notation
const filePermissions = 0o755_644;
const speedOfLight = 2.997_924_58e8;

```

### 2. Runtime Behavior & Type Equality

Separators are stripped entirely during parsing—they are purely syntactic sugar and have zero runtime overhead or behavioral difference:

```javascript
1_000_000 === 1000000;          // true
(1_000).toString();             // "1000"
JSON.stringify({ val: 1_000 }); // '{"val":1000}'

```

### 3. Syntax Rules & Restrictions

JavaScript enforces strict placement rules to prevent ambiguity with variable identifiers or invalid literals:

| Rule                                 | Valid                    | Invalid (`SyntaxError`)        |
| ------------------------------------ | ------------------------ | ------------------------------ |
| **Between two digits only**          | `1_000`                  | `_1000`, `1000_`               |
| **No consecutive underscores**       | `1_000_000`              | `1__000`                       |
| **Not adjacent to decimal points**   | `12_34.56_78`            | `12_.34`, `12._34`             |
| **Not adjacent to base prefixes**    | `0xFF_00`, `0b1010_0101` | `0x_FF`, `0_xFF`, `0b_1010`    |
| **Not adjacent to `n` or `e`/`E**`   | `1_000n`, `1_000e5`      | `1000_n`, `1000_e5`, `1000e_5` |
| **No leading zeros in legacy octal** | `0o7_5_5`                | `0_777`                        |

### 4. Pitfalls with String Parsing (`Number()`, `parseInt()`)

Numeric separators only apply to **numeric literals in source code**, not strings. Passing a string containing underscores to coercion functions will fail or truncate:

```javascript
Number("1_000");       // NaN
parseInt("1_000", 10); // 1 (stops parsing at '_')
parseFloat("1_000.5"); // 1

```

If you need to parse user input or config strings containing underscores, strip them first:

```javascript
const rawInput = "1_000_000";
const parsed = Number(rawInput.replaceAll("_", "")); // 1000000

```
