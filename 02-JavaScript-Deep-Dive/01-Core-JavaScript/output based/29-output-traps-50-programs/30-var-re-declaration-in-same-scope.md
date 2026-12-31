# var Re-declaration in Same Scope (4.24.52 AM.png)

### 1. `var` Re-declaration in Same Scope (`4.24.52 AM.png`)

```javascript
var num = 8;
var num = 10;

console.log(num);

```

* **Explanation:** In JavaScript, `var` allows re-declaration within the same scope. The second assignment overwrites the variable's value to `10`.
* **Output:** `10`

---

