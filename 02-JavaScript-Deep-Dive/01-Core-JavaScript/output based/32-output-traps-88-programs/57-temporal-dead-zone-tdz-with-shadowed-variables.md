# Temporal Dead Zone (TDZ) with Shadowed Variables (4.19.59 AM.png)

### 8. Temporal Dead Zone (TDZ) with Shadowed Variables (`4.19.59 AM.png`)

```javascript
let name = 'Dev';

function getName() {
  console.log(name);
  let name = 'FrontendMaster';
}

getName();

```

* **Explanation:** The inner `let name` declaration shadows the outer `name` variable and hoists to the top of `getName()`. Because it remains in the **Temporal Dead Zone (TDZ)** until line 9, referencing `name` on line 8 throws a ReferenceError.
* **Output:** `ReferenceError: Cannot access 'name' before initialization`

---

