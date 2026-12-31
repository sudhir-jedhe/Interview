# Nested Currying with Arrow Functions (4.18.44 AM.png)

### 4. Nested Currying with Arrow Functions (`4.18.44 AM.png`)

```javascript
const add = x => y => z => {
  console.log(x, y, z);
  return x + y + z;
};

add(10)(20)(30);

```

* **Step-by-step:**

1. `add(10)` returns a function expecting `y`.
2. `(20)` returns a function expecting `z`.
3. `(30)` logs `10 20 30` and returns $10 + 20 + 30 = 60$.

* **Output:** `10 20 30`

---

