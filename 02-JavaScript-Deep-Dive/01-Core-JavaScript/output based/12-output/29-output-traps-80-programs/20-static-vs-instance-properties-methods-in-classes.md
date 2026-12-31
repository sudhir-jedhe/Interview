# Static vs. Instance Properties & Methods in Classes (9.02.14 PM.png)

### 1. Static vs. Instance Properties & Methods in Classes (`9.02.14 PM.png`)

```javascript
class Language {
  static library = 'Vue';
  library = 'React';

  log() {
    console.log(this.library);
  }

  static log() {
    console.log(this.library);
  }
}

const obj = new Language();
obj.log();
Language.log();

```

* **`obj.log()`:** `this` points to the instance `obj`. The instance property `library` is `'React'`.
* **`Language.log()`:** `this` points to the constructor/class `Language`. The static property `library` is `'Vue'`.
* **Output:**

```text
React
Vue

```

---

