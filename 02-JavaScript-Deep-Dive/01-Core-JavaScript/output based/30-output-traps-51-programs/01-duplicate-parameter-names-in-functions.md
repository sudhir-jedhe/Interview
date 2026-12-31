# Duplicate Parameter Names in Functions (10.53.27 PM.jpg)

### 1. Duplicate Parameter Names in Functions (`10.53.27 PM.jpg`)

```javascript
const show = (b, b) => {};
function test(a, a) {}

```

* **Arrow Functions:** Strict mode rules always apply to arrow functions; duplicate parameter names are strictly forbidden.
$\rightarrow$ Throws **`SyntaxError: Duplicate parameter name not allowed in this context`** (or `Argument name clash`).
* **Regular Functions:** In non-strict (sloppy) mode, regular functions permit duplicate parameter names (the last one overrides previous ones). In strict mode (`"use strict"`), they also throw a `SyntaxError`.

---

