# Method 1: Inspecting via the Console ([[Scopes]])

### Method 1: Inspecting via the Console (`[[Scopes]]`)

Chrome DevTools exposes internal V8 engine slots wrapped in double brackets (`[[...]]`).

1. Open **Chrome DevTools** (`F12` or `Cmd + Option + I` / `Ctrl + Shift + I`).
2. Go to the **Console** tab.
3. Type the function variable name: `console.dir(myDeposit)` or simply `myDeposit` and press **Enter**.
4. Expand the returned function object:

* Look down the properties list for **`[[Scopes]]`**.
* Expand `[[Scopes]]: Scopes[2]`.

```text
▼ deposit(amount)
  ► arguments: null
  ► caller: null
  ► length: 1
  ► name: "deposit"
  ▼ [[Scopes]]: Scopes[2]
    ▼ 0: Closure (makeAccount)
        accountHolder: "Kiara"
        balance: 1500
    ► 1: Global {window: Window, ...}

```

**What to notice:**

* **`Closure (makeAccount)`:** Holds only the variables that the inner function actually referenced (`accountHolder` and `balance`).
* **V8 Optimization:** Notice that `bankCode` is completely omitted from the closure `Context`. V8 parses the AST and prunes unreferenced variables from the heap context to conserve memory.

---

