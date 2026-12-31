# JSON.stringify String Quotation (10.52.31 PM.png)

### 1. `JSON.stringify` String Quotation (`10.52.31 PM.png`)

```javascript
let str = "JS";
JSON.stringify(str) === str;

```

* **Explanation:** `JSON.stringify(str)` produces a JSON string enclosed in escaped double quotes: `'"JS"'` (a 4-character string).
* Comparing `'"JS"' === "JS"` evaluates to `false`.
* **Output:** `false`

---

