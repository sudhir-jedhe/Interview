# Function.prototype.call vs. bind (4.24.21 AM.png)

### 5. `Function.prototype.call` vs. `bind` (`4.24.21 AM.png`)

```javascript
const lang = { name: "ReactJS" };

function getLib(ver) {
  return `${this.name} version ${ver}`;
}

console.log(getLib.call(lang, 18));
console.log(getLib.bind(lang, 18));

```

* **`getLib.call(lang, 18)`:** Executes immediately and returns the evaluated string $\rightarrow$ `"ReactJS version 18"`.
* **`getLib.bind(lang, 18)`:** Returns a new bound function (does not execute it) $\rightarrow$ `[Function: bound getLib]`.
* **Output:**

```text
ReactJS version 18
[Function: bound getLib]

```

---

