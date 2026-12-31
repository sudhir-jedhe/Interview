# Dot Property Access on Number Literals (10.47.32 PM.png)

### 2. Dot Property Access on Number Literals (`10.47.32 PM.png`)

```javascript
console.log(2.awesome);

```

* **Explanation:** The JavaScript parser interprets a single dot immediately following a digit as a **decimal point** (e.g., `2.5`). Because it expects numbers after the dot rather than an identifier like `awesome`, it throws a syntax error.
* **Output:** `SyntaxError: Identifier directly after number` (or `Invalid or unexpected token`)
* **Valid Workarounds:**
* Double dot: `2..awesome`
* Wrap in parentheses: `(2).awesome`
* Add a trailing zero: `2.0.awesome`

---

