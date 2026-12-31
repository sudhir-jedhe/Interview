# **3/10 correct**

Try again

## **11. Quick revision cheat sheet**

\| Concept | Key point |\
\|---|---|\
\| `NaN` | Special numeric value |\
\| `typeof NaN` | `"number"` |\
\| `NaN === NaN` | `false` |\
\| `Object.is(NaN, NaN)` | `true` |\
\| `Number.isNaN()` | Checks actual NaN without coercion |\
\| `isNaN()` | Converts to number before checking |\
\| `Number.isFinite()` | Checks finite Number without coercion |\
\| `isFinite()` | Converts before checking finiteness |\
\| `Number("100px")` | `NaN` |\
\| `parseInt("100px", 10)` | `100` |\
\| `Number("")` | `0` |\
\| `NaN || 10` | `10` |\
\| `NaN ?? 10` | `NaN` |\
\| `0 / 0` | `NaN` |\
\| `10 / 0` | `Infinity` |

### **Important senior-level takeaway**

When working with API data, form inputs, calculations, and financial dashboards:

1. Convert external input explicitly.
2. Validate using `Number.isFinite()`.
3. Use `Number.isNaN()` to identify actual NaN values.
4. Never use truthiness alone to validate numbers.
5. Handle division by zero and invalid calculations explicitly.
6. Preserve empty input separately from numeric zero.

**Recommended next topic:** JavaScript `Infinity` and `-Infinity` — numeric overflow, division by zero, `Number.MAX_VALUE`, `Number.MAX_SAFE_INTEGER`, floating-point precision, and financial calculation pitfalls.

