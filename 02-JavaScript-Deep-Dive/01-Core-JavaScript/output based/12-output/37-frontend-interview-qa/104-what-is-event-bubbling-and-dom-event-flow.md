# What is Event Bubbling and DOM Event Flow?

### 15. What is Event Bubbling and DOM Event Flow?

The standard W3C event flow consists of **3 phases**:

```text
                 | |
  1. Capturing   | |  3. Bubbling
     Phase       | |     Phase
                 v |
             [Target Node]

```

1. **Capturing Phase:** The event travels downward from `window` $\rightarrow$ `document` $\rightarrow$ `<html>` $\rightarrow$ `<body>` down through ancestors to the target.
2. **Target Phase:** The event reaches the element where the interaction occurred (`event.target`).
3. **Bubbling Phase:** The event travels back upward from the target element through all parent ancestors up to `window`.

`event.stopPropagation()` stops the event from traversing further along the chain.

---

