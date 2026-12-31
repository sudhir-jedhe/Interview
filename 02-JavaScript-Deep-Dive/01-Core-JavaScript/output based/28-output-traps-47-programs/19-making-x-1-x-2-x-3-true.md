# Making (x == 1 && x == 2 && x == 3) True (Screenshot 2026-08-24 at 5.43.44 AM)

### 9. Making `(x == 1 && x == 2 && x == 3)` True (`Screenshot 2026-08-24 at 5.43.44 AM`)

**Snippet:**

```javascript
let x;

if (x == 1 && x == 2 && x == 3) {
  console.log("Hello");
}

```

* **Solution:**

```javascript
let x = {
  val: 1,
  valueOf() {
    return this.val++;
  }
};

```

* **Explanation:**
* Loose equality (`==`) coerces objects to primitives by invoking their `valueOf()` or `toString()` methods.
* Each comparison calls `valueOf()`, which returns the current `val` and increments it ($1 \to 2 \to 3$).

---

