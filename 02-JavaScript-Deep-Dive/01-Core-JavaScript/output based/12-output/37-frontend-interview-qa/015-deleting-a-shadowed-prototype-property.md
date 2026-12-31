# Deleting a shadowed prototype property

### 15. Deleting a shadowed prototype property

```javascript
const proto = { company: "Persistent" };
const employee = Object.create(proto);
employee.company = "Adobe";

delete employee.company;
console.log(employee.company);

```

* **Output**: `"Persistent"`
* **Why**: The `delete` operator only removes **own** properties from an object. Deleting `employee.company` removes the shadowed property on `employee`. Subsequent property access walks up the prototype chain and finds `proto.company`.

---

