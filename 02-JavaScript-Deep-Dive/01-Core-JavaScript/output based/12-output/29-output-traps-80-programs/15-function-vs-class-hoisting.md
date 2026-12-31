# Function vs. class Hoisting (10.32.12 PM.png)

### 5. Function vs. `class` Hoisting (`10.32.12 PM.png`)

```javascript
show();

function show() {
  console.log('Hello!');
}

class Test {}

```

* **`show()`:** Function declarations are hoisted completely with their definitions to the top of the scope $\rightarrow$ Calling `show()` executes successfully.
* **`class Test`:** Classes are **not** initialized upon hoisting; they reside in the **Temporal Dead Zone (TDZ)** until execution reaches their declaration line.
* **Output:** `Hello!`

---

