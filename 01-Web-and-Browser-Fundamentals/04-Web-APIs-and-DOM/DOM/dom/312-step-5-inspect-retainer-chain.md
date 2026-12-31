# Step 5: Inspect Retainer Chain

The most important step.

For any leaked node:

```text
Retainers
```

shows:

```text
Window
 ↓
Component
 ↓
Listener
 ↓
Detached Element
```

or

```text
Timer
 ↓
Closure
 ↓
Large Object
```

This identifies exactly what is keeping memory alive. DevTools specifically exposes retained references for detached elements. [5](https://persistentsystems.sharepoint.com/sites/allcompany/Shared%20Documents/Apps/Yammer/ninad_madhav-PSL%20Format%202.pdf?web=1)

---

