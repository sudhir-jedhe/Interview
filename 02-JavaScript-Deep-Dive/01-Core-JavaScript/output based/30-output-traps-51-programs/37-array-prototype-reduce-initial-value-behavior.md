# Array.prototype.reduce Initial Value Behavior (10.53.51 PM.png)

### 8. `Array.prototype.reduce` Initial Value Behavior (`10.53.51 PM.png`)

```javascript
const arr = [1, 2];

arr.reduce(function (acc, next) {
  console.log(acc);
  console.log(next);
});

```

* **Explanation:** When no `initialValue` is provided:
* `acc` takes the first element: `arr[0] = 1`.
* `next` takes the second element: `arr[1] = 2`.
* The callback runs once for this 2-element array.

* **Output:**

```text
1
2

```

---

