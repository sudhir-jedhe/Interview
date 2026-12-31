# Special Global Object Property: window.name (9.10.43 PM.png)

### 4. Special Global Object Property: `window.name` (`9.10.43 PM.png`)

```javascript
var name = 2024;
console.log(name + 1);

```

* **Concept:** In browser environments, `var name` declares/overwrites the built-in `window.name` property. `window.name` is internally defined with a setter that **always coerces assigned values to strings**.
* **Step-by-step:**

1. `var name = 2024` converts to string $\rightarrow$ `window.name = "2024"`.
2. `"2024" + 1` performs string concatenation.

* **Output:** `"20241"`

---

