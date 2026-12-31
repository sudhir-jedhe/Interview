# Chained Variable Declaration Leak (9.01.26 PM.png)

### 8. Chained Variable Declaration Leak (`9.01.26 PM.png`)

```javascript
function test() {
  const a = b = c = "🌺";
}

test();
console.log(typeof a);
console.log(typeof b);
console.log(typeof c);

```

* **Step-by-step:**

1. `const a = b = c = "🌺"` evaluates right-to-left:

* `c = "🌺"` (no declaration keyword $\rightarrow$ creates a global variable `window.c`).
* `b = c` (no declaration keyword $\rightarrow$ creates a global variable `window.b`).
* `const a = b` (`a` is block-scoped inside `test()`).

1. Outside `test()`, `a` is out of scope (`typeof a` is safely `"undefined"`).
2. `b` and `c` leaked to the global object, so their type is `"string"`.

* **Output:**

```text
undefined
string
string

```

---

