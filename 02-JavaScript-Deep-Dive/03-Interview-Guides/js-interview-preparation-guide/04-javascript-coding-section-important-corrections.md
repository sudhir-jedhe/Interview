# **JavaScript coding section — important corrections**

These are the mistakes worth remembering from the original implementations:

| Original issue                                    | Correct approach                       |
| ------------------------------------------------- | -------------------------------------- |
| Skipping last character in a loop                 | Use `i < str.length`                   |
| Printing palindrome result inside loop            | Return immediately on mismatch         |
| Assuming input is sorted for two pointers         | Sort a copy or validate the assumption |
| Using default `sort()` for numbers                | Supply `(a, b) => a - b`               |
| Using `splice()` without considering index shifts | Iterate backward or use `filter()`     |
| Using `delete` to remove an array element         | Use `splice()` or `filter()`           |
| Finding second largest using sorted index         | Decide whether duplicates count        |
| Using recursive repetition for huge counts        | Prefer `repeat()` or iteration         |
| Summing with `reduce()` without initial value     | Provide an initial accumulator         |
| Using `Math.max(...hugeArray)`                    | Use a loop for large arrays            |

