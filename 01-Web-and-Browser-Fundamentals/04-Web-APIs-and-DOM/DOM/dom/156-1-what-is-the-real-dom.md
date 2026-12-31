# 1. What is the Real DOM?

The browser converts HTML into:

```html
<div>
  <h1>Hello</h1>
</div>
```

↓

```text
Document
 └─ div
     └─ h1
```

This is called:

```text
Real DOM
```

Whenever you modify it:

```javascript
heading.textContent = "Hi";
```

the browser may need to perform:

```text
Style Recalculation
↓
Layout (Reflow)
↓
Paint
↓
Composite
```

These operations become expensive in large applications. [3](https://dev.to/alamfatima1999/react-virtual-dom-reconciliation-fiber-354n)[4](https://medium.com/@ddhote780/react-behind-the-scenes-virtual-dom-reconciliation-render-phase-commit-phase-fiber-explained-c7625609491a)

---

