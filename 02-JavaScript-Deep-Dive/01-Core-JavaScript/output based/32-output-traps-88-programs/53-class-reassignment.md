# Class Reassignment (4.20.08 AM.png)

### 4. Class Reassignment (`4.20.08 AM.png`)

```javascript
class Person {
  constructor() {
    this.name = 'Frontend';
  }
}

Person = class AnotherPerson {
  constructor() {
    this.name = 'Master';
  }
};

const member = new Person();
console.log(member.name);

```

* **Concept:** A `class` declaration creates a mutable binding (`let`-like) in its scope. Reassigning `Person` to a new class definition updates the identifier to instantiate `AnotherPerson`.
* **Output:** `'Master'`

---

