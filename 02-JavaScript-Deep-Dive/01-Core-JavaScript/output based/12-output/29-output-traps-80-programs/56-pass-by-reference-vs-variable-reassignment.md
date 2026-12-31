# Pass-by-Reference vs. Variable Reassignment (10.31.35 PM.png)

### 9. Pass-by-Reference vs. Variable Reassignment (`10.31.35 PM.png`)

```javascript
const obj = {};

function transform(data) {
  data.name = "JS"; // Mutates the underlying shared object
  data = null;      // Only reassigns local parameter variable 'data'
  return data;
}

const newObj = transform(obj);
console.log({ obj, newObj });

```

* **Step-by-step:**

1. `data.name = "JS"` modifies the object in memory that `obj` references.
2. `data = null` breaks the local parameter's link to that object, but does **not** affect the original `obj` reference in outer scope.
3. `return data` returns `null` into `newObj`.

* **Output:**

```javascript
{ obj: { name: 'JS' }, newObj: null }

```

Here are the explanations and answers for this set of questions:

---

