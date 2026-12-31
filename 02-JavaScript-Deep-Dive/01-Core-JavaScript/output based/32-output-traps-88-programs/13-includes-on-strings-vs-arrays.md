# includes() on Strings vs. Arrays (4.11.46 AM.png)

### 4. `includes()` on Strings vs. Arrays (`4.11.46 AM.png`)

```javascript
const arr = ["ab", "cd", "ef"];
const str = "abcdef";

const strMatch = str.includes("a");
const arrMatch = arr.includes("a");

console.log({ strMatch, arrMatch });

```

* **`str.includes("a")`:** Checks for substring matches $\rightarrow$ `'a'` is present inside `"abcdef"` $\rightarrow$ **`true`**.
* **`arr.includes("a")`:** Checks for **exact element equality** (`===`) against array items (`"ab"`, `"cd"`, `"ef"`). It does not search inside strings $\rightarrow$ **`false`**.
* **Output:** `{ strMatch: true, arrMatch: false }`

---

