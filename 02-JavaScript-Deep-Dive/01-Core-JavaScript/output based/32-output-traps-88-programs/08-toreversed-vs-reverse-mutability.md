# toReversed() vs. reverse() Mutability (4.13.56 AM.png)

### 8. `toReversed()` vs. `reverse()` Mutability (`4.13.56 AM.png`)

```javascript
const data1 = ["C", "B", "A"];
const data2 = ["Z", "Y", "X"];

data1.toReversed();
data2.reverse();

console.log({ data1 });
console.log({ data2 });

```

* **`data1.toReversed()` (ES2023):** Returns a new reversed copy **without mutating** the original array $\rightarrow$ `data1` remains `["C", "B", "A"]`.
* **`data2.reverse()`:** Reverses the array **in place**, mutating `data2` $\rightarrow$ becomes `["X", "Y", "Z"]`.
* **Output:**

```javascript
{ data1: [ 'C', 'B', 'A' ] }
{ data2: [ 'X', 'Y', 'Z' ] }

```

---

