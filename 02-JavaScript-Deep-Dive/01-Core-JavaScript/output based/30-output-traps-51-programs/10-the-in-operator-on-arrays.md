# The in Operator on Arrays (10.54.27 PM.png)

### 10. The `in` Operator on Arrays (`10.54.27 PM.png`)

```javascript
const arr = [1, 2, 3, 4];

console.log(1 in arr);
console.log(2 in arr);
console.log(4 in arr);

```

* **Concept:** The `in` operator checks for the existence of **indices/keys**, not array element values.
* **Evaluation for `arr` (indices are `0, 1, 2, 3`):**
* `1 in arr`: Index `1` exists $\rightarrow$ **`true`**
* `2 in arr`: Index `2` exists $\rightarrow$ **`true`**
* `4 in arr`: Index `4` does not exist (length is 4, max index is 3) $\rightarrow$ **`false`**

* **Output:**

```text
true
true
false

```

Here are the explanations and answers for this set of questions:

---

