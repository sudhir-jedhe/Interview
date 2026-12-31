# Method 2: Inspecting via the Sources Panel (Live Scope Chain)

### Method 2: Inspecting via the Sources Panel (Live Scope Chain)

To view the closure during active execution:

1. Go to the **Sources** tab.
2. Place a breakpoint inside the inner function (e.g., on the `balance += amount;` line).
3. Call the function in the Console: `myDeposit(500)`.
4. Execution will pause. Look at the right-hand **Scope** pane:

```text
▼ Scope
  ▼ Local
      amount: 500
      this: Window
  ▼ Closure (makeAccount)
      accountHolder: "Kiara"
      balance: 1500
  ▼ Global
      ...

```

* **Local:** Variables created within the current execution frame (`amount`).
* **Closure (`makeAccount`):** The persistent heap-allocated context retained across invocations.
* **Live mutation:** Double-click on `balance` in the DevTools Scope pane, change `1500` to `5000`, and resume execution (`F8`)—the function will execute using the updated closure value.

---

