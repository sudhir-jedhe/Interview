# Undeclared Assignment in "use strict" (4.24.56 AM.png)

### 4. Undeclared Assignment in `"use strict"` (`4.24.56 AM.png`)

```javascript
function getAge() {
  "use strict";
  salary = 8212;
  console.log(salary);
}

getAge();

```

* **Explanation:** In strict mode, assigning a value to an undeclared identifier (`salary = 8212`) prevents implicit global creation and throws an error immediately.
* **Output:** `ReferenceError: salary is not defined`

---

