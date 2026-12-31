# JavaScript Deep Dive — Master Cheat Sheet

> **Back to Track:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](01-Core-JavaScript/README.md) · **Searchable Index:** [INDEX.md](INDEX.md)

---

## 1. Runtime & Event Loop Execution Order

```text
1. Synchronous Call Stack runs to completion
2. Microtask Queue drains COMPLETELY (`Promise.then`, `queueMicrotask`, `MutationObserver`)
3. Browser renders frame if due (`requestAnimationFrame`, Layout, Paint)
4. ONE Macrotask runs (`setTimeout`, `setInterval`, I/O, MessageChannel)
5. Repeat from step 2!
```

---

## 2. Core Comparisons at a Glance

| Concept | Key Rule |
| :--- | :--- |
| **`var` / `let` / `const`** | `var` = function scope + `undefined`; `let`/`const` = block scope + TDZ |
| **`==` vs `===`** | `==` coerces (`null == undefined` is `true`, `NaN == NaN` is `false`); `===` checks type + value |
| **`Object.is(a, b)`** | Like `===`, except `Object.is(NaN, NaN)` is `true` and `Object.is(+0, -0)` is `false` |
| **`call` / `apply` / `bind`** | `call(this, a, b)` runs now; `apply(this, [a, b])` runs now; `bind(this, a)` returns new function |
| **Arrow `=>` functions** | Lexical `this`, no `arguments`, cannot be called with `new`, no `.prototype` |
| **Closure** | Function retaining live references to its lexical outer environment after outer returns |
| **Shallow vs Deep Clone** | Spread / `Object.assign` = shallow; `structuredClone()` = deep (supports `Date`, `Map`, `Set`, cycles) |

---

## 3. Chapter Cheat Sheets Inside Core JS

- [Chapter 2: Scope, TDZ & Hoisting](01-Core-JavaScript/2.%20Variable%20Scope%20%26%20Hoisting/00-CHEAT-SHEET.md)
- [Chapter 3: Data Types, Coercion & Equality](01-Core-JavaScript/3.%20Data%20Type/00-CHEAT-SHEET.md)
- [Chapter 4: Event Loop & Microtasks](01-Core-JavaScript/4.%20EventLoop/00-CHEAT-SHEET.md)
- [Chapter 5: Functions, `this` & HOFs](01-Core-JavaScript/5.%20Function/00-CHEAT-SHEET.md)
- [Chapter 6: Objects, Prototypes & Cloning](01-Core-JavaScript/6.%20Object/00-CHEAT-SHEET.md)
- [Chapter 7: Arrays & Iteration](01-Core-JavaScript/7.%20Array/00-CHEAT-SHEET.md)
- [Chapter 9: Promises & Async/Await](01-Core-JavaScript/9.%20Asynchronous/00-CHEAT-SHEET.md)
- [Chapter 10: Closures](01-Core-JavaScript/10.%20Closures/00-CHEAT-SHEET.md)

---

## 4. Top 4 Interview Output Traps

### Trap 1
```js
console.log("1");
setTimeout(() => console.log("2"), 0);
Promise.resolve().then(() => console.log("3"));
console.log("4");
```
<details><summary>Show Answer</summary>

`1 4 3 2` — Sync stack (`1`, `4`) → Microtask queue (`3`) → Macrotask queue (`2`).
</details>

### Trap 2
```js
console.log(typeof null, typeof [], typeof NaN, typeof (() => {}));
```
<details><summary>Show Answer</summary>

`"object" "object" "number" "function"` — `typeof null === "object"` is a legacy JS spec bug; use `Array.isArray()` for arrays.
</details>

### Trap 3
```js
const obj = {
  val: 42,
  getVal: () => this.val,
  getRegular() { return this.val; }
};
console.log(obj.getVal(), obj.getRegular());
```
<details><summary>Show Answer</summary>

`undefined 42` — Arrow functions do **not** bind their own `this`; `getVal` inherits enclosing scope's `this`.
</details>

### Trap 4
```js
console.log([] + {}, {} + []);
```
<details><summary>Show Answer</summary>

`"[object Object]" "[object Object]"` as expressions (or `0` in consoles that parse leading `{}` as an empty block followed by `+[]`).
</details>
