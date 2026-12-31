# WeakMap Keys Must Be Objects (4.14.38 AM.png)

### 2. `WeakMap` Keys Must Be Objects (`4.14.38 AM.png`)

```javascript
const dataMap = new WeakMap();
let person = { name: 'JS' };

dataMap.set(person, "TVA");
console.log(dataMap.get(person));

person = null;
console.log(dataMap.get(person));

```

* **First Log (`dataMap.get(person)`):** Retrieves the value mapped to the object reference $\rightarrow$ logs `"TVA"`.
* **Second Log (`dataMap.get(null)`):** `WeakMap` keys **must be non-null objects**. Passing `null` (or any primitive) to `.get()` does not match any valid object key and returns `undefined` (or throws a TypeError if used in `.set()`).
* **Output:**

```text
TVA
undefined

```

---

