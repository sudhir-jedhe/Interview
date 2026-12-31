# Function Constructor vs. Prototype Methods (4.25.25 AM.png)

### 6. Function Constructor vs. Prototype Methods (`4.25.25 AM.png`)

```javascript
function Human(firstName, lastName) {
  this.firstName = firstName;
  this.lastName = lastName;
}

const member = new Human("Frontend", "Master");

Human.getFullName = function () {
  return `${this.firstName}${this.lastName}`;
};

console.log(member.getFullName());

```

* **Explanation:** `Human.getFullName` attaches a static method directly to the constructor function `Human`, not to `Human.prototype`. Instance `member` cannot access static methods.
* **Output:** `TypeError: member.getFullName is not a function`
* *(To make it accessible to instances, define `Human.prototype.getFullName = ...`)*.

---

