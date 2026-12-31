# Object Spread & Property Order (4.21.07 AM.png)

### 6. Object Spread & Property Order (`4.21.07 AM.png`)

```javascript
const obj = { a: 'Mr.X', b: 21 };
const dat = { c: true, ...obj };

console.log(dat);

```

* **Explanation:** Object spread shallow-copies enumerable properties from `obj` into `dat`.
* **Output:** `{ c: true, a: 'Mr.X', b: 21 }`

---

