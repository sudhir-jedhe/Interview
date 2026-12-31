# localStorage String Serialization Trap (10.48.22 PM.png)

### 7. `localStorage` String Serialization Trap (`10.48.22 PM.png`)

```javascript
localStorage.setItem('pass', false);
const isPass = localStorage.getItem('pass');

if (isPass) {
  console.log('Congrats You Cleared Exam');
} else {
  console.log('Better Luck Next Time');
}

```

* **The Trap:** `localStorage` stores all values strictly as **strings**. Storing `false` saves the literal string `"'false'"`.
* `localStorage.getItem('pass')` returns `"false"`. Non-empty strings in JavaScript are **truthy**.
* **Output:** `'Congrats You Cleared Exam'`

---

