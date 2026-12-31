# Method Shorthand vs. Arrow Method this (4.26.20 AM.jpg)

### 3. Method Shorthand vs. Arrow Method `this` (`4.26.20 AM.jpg`)

```javascript
const income = {
  skills: 108,
  monthly() {
    return this.skills * 108;
  },
  yearly: () => 888 * this.skills,
};

console.log(income.monthly());
console.log(income.yearly());

```

* **`income.monthly()`:** Regular method binding points `this` to `income`. `108 * 108` $\rightarrow$ **`11664`**.
* **`income.yearly()`:** Arrow function inherits `this` lexically from the outer global scope, where `this.skills` is `undefined`. `888 * undefined` evaluates to **`NaN`**.
* **Output:**

```text
11664
NaN

```

---

