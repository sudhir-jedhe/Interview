# **Final Quick Revision**

| Question                | Key answer                                   |
| ----------------------- | -------------------------------------------- |
| Implicit vs explicit    | Automatic vs developer-controlled conversion |
| `ToPrimitive`           | Object to primitive                          |
| `valueOf()`             | Attempts to return primitive representation  |
| `toString()`            | String representation                        |
| `Symbol.toPrimitive`    | Custom primitive conversion                  |
| Three hints             | string, number, default                      |
| `[] + []`               | `""`                                         |
| `[] + {}`               | `"[object Object]"`                          |
| `"10" - 5`              | `5`                                          |
| `"10" + 5`              | `"105"`                                      |
| `Number(null)`          | `0`                                          |
| `Number(undefined)`     | `NaN`                                        |
| `Boolean([])`           | `true`                                       |
| `Number("100px")`       | `NaN`                                        |
| `parseInt("100px", 10)` | `100`                                        |
| `10n + 10`              | TypeError                                    |
| `String(Symbol("id"))`  | `"Symbol(id)"`                               |
| Unary `+`               | Numeric conversion                           |
| Binary `+`              | Addition or concatenation                    |
| React `length &&`       | Can render unexpected `0`                    |

**My recommendation for senior React interviews:** Be especially comfortable explaining `ToPrimitive`, `Symbol.toPrimitive`, the `+` operator, BigInt conversion, and JSX truthiness bugs. These topics test whether you understand JavaScript behavior beyond basic syntax.

