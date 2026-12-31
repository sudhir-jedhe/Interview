# Macro-Task Event Loop Timing (8.59.44 PM.png)

### 7. Macro-Task Event Loop Timing (`8.59.44 PM.png`)

```javascript
setTimeout(() => {
  console.log("🌳");
}, 1000);

```

* **Concept:** `setTimeout` places its callback into the **Macro-Task (Timer) Queue**.
* After at least 1000 milliseconds (and once the call stack is clear), the event loop pushes the callback onto the call stack to run.
* **Output (after 1s):** `🌳`

---

