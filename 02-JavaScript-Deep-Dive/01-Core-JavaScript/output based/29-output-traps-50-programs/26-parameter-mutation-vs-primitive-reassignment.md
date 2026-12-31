# Parameter Mutation vs. Primitive Reassignment (4.23.37 AM.png)

### 7. Parameter Mutation vs. Primitive Reassignment (`4.23.37 AM.png`)

```javascript
function getInfo(member, year) {
  member.name = 'FrontendMaster';
  year = '1947';
}

const person = { name: 'Dev' };
const birthYear = '2097';

getInfo(person, birthYear);

console.log(person, birthYear);

```

* **`member.name`:** Mutates the underlying shared object in memory $\rightarrow$ `person.name` becomes `'FrontendMaster'`.
* **`year`:** Primitive strings are passed by value; reassigning the parameter variable `year` does not change `birthYear` in the outer scope.
* **Output:** `{ name: 'FrontendMaster' } 2097`

---

