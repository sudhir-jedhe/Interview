# Objects as Object Keys ([object Object]) (4.19.36 AM.png)

### 9. Objects as Object Keys (`[object Object]`) (`4.19.36 AM.png`)

```javascript
const animals = {};
let dog = { emoji: '🐶' };
let cat = { emoji: '🐱' };

animals[dog] = { ...dog, name: "Dug" };
animals[cat] = { ...cat, name: "Bux" };

console.log(animals[dog]);

```

* **Explanation:** Plain objects cannot be direct keys in standard objects; they are converted to strings via `.toString()` $\rightarrow$ `"[object Object]"`.
* `animals[dog]` sets key `"[object Object]"` to `{ emoji: '🐶', name: 'Dug' }`.
* `animals[cat]` overwrites key `"[object Object]"` with `{ emoji: '🐱', name: 'Bux' }`.

* Reading `animals[dog]` accesses `animals["[object Object]"]`.
* **Output:** `{ emoji: '🐱', name: 'Bux' }`

---

