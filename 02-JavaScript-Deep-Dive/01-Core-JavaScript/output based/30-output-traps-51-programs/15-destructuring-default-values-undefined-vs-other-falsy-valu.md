# Destructuring Default Values: undefined vs. Other Falsy Values (10.50.18 PM.png)

### 5. Destructuring Default Values: `undefined` vs. Other Falsy Values (`10.50.18 PM.png`)

```javascript
const {
  a = 'default',
  b = 'default',
  c = 'default',
  d = 'default',
  e = 'default'
} = { a: null, b: undefined, c: false, d: 0 };

console.log({ a, b, c, d, e });

```

* **Rule:** Default values in destructuring are applied **only when the value is strictly `undefined**` (or omitted).
* `a: null` $\rightarrow$ retains `null`
* `b: undefined` $\rightarrow$ falls back to `'default'`
* `c: false` $\rightarrow$ retains `false`
* `d: 0` $\rightarrow$ retains `0`
* `e` (omitted/undefined) $\rightarrow$ falls back to `'default'`

* **Output:**

```javascript
{ a: null, b: 'default', c: false, d: 0, e: 'default' }

```

---

