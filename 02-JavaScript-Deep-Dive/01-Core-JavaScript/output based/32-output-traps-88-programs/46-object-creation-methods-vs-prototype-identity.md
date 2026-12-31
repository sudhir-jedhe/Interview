# Object Creation Methods vs. Prototype Identity (4.13.18 AM.jpg)

### 7. Object Creation Methods vs. Prototype Identity (`4.13.18 AM.jpg`)

* **`obj2 = new Object()`**, **`obj3 = Object.assign({}, {})`**, **`obj4 = Object.create({})`**: Create plain object instances inheriting from `Object.prototype` (shown as `{}`).
* **`obj5 = new test()`**: Creates an instance whose constructor link points specifically to `function test() {}`.
* **Output Display:** `obj5` is displayed as `test {}` with constructor `test`.

---

