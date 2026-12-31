# Template Literal Coercion with Embedded Objects (10.53.45 PM.png)

### 4. Template Literal Coercion with Embedded Objects (`10.53.45 PM.png`)

```javascript
`${{Object}}`;

```

* **Step-by-step:**

1. `{ Object }` is an object shorthand representing `{ Object: [Function: Object] }`.
2. Template literal interpolation `${...}` calls `.toString()` on the object.
3. Plain objects inherit `Object.prototype.toString()`, which returns `"[object Object]"`.

* **Output:** `"[object Object]"`

---

