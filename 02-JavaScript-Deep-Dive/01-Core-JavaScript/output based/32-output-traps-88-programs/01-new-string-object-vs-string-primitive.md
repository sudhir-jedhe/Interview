# new String() Object vs. String Primitive (4.13.28 AM.png)

### 1. `new String()` Object vs. String Primitive (`4.13.28 AM.png`)

```javascript
let str = new String("JS");

console.log(str === "JS");
console.log(str == "JS");

```

* **`str === "JS"`:** Strict equality checks both value and type without coercion. `typeof str` is `"object"`, while `typeof "JS"` is `"string"`. $\rightarrow$ **`false`**
* **`str == "JS"`:** Loose equality triggers `ToPrimitive` on the String wrapper object, returning `"JS"`. `"JS" == "JS"` $\rightarrow$ **`true`**
* **Output:**

```text
false
true

```

---

