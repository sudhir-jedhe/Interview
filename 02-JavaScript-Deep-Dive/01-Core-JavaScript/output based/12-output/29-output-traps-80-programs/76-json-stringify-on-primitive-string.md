# JSON.stringify on Primitive String (9.20.38 PM.png)

### 2. `JSON.stringify` on Primitive String (`9.20.38 PM.png`)

```javascript
JSON.stringify("JS") === "JS";

```

* **Explanation:** `JSON.stringify` produces a valid JSON format string, which wraps strings in escaped double quotes: `JSON.stringify("JS")` yields `'"JS"'` (a 4-character string).
* `'"JS"' === "JS"` is `false`.
* **Output:** `false`

---

