# Array Object Keys & Implicit String Conversion (10.33.04 PM.png)

### 3. Array Object Keys & Implicit String Conversion (`10.33.04 PM.png`)

```javascript
const arr = ["name"];
const obj = {};

obj.name = "FrontendMaster";
obj[arr] = "React";

console.log(obj.name);

```

* **Step-by-step:**

1. `obj.name = "FrontendMaster"` sets `{ name: "FrontendMaster" }`.
2. When an object/array is used as a key in `obj[arr]`, it is converted to a string via `arr.toString()` $\rightarrow$ `["name"].toString()` becomes `"name"`.
3. `obj["name"] = "React"` overwrites the existing `"name"` property.

* **Output:** `"React"`

---

