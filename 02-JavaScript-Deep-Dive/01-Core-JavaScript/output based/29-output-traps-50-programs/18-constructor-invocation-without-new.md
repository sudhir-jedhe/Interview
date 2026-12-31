# Constructor Invocation Without new (4.25.21 AM.jpg)

### 9. Constructor Invocation Without `new` (`4.25.21 AM.jpg`)

```javascript
function Human(fname, lName) {
  this.firstName = fname;
  this.lastName = lName;
}

const MrX = new Human("Mr.", "X");
const Rock = Human("The", "Rock");

console.log(MrX);
console.log(Rock);

```

* **`MrX = new Human(...)`:** Instantiates and returns a new object instance $\rightarrow$ `Human { firstName: 'Mr.', lastName: 'X' }`.
* **`Rock = Human(...)`:** Called as a regular function without `new`. It mutates the global object (in non-strict mode) and returns `undefined` by default.
* **Output:**

```text
Human { firstName: 'Mr.', lastName: 'X' }
undefined

```

---

