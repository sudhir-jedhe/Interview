# Iterating Plain Objects with forEach (10.48.04 PM.png)

### 3. Iterating Plain Objects with `forEach` (`10.48.04 PM.png`)

```javascript
const obj = { name: 'JS', lib: 'React' };
obj.forEach(function(key, value) { ... });

```

* **Explanation:** `forEach` is a method on `Array.prototype`, not `Object.prototype`. Plain objects do not have a `.forEach()` method.
* **Output:** `TypeError: obj.forEach is not a function`
* **Fix:** Use `Object.entries(obj).forEach(([key, value]) => ...)` or `for...in`.

---

