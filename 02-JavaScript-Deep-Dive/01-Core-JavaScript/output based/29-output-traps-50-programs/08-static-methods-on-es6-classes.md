# Static Methods on ES6 Classes (4.25.59 AM.png)

### 8. Static Methods on ES6 Classes (`4.25.59 AM.png`)

```javascript
class Lizard {
  static colorChange(newColor) {
    this.newColor = newColor;
    return this.newColor;
  }

  constructor({ newColor = "orange" } = {}) {
    this.newColor = newColor;
  }
}

const tommy = new Lizard({ newColor: "orange" });
console.log(tommy.colorChange("blue"));

```

* **Explanation:** `static` methods exist strictly on the constructor class itself (`Lizard.colorChange()`), not on instances created via `new`. Calling `tommy.colorChange()` fails.
* **Output:** `TypeError: tommy.colorChange is not a function`

---

