## Option 3: Motion Reduction Accessibility

Respect `prefers-reduced-motion`:

```css
@media (prefers-reduced-motion) {
  .modal {
    transition: none;
  }
}
```

Very important for accessibility.

---

# 3. Backdrop Click to Close

Users expect this behaviour.

Examples:

```txt
Twitter
Facebook
Amazon
YouTube
```

---

## Basic Approach

Clicking backdrop closes modal.

Clicking modal content does NOT close.

---

## Implementation

Backdrop:

```jsx
<div
  className="backdrop"
  onClick={onClose}
>
```

Modal content:

```jsx
<div
  className="modal"
  onClick={(e) =>
    e.stopPropagation()
  }
>
```

---

## Behaviour

```txt
Click backdrop
        ↓
onClose runs
        ↓
Modal closes

Click modal content
        ↓
stopPropagation
        ↓
Modal remains open
```

---

## Optional: Prop to Enable/Disable Backdrop Close

```jsx
{
  closeOnBackdrop && <div onClick={onClose} />;
}
```

Some critical modals shouldn't close on backdrop click:

```txt
Payment
Session Timeout
Confirm Delete
```

Example usage:

```jsx
<Modal closeOnBackdrop={false} />
```

---

## Confirm Before Closing (Optional)

For unsaved changes:

```jsx
function handleBackdropClose() {
  if (isDirty) {
    const confirmed = window.confirm("Discard changes?");

    if (!confirmed) return;
  }

  onClose();
}
```

Used in:

```txt
Notion
Google Docs
Chat Composer
```

---

# Full Enhanced Modal Component

```jsx
import { useEffect, useRef, useState } from "react";

import { createPortal } from "react-dom";

import { motion, AnimatePresence } from "framer-motion";

export default function Modal({
  title,
  content,
  onClose,
  closeOnBackdrop = true,
}) {
  const modalRef = useRef(null);

  const previouslyFocused = useRef(null);

  const [isOpen, setIsOpen] = useState(false);

  useEffect(() => {
    setIsOpen(true);

    previouslyFocused.current = document.activeElement;

    setTimeout(() => {
      const focusables = modalRef.current?.querySelectorAll(
        "button,a,input,select,textarea",
      );

      focusables?.[0]?.focus();
    }, 50);

    return () => {
      previouslyFocused.current?.focus();
    };
  }, []);

  function handleKeyDown(event) {
    if (event.key === "Escape") {
      onClose();
      return;
    }

    if (event.key !== "Tab") return;

    const focusables = modalRef.current?.querySelectorAll(
      "button,a,input,select,textarea",
    );

    if (!focusables?.length) return;

    const first = focusables[0];

    const last = focusables[focusables.length - 1];

    if (event.shiftKey) {
      if (document.activeElement === first) {
        event.preventDefault();
        last.focus();
      }
    } else {
      if (document.activeElement === last) {
        event.preventDefault();
        first.focus();
      }
    }
  }

  function handleBackdropClick() {
    if (closeOnBackdrop) {
      onClose();
    }
  }

  return createPortal(
    <AnimatePresence>
      {isOpen && (
        <motion.div
          className="backdrop"
          initial={{
            opacity: 0,
          }}
          animate={{
            opacity: 1,
          }}
          exit={{
            opacity: 0,
          }}
          onClick={handleBackdropClick}
        >
          <motion.div
            ref={modalRef}
            className="modal"
            role="dialog"
            aria-modal="true"
            aria-labelledby="modal-title"
            initial={{
              scale: 0.9,
              opacity: 0,
            }}
            animate={{
              scale: 1,
              opacity: 1,
            }}
            exit={{
              scale: 0.9,
              opacity: 0,
            }}
            onClick={(e) => e.stopPropagation()}
            onKeyDown={handleKeyDown}
            tabIndex={-1}
          >
            <div className="modal-header">
              <h3 id="modal-title">{title}</h3>

              <button onClick={onClose} aria-label="Close modal">
                ✕
              </button>
            </div>

            <div className="modal-body">{content}</div>

            <div className="modal-footer">
              <button onClick={onClose}>Close</button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>,

    document.body,
  );
}
```

---

# Combined Behaviour

```txt
Modal opens
      ↓
Focus moves inside modal
      ↓
Tab cycles inside modal
      ↓
Escape closes modal
      ↓
Fade + Scale animation
      ↓
Backdrop closes if allowed
      ↓
Focus restored to trigger
```

---

# Senior React Interview Answer

> To make the modal production-grade, I add three critical features. First, a **focus trap** using refs and a Tab key handler ensures focus stays inside the modal and restores it to the previously focused element on close — essential for WCAG accessibility. Second, **open and close animations** are handled either using CSS transitions or `framer-motion`'s `AnimatePresence` for physics-based, exit-aware animations while respecting `prefers-reduced-motion`. Third, **backdrop click** closes the modal, but I stop event propagation from the modal content and provide a `closeOnBackdrop` prop for critical modals like payments, session expiry, or unsaved changes. Combined with priority queues, singleton services, and portals, this design produces a fully accessible, animated, enterprise-grade modal system similar to Material UI, Chakra UI, and Radix UI.
