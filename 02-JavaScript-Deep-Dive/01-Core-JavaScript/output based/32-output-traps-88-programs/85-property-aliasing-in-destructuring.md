# Property Aliasing in Destructuring (4.20.35 AM.png)

### 7. Property Aliasing in Destructuring (`4.20.35 AM.png`)

```javascript
const { fName: feDEV } = { fName: "Mr.X" };
console.log(fName);

```

* **Explanation:** `{ fName: feDEV }` extracts the value of key `fName` and assigns it to a newly created variable named `feDEV`. No variable named `fName` is created in the scope.
* **Output:** `ReferenceError: fName is not defined`
* *(Logging `feDEV` would print `"Mr.X"`)*.

---

