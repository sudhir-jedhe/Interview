# let Scoping in Event Listeners inside Loops (10.37.32 PM.png)

### 8. `let` Scoping in Event Listeners inside Loops (`10.37.32 PM.png`)

```javascript
const button = document.getElementById("btn");

for (let i = 0; i < 5; i++) {
  button.addEventListener("click", function () {
    console.log("Button clicked", i);
  });
}

```

* **Explanation:** `for (let ...)` creates a fresh lexical binding of `i` for each iteration. Five separate event listeners are attached to the same button.
* **Result (when clicking the button once):**

```text
Button clicked 0
Button clicked 1
Button clicked 2
Button clicked 3
Button clicked 4

```

---

