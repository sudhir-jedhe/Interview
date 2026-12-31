# Object Reference Preservation (10.33.43 PM.png)

### 3. Object Reference Preservation (`10.33.43 PM.png`)

```javascript
let obj = { lang: 'React' };
const lib = {};

lib.name = obj;
obj = null;

console.log(lib.name);

```

* **Explanation:** `lib.name = obj` copies the **memory address reference** of `{ lang: 'React' }` to `lib.name`. Reassigning `obj = null` removes the variable `obj`'s reference, but `lib.name` still points to the original object in memory.
* **Output:** `{ lang: 'React' }`

---

