# toSorted() vs. sort() Array Immutability (4.14.00 AM.png)

### 5. `toSorted()` vs. `sort()` Array Immutability (`4.14.00 AM.png`)

```javascript
const data1 = ["C", "B", "A"];
const data2 = ["Z", "Y", "X"];

data1.toSorted();
data2.sort();

console.log({ data1 });
console.log({ data2 });

```

* **`data1.toSorted()` (ES2023):** Returns a newly sorted array without mutating `data1` $\rightarrow$ `data1` remains unchanged: `["C", "B", "A"]`.
* **`data2.sort()`:** Mutates `data2` in place $\rightarrow$ `data2` becomes `["X", "Y", "Z"]`.
* **Output:**

```javascript
{ data1: [ 'C', 'B', 'A' ] }
{ data2: [ 'X', 'Y', 'Z' ] }

```

---

