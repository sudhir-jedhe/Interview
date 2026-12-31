# Primitive Number vs. Number Object (4.26.04 AM.png)

### 2. Primitive Number vs. `Number` Object (`4.26.04 AM.png`)

```javascript
let a = 108;
let b = new Number(108);
let c = 108;

console.log(a == b);
console.log(a === b);
console.log(b === c);

```

* **`a == b`:** Loose equality triggers `ToPrimitive` on object `b`, comparing `108 == 108` $\rightarrow$ **`true`**.
* **`a === b`:** Strict equality compares primitive number `108` with an `object` $\rightarrow$ **`false`**.
* **`b === c`:** Compares an `object` with primitive number `108` $\rightarrow$ **`false`**.
* **Output:**

```text
true
false
false

```

---

