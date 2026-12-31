# 4. Focus Management

## Modal Focus Trap

```jsx
import { useEffect, useRef } from "react";

function Modal({ open }) {
  const closeBtnRef = useRef();

  useEffect(() => {
    if (open) {
      closeBtnRef.current.focus();
    }
  }, [open]);

  if (!open) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
    >
      <h2 id="dialog-title">
        Confirmation
      </h2>

      <button ref={closeBtnRef}>
        Close
      </button>
    </div>
  );
}
```

***

