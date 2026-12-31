# Object Method this Context (Screenshot 2026-08-24 at 5.45.11 AM)

### 9. Object Method `this` Context (`Screenshot 2026-08-24 at 5.45.11 AM`)

**Code:**

```javascript
var person = {
  name: "Sam",
  hello: function() {
    console.log(this.name);
  }
};

person.hello();

```

* **Output:** `"Sam"`
* **Explanation:**
* `person.hello()` invokes `hello` as a method on `person`.
* `this` binds to the `person` object, accessing `person.name` (`"Sam"`).

---

