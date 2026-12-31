# **Implement **`map()`**, **`filter()`**, **`reduce()`**, and **`flat()`** from scratch**

These are important JavaScript coding-round questions for senior frontend and full-stack developers. The key is not just reproducing the output: a good polyfill should understand **sparse arrays, callback arguments, **`thisArg`**, initial accumulator values, recursion, and array-like behavior**.

We'll implement each method, test tricky cases, identify common incorrect implementations, and finish with interview questions.

## **1. Understand the native methods**

| Method     | Purpose                                    | Returns                  |
| ---------- | ------------------------------------------ | ------------------------ |
| `map()`    | Transform each existing element            | New array of same length |
| `filter()` | Keep elements passing a condition          | New array                |
| `reduce()` | Accumulate elements into one result        | Accumulator              |
| `flat()`   | Flatten nested arrays to a specified depth | New flattened array      |

Example:

```js
const numbers = [1, 2, 3, 4];

const mapped = numbers.map(n => n * 2);
// [2, 4, 6, 8]

const filtered = numbers.filter(n => n > 2);
// [3, 4]

const total = numbers.reduce((sum, n) => sum + n, 0);
// 10

const flattened = [1, [2, [3, 4]]].flat(2);
// [1, 2, 3, 4]
```

