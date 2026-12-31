# Destructuring Assignment into Array Index (4.18.57 AM.png)

### 6. Destructuring Assignment into Array Index (`4.18.57 AM.png`)

```javascript
const pets = ['🐶', '🦁'];

({ item: pets[2] } = { item: '🐼' });

console.log(pets);

```

* **Explanation:** Destructuring unpacks `item` (`'🐼'`) and assigns it to `pets[2]`, appending it to index 2 of the array.
* **Output:** `[ '🐶', '🦁', '🐼' ]`

---

