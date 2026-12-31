# parseInt() Parsing Behavior (4.23.46 AM.png)

### 3. `parseInt()` Parsing Behavior (`4.23.46 AM.png`)

```javascript
console.log(parseInt('10+2'));
console.log(parseInt('7FM'));

```

* **`parseInt('10+2')`:** Parses digits from left to right until encountering non-digit character `+`, returning `10`.
* **`parseInt('7FM')`:** Parses digit `7` and stops at non-digit `F`, returning `7`.
* **Output:**

```text
10
7

```

---

