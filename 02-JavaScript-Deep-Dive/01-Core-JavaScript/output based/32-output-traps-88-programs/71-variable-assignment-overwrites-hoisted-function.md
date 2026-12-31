# Variable Assignment Overwrites Hoisted Function (4.18.31 AM.png)

### 2. Variable Assignment Overwrites Hoisted Function (`4.18.31 AM.png`)

```javascript
var magic = 900;
function magic() {
  console.log("magic");
}

console.log(magic);

```

* **Explanation:** During hoisting, `function magic() {}` is hoisted first. Then, during runtime execution, `magic = 900` assigns the number `900` to the identifier `magic`, overwriting the function.
* **Output:** `900`

---

