# Object Destructuring with Non-Object Arguments (4.18.53 AM.png)

### 1. Object Destructuring with Non-Object Arguments (`4.18.53 AM.png`)

```javascript
const myFunc = ({ x, y, z }) => {
  console.log(x, y, z);
};

myFunc(1, 2, 3);

```

* **Step-by-step:**

1. The function expects an object as its first argument and attempts to destructure `{ x, y, z }` from it.
2. The primitive number `1` is passed as the first argument, which JavaScript boxes to `Number(1)`.
3. `x`, `y`, and `z` do not exist as properties on `Number(1)`, so they all resolve to `undefined`.
4. Extra arguments `2` and `3` are completely ignored.

* **Output:** `undefined undefined undefined`

---

