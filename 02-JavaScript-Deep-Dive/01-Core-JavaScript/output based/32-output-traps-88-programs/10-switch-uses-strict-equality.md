# switch Uses Strict Equality (===) (4.09.50 AM.png)

### 1. `switch` Uses Strict Equality (`===`) (`4.09.50 AM.png`)

```javascript
const a = "81";

switch (a) {
  case 81:
    console.log("==");
    break;
  case "81":
    console.log("===");
    break;
  default:
    console.log(":)");
    break;
}

```

* **Explanation:** A `switch` statement matches cases using **strict equality (`===`)** without type coercion.
* `"81" === 81` is `false`, while `"81" === "81"` is `true`.
* **Output:** `"==="`

---

