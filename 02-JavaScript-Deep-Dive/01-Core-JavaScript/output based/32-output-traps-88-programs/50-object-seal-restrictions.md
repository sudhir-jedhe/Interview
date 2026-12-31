# Object.seal() Restrictions (4.19.12 AM.png)

### 1. `Object.seal()` Restrictions (`4.19.12 AM.png`)

```javascript
const person = { name: 'FrontendMaster' };
Object.seal(person);

person.name = "BackendMaster"; // Allowed (modifying existing property)
person.skill = "JS";           // Ignored (cannot add new properties)
delete person.name;            // Ignored (cannot delete sealed properties)

console.log(person);

```

* **Concept:** `Object.seal()` prevents adding new properties and marks existing properties as non-configurable (cannot be deleted). However, **existing writable properties can still be modified**.
* **Output:** `{ name: 'BackendMaster' }`

---

