# Objects Created with Object.create(null) (10.40.05 PM.png)

### 9. Objects Created with `Object.create(null)` (`10.40.05 PM.png`)

```javascript
const obj = Object.create(null);
const keyToCheck = 'randomKey';

if (obj.hasOwnProperty(keyToCheck)) {
  console.log('Key Found');
} else {
  console.log('Key Not Found');
}

```

* **Explanation:** `Object.create(null)` produces a "pure dictionary" object with **no prototype** (`obj.__proto__ === undefined`). Because it does not inherit from `Object.prototype`, methods like `hasOwnProperty`, `toString`, and `valueOf` do not exist on `obj`.
* **Output:** `TypeError: obj.hasOwnProperty is not a function`
* **Safe Alternative:** Use `Object.hasOwn(obj, keyToCheck)` or `Object.prototype.hasOwnProperty.call(obj, keyToCheck)`.

Here are the explanations and answers for this set of questions:

---

