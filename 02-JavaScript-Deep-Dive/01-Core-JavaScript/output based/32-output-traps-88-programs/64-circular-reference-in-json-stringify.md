# Circular Reference in JSON.stringify (4.18.35 AM.png)

### 5. Circular Reference in `JSON.stringify` (`4.18.35 AM.png`)

```javascript
const obj = { name: "JS" };
obj.ref = obj;

const str = JSON.stringify(obj);
console.log(str);

```

* **Explanation:** `obj.ref` points to `obj` itself, creating an infinite circular reference. `JSON.stringify` cannot serialize circular structures.
* **Output:** `TypeError: Converting circular structure to JSON`

---

