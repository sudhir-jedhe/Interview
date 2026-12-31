# Why It Improves Performance

## 1. Fewer DOM Operations

Instead of:

```text
Many DOM Mutations
```

React computes:

```text
Minimal DOM Mutations
```

Internal React materials explicitly state that React updates only the changed parts of the UI rather than the whole page.

---

## 2. Batched Updates

Multiple state changes:

```javascript
setA(...)
setB(...)
setC(...)
```

can be combined into fewer renders and commits. Modern React uses batching to reduce unnecessary work.

---

## 3. Prioritised Rendering

With Fiber:

```text
Typing
↑ High Priority

Analytics Update
↑ Low Priority
```

Urgent updates reach the screen faster.

---

## 4. Interruptible Work

Old React:

```text
All Work
Must Complete
```

Fiber:

```text
Pause
Resume
Yield to Browser
Continue Later
```

This keeps applications responsive during large updates.

---

