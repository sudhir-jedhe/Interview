# Static Function Properties (4.25.35 AM.png)

### 3. Static Function Properties (`4.25.35 AM.png`)

```javascript
function showModal() {
  console.log(showModal.timeout);
}

showModal();
showModal.timeout = 200;
showModal.timeout = 100;
showModal();

```

* **First call:** `showModal.timeout` has not been set yet $\rightarrow$ `undefined`.
* **Second call:** `showModal.timeout` was reassigned to `100` $\rightarrow$ `100`.
* **Output:**

```text
undefined
100

```

---

