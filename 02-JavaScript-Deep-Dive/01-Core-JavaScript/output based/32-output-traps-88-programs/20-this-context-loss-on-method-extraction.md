# this Context Loss on Method Extraction (4.12.53 AM.png)

### 1. `this` Context Loss on Method Extraction (`4.12.53 AM.png`)

```javascript
const Person = {
  lang: "JS",
  show: function() {
    console.log(`Hi, ${this.lang}`);
  }
};

let fn = Person.show;
fn();

```

* **Explanation:** Assigning `Person.show` to a standalone variable `fn` strips it of its original `Person` object context. When `fn()` is invoked as a plain function call, `this` defaults to `window` (or `undefined` in strict mode), where `this.lang` is `undefined`.
* **Output:** `Hi, undefined`

---

