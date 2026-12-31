# var Hoisting vs. Global Assignment (9.13.57 PM.png)

### 5. `var` Hoisting vs. Global Assignment (`9.13.57 PM.png`)

```javascript
var finalScore = 1 + score;
score = 88;
console.log(finalScore);

```

* **Explanation:**

1. `score` is not declared anywhere before line 4.
2. When evaluating `1 + score`, JavaScript looks for `score` in the scope chain and finds it undeclared.
3. Attempting to read an undeclared variable throws a runtime error.

* **Output:** `ReferenceError: score is not defined`

---

