# Custom Getter for Auto-Incrementing Property (10.50.53 PM.png)

### 7. Custom Getter for Auto-Incrementing Property (`10.50.53 PM.png`)

To make `magicObject.a` log `1`, then `2`, then `3`:

```javascript
let count = 1;
const magicObject = {
  get a() {
    return count++;
  }
};

console.log(magicObject.a); // 1
console.log(magicObject.a); // 2
console.log(magicObject.a); // 3

```

---

