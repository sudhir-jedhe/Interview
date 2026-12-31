# Property Key String Coercion with Arrays (8.59.40 PM.png)

### 4. Property Key String Coercion with Arrays (`8.59.40 PM.png`)

```javascript
const obj = { name: "JS" };
const arr = ['name'];

obj[arr] = "react";

console.log(obj.name);

```

* **Explanation:** When an array is used as an object property accessor (`obj[arr]`), JavaScript converts it using `arr.toString()`. `['name'].toString()` evaluates to `"name"`. Therefore, `obj["name"]` is updated to `"react"`.
* **Output:** `"react"`

---

