# Lexical Scoping & Variable Shadows (10.33.10 PM.png)

### 6. Lexical Scoping & Variable Shadows (`10.33.10 PM.png`)

```javascript
function fetch() {
  A = 7;
  console.log(A);
}

let A;
fetch();

```

* **Step-by-step:**

1. `let A;` is declared in the outer scope and initialized to `undefined`.
2. Inside `fetch()`, JavaScript looks up the scope chain for `A` and finds the outer `let A`.
3. `A = 7` reassigns the outer `A` to `7`.
4. `console.log(A)` logs `7`.

* **Output:** `7`

---

