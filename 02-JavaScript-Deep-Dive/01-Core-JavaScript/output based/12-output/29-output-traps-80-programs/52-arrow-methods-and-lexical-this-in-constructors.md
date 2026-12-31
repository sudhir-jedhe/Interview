# Arrow Methods and Lexical this in Constructors (10.34.52 PM.png)

### 5. Arrow Methods and Lexical `this` in Constructors (`10.34.52 PM.png`)

```javascript
function show() {
  this.lang = 'React';
  this.showLang = () => {
    console.log(this.lang);
  };
}

const data = new show();
const fn = data.showLang;
fn();

```

* **Concept:** Arrow functions do not bind their own `this`; they capture `this` lexically from the scope where they were created.
* When `new show()` executed, `this` pointed to the instance `data`. The arrow function permanently binds `this` to that instance, regardless of how `fn()` is invoked later.
* **Output:** `"React"`

---

