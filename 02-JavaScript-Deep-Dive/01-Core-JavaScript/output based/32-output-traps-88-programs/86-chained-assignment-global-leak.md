# Chained Assignment & Global Leak (4.18.19 AM.png)

### 8. Chained Assignment & Global Leak (`4.18.19 AM.png`)

```javascript
let z = a = {};
a.name = 'JS';

console.log(z.name);

```

* **Step-by-step:**

1. `a = {}` creates an implicit global variable `window.a` referencing an empty object.
2. `let z = a` binds `z` to the exact same object reference in memory.
3. `a.name = 'JS'` mutates the shared object.

* **Output:** `"JS"`

---

