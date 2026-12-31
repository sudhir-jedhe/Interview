# JavaScript Proxy Traps (4.19.07 AM.png)

### 2. JavaScript `Proxy` Traps (`4.19.07 AM.png`)

```javascript
const handler = {
  set: () => console.log('Added a new property!'),
  get: () => console.log('Accessed a property!')
};

const person = new Proxy({}, handler);

person.name = 'FrontendMaster';
person.name;

```

* **`person.name = 'FrontendMaster'`:** Triggers the `set` trap $\rightarrow$ Logs `'Added a new property!'`.
* **`person.name`:** Triggers the `get` trap $\rightarrow$ Logs `'Accessed a property!'`.
* **Output:**

```text
Added a new property!
Accessed a property!

```

---

