# React Focus Trap Example

```jsx
import { useEffect, useRef } from "react";

function Modal({ isOpen, onClose }) {
  const modalRef = useRef();

  useEffect(() => {
    if (!isOpen) return;

    const modal = modalRef.current;

    const focusable = modal.querySelectorAll("button, input, a, textarea");

    const first = focusable[0];

    const last = focusable[focusable.length - 1];

    first.focus();

    const handleKeyDown = (event) => {
      if (event.key !== "Tab") return;

      if (event.shiftKey && document.activeElement === first) {
        event.preventDefault();
        last.focus();
      } else if (!event.shiftKey && document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    };

    modal.addEventListener("keydown", handleKeyDown);

    return () => {
      modal.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div role="dialog" aria-modal="true" ref={modalRef}>
      <input placeholder="Name" />

      <button>Save</button>

      <button onClick={onClose}>Close</button>
    </div>
  );
}
```

---

