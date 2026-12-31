# Arrow Function this Lexical Binding in Methods (4.33.10 AM.png)

### 7. Arrow Function `this` Lexical Binding in Methods (`4.33.10 AM.png`)

```javascript
const obj = {
  name: "Mohit",
  show: function() {
    console.log(this.name);
    setTimeout(() => console.log(this.name), 1000);
  }
};

obj.show();

```

* **Explanation:**
* Inside `obj.show()`, `this` points to `obj` $\rightarrow$ first log prints `"Mohit"`.
* The arrow function inside `setTimeout` lexically retains `this` from `show()` $\rightarrow$ prints `"Mohit"` after 1 second.

* **Output:**

```text
Mohit
Mohit  (after 1000ms)

```

---

