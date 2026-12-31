# switch Block Scope Variable Re-declaration (10.52.46 PM.png)

### 1. `switch` Block Scope Variable Re-declaration (`10.52.46 PM.png`)

```javascript
function getFruit(input) {
  switch(input) {
    case '🍊':
      const color = "orange";
      console.log(color);
      break;
    case '🍋':
      const color = "lime";
      console.log(color);
      break;
    default:
      console.log('no color');
  }
}

getFruit("🍋");

```

* **Core Issue:** The entire body of the `switch` statement is a **single lexical scope**. Declaring `const color` in both `case` clauses results in an illegal re-declaration error at parse time.
* **Output:** `SyntaxError: Identifier 'color' has already been declared`
* **Fix:** Wrap each case block in `{}` curly braces: `case '🍊': { const color = ...; break; }`.

---

