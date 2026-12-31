# **12. Important Differences: **`Number()`**, **`parseInt()`**, and **`parseFloat()`

These are often confused in interviews.

| Input       | `Number()` | `parseInt()` | `parseFloat()` |
| ----------- | ---------- | ------------ | -------------- |
| `"100"`     | 100        | 100          | 100            |
| `"100.50"`  | 100.5      | 100          | 100.5          |
| `"100px"`   | NaN        | 100          | 100            |
| `"10.5abc"` | NaN        | 10           | 10.5           |
| `""`        | 0          | NaN          | NaN            |
| `" 20 "`    | 20         | 20           | 20             |

```js
console.log(Number("100px"));
// NaN

console.log(parseInt("100px", 10));
// 100

console.log(parseFloat("10.5abc"));
// 10.5
```

* `Number()` attempts to convert the entire input.
* `parseInt()` parses an integer prefix.
* `parseFloat()` parses a floating-point prefix.

For user input validation, don't assume that successful parsing means the complete input was valid.

