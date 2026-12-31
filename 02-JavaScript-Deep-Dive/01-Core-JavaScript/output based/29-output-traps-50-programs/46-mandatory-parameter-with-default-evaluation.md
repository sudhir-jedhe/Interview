# Mandatory Parameter with Default Evaluation (4.32.20 AM.png)

### 5. Mandatory Parameter with Default Evaluation (`4.32.20 AM.png`)

```javascript
function check() {
  throw new Error("No name provided");
}

function show(name = check()) {
  return name;
}

console.log(show("Mohit"));

```

* **Explanation:** Because `"Mohit"` is provided, the default expression `check()` is not evaluated. `show` returns `"Mohit"`.
* **Output:** `"Mohit"`

---

