# Array Mutation Methods (slice vs. splice vs. unshift) (4.19.27 AM.png)

### 3. Array Mutation Methods (`slice` vs. `splice` vs. `unshift`) (`4.19.27 AM.png`)

```javascript
const fruit = ['🍌', '🍊', '🍎'];

fruit.slice(0, 1);    // Returns ['🍌'], does NOT mutate original array
fruit.splice(0, 1);   // Removes 1 element at index 0 -> fruit is ['🍊', '🍎']
fruit.unshift('🍇'); // Adds '🍇' to front -> fruit is ['🍇', '🍊', '🍎']

console.log(fruit);

```

* **Output:** `[ '🍇', '🍊', '🍎' ]`

---

