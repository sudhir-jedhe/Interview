# Constructor Functions & new Operator (10.36.19 PM.png)

### 7. Constructor Functions & `new` Operator (`10.36.19 PM.png`)

```javascript
function show() {
  this.name = "Vivekanand";
}

const superhero = new show();
console.log(superhero.name);

```

* **Explanation:** When called with `new`, JavaScript creates a fresh object, sets `this` to point to it, executes `this.name = "Vivekanand"`, and implicitly returns that new object instance.
* **Output:** `"Vivekanand"`

---

