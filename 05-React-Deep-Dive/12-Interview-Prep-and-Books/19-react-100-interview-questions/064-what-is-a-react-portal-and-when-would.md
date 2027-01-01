# Question 64: What is a React portal, and when would you use one?

### Question 64: What is a React portal, and when would you use one?

- **Category:** Concept | **Level:** Intermediate
- **Direct Answer:** `createPortal(children, domNode)` renders JSX into a different physical DOM container (such as `document.body`) while keeping the component logically inside its original React tree for Context and synthetic event bubbling.
- **Detailed Explanation:**
- Solves CSS stacking-context (`z-index`) and `overflow: hidden` clipping issues for modals, tooltips, dropdown menus, and toast notifications.

- **Example:**

```js
import { createPortal } from "react-dom";

function Modal({ children }) {
  return createPortal(
    <div className="modal-backdrop">{children}</div>,
    document.body,
  );
}
```

- **Important Distinction:** A portal relocates only the physical DOM node—it remains a normal child inside React's Context and component hierarchy.

---
