# Deleting const vs. Undeclared Global Variable (4.20.49 AM.png)

### 7. Deleting `const` vs. Undeclared Global Variable (`4.20.49 AM.png`)

```javascript
const name = 'Mr.X';
age = 20;

console.log(delete name);
console.log(delete age);

```

* **`delete name`:** Variables declared with `const`, `let`, or `var` are non-configurable and cannot be deleted. The `delete` operator returns `false`.
* **`delete age`:** `age = 20` creates an implicit configurable property on the global `window` object. It can be successfully deleted, and `delete` returns `true`.
* **Output:**

```text
false
true

```

---

