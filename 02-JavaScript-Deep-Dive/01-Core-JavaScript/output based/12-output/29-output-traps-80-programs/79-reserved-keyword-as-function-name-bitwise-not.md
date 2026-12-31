# Reserved Keyword as Function Name & Bitwise NOT (10.36.04 PM.png)

### 5. Reserved Keyword as Function Name & Bitwise NOT (`10.36.04 PM.png`)

```javascript
function switch(num) {
  console.log(~~num);
}
switch(1.2);

```

* **The Primary Error:** `switch` is a **reserved keyword** in JavaScript and cannot be used as an identifier / function name.
* **Output:** `SyntaxError: Unexpected token 'switch'`
* *(Note on `~~num`: Double bitwise NOT acts as a fast floor operation for positive numbers: `~~1.2` evaluates to `1`)*.

---

