# **5/10 correct**

Retry quiz

## **12. Quick revision cheat sheet**

| Concept               | Remember                     |
| --------------------- | ---------------------------- |
| `null`                | Intentional absence of value |
| `undefined`           | Missing or unassigned value  |
| `typeof null`         | `"object"`                   |
| `null === undefined`  | `false`                      |
| `null == undefined`   | `true`                       |
| `Number(null)`        | `0`                          |
| `Boolean(null)`       | `false`                      |
| `null + 10`           | `10`                         |
| `null >= 0`           | `true`                       |
| `null == 0`           | `false`                      |
| `Object.is(NaN, NaN)` | `true`                       |
| `Object.is(+0, -0)`   | `false`                      |
| `value ?? fallback`   | Fallback for null/undefined  |
| `value?.property`     | Safe nullish property access |

**Key senior-level takeaway:** In React and API-driven applications, use `null` deliberately to represent an explicitly empty state, `undefined` for missing or unprovided values, `??` for safe defaults, and explicit loading/error/success states instead of relying on a single null check.

**Recommended next topic:** JavaScript `NaN` — `Number.isNaN()`, global `isNaN()`, `Number.isFinite()`, numeric coercion, and practical debugging scenarios.

