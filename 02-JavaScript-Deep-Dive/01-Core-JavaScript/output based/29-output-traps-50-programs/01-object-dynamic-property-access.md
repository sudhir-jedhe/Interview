# Object Dynamic Property Access (4.26.13 AM.jpg)

### 1. Object Dynamic Property Access (`4.26.13 AM.jpg`)

```javascript
const code = { type: "web" };
const reactJS = { name: "js", web: true };

```

* **Option A (`reactJS[code.type]`):** `code.type` is `"web"` $\rightarrow$ `reactJS["web"]` is `true` (**Valid**).
* **Option B (`reactJS[reactJS["type"]]`):** `reactJS["type"]` is `undefined` $\rightarrow$ `reactJS[undefined]` evaluates safely to `undefined` (**Valid JavaScript expression**).
* **Option C (`code.type.web`):** `code.type` is the string `"web"`. Strings box to `String` instances, which return `undefined` for non-existent properties without throwing a syntax error (**Valid JavaScript expression**).
* **Correct Answer:** **D: All of them are valid**

---

