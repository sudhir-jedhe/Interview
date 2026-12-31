# Object String Keys vs. Set Value Types (4.24.48 AM.png)

### 6. Object String Keys vs. Set Value Types (`4.24.48 AM.png`)

```javascript
const obj = { 1: "a", 2: "b", 3: "c" };
const set = new Set([1, 2, 3, 4, 5]);

console.log(obj.hasOwnProperty("1"));
console.log(obj.hasOwnProperty(1));

console.log(set.has("1"));
console.log(set.has(1));

```

* **`obj.hasOwnProperty`:** Object keys are always converted to strings. Both `"1"` and `1` access string key `"1"` $\rightarrow$ `true`, `true`.
* **`set.has`:** Sets check for strict equality (`SameValueZero`). Primitive `"1"` (string) does not equal `1` (number) $\rightarrow$ `false`, `true`.
* **Output:**

```text
true
true
false
true

```

---

