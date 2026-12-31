# Function this via Array Method Invocation (4.32.35 AM.png)

### 6. Function `this` via Array Method Invocation (`4.32.35 AM.png`)

```javascript
var length = 20;

function count() {
  console.log(this.length);
}

const data = [count, "A", 101];
data[0]("Mohit");

```

* **Explanation:** Invoking a function using array indexing `data[0]()` treats `data` as the invoking object (`this === data`).
* `data.length` is the number of elements in the array (`3`).
* **Output:** `3`

---

