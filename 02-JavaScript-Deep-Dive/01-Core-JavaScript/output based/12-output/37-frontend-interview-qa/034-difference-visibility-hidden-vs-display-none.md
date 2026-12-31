# Difference: visibility: hidden vs. display: none

### 15. Difference: `visibility: hidden` vs. `display: none`

| Feature                  | `display: none`                                   | `visibility: hidden`                                                    |
| ------------------------ | ------------------------------------------------- | ----------------------------------------------------------------------- |
| **DOM Tree**             | Remains in DOM.                                   | Remains in DOM.                                                         |
| **Render Tree & Layout** | Removed completely; takes up **no layout space**. | Element is invisible, but **preserves its exact space and dimensions**. |
| **Reflow / Repaint**     | Triggers Reflow and Repaint.                      | Triggers Repaint only.                                                  |
| **Child Inheritance**    | Children are unconditionally hidden.              | Children can be made visible via child `visibility: visible`.           |
| **Accessibility**        | Hidden from screen readers.                       | Hidden from screen readers.                                             |

---

