# Passing String Code to setTimeout (9.00.04 PM.png)

### 6. Passing String Code to `setTimeout` (`9.00.04 PM.png`)

```javascript
const str = `let n1 = 2;
let n2 = 2;
console.log(n1 + n2);
`;

setTimeout(str, 1000);

```

* **Concept:** `setTimeout` accepts a string instead of a function, which it evaluates internally like `eval()` after the specified delay.
* **Output (after 1 second):** `4`
* *(Note: Passing strings to `setTimeout` is discouraged due to security and performance implications).*

---

