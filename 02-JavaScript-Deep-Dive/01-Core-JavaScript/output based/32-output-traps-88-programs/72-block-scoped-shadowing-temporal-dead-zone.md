# Block-Scoped Shadowing & Temporal Dead Zone (4.19.02 AM.png)

### 3. Block-Scoped Shadowing & Temporal Dead Zone (`4.19.02 AM.png`)

```javascript
const MESSAGE = 108;

function getInfo() {
  console.log(MESSAGE);
  const MESSAGE = 'sadgamaya';
}

getInfo();

```

* **Explanation:** The local `const MESSAGE` declaration is hoisted to the top of `getInfo()`, shadowing the outer `108`. Accessing `MESSAGE` before its declaration line triggers the Temporal Dead Zone (TDZ).
* **Output:** `ReferenceError: Cannot access 'MESSAGE' before initialization`

---

