# switch Statement Variable Re-declaration (8.57.56 PM.png)

### 1. `switch` Statement Variable Re-declaration (`8.57.56 PM.png`)

```javascript
let a = "🤡";

switch (a) {
  case "🤡":
    let msg = "moye moye";
    console.log(msg);
    break;

  case "😍":
    let msg = "happy happy";
    console.log(msg);
    break;
}

```

* **Core Issue:** The entire `switch` block shares a **single lexical environment / block scope**. Declaring `let msg` in both cases causes an illegal re-declaration error.
* **Output:** `SyntaxError: Identifier 'msg' has already been declared`
* **Fix:** Wrap each `case` clause in curly braces `{}` to create independent block scopes:

```javascript
case "🤡": {
  let msg = "moye moye";
  console.log(msg);
  break;
}

```

---

