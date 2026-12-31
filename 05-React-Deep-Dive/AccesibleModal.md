***AccesibleModal.md***

# Accessible Modal Dialog with Keyboard Interactions (React)

This is one of the most common accessibility-focused React interview questions.

## Requirements

✅ Open Modal

✅ Close Modal

✅ Close on `ESC`

✅ Focus Trap (`TAB` stays inside modal)

✅ Return focus to trigger button

✅ Close on backdrop click

✅ Accessible (`role="dialog"`)

✅ ARIA Support

---

# App.jsx

```jsx
import React, { useRef, useState } from "react";

import Modal from "./Modal";

export default function App() {
  const [open, setOpen] = useState(false);

  const buttonRef = useRef(null);

  return (
    <div>
      <h1>Modal Dialog</h1>

      <button ref={buttonRef} onClick={() => setOpen(true)}>
        Open Modal
      </button>

      {open && (
        <Modal
          onClose={() => {
            setOpen(false);

            buttonRef.current?.focus();
          }}
        />
      )}
    </div>
  );
}
```

---

# Modal.jsx

```jsx
import React, { useEffect, useRef } from "react";

export default function Modal({ onClose }) {
  const modalRef = useRef(null);

  const firstFocusableRef = useRef(null);

  const lastFocusableRef = useRef(null);

  useEffect(() => {
    firstFocusableRef.current?.focus();

    const handleKeyDown = (e) => {
      // ESC

      if (e.key === "Escape") {
        onClose();
      }

      // Focus Trap

      if (e.key === "Tab") {
        if (e.shiftKey) {
          if (document.activeElement === firstFocusableRef.current) {
            e.preventDefault();

            lastFocusableRef.current?.focus();
          }
        } else {
          if (document.activeElement === lastFocusableRef.current) {
            e.preventDefault();

            firstFocusableRef.current?.focus();
          }
        }
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [onClose]);

  const handleBackdropClick = (e) => {
    if (e.target === modalRef.current) {
      onClose();
    }
  };

  return (
    <div ref={modalRef} className="backdrop" onClick={handleBackdropClick}>
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        className="modal"
      >
        <h2 id="modal-title">Confirm Action</h2>

        <p>Are you sure you want to continue?</p>

        <div>
          <button ref={firstFocusableRef} onClick={onClose}>
            Cancel
          </button>

          <button
            ref={lastFocusableRef}
            onClick={() => {
              alert("Confirmed");

              onClose();
            }}
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
}
```

---

# CSS

```css
.backdrop {
  position: fixed;
  inset: 0;
  background: rgba(0, 0, 0, 0.5);

  display: flex;
  justify-content: center;
  align-items: center;
}

.modal {
  background: white;
  padding: 20px;
  border-radius: 8px;
  width: 400px;
}
```

---

# Keyboard Support

## ESC Close

```jsx
if (e.key === "Escape") {
  onClose();
}
```

Behaviour:

```text
ESC
↓
Modal Closes
```

---

## TAB Focus Trap

Before:

```text
Button1
Button2
↓
Focus leaves modal ❌
```

After:

```text
Button1
Button2
↓
Button1 ✅
```

---

## Shift + TAB

```text
Button1
↑ Shift+Tab
↓
Button2 ✅
```

---

# Accessibility

```jsx
role="dialog"
aria-modal="true"
aria-labelledby="modal-title"
```

Screen readers understand:

```text
Dialog Opened
Focus Moved
Modal Active
```

---

# Advanced Production Features

```text
✅ Portal (ReactDOM.createPortal)

✅ Body Scroll Lock

✅ Focus Restoration

✅ Nested Modals

✅ Animations

✅ Framer Motion

✅ Focus Trap Library

✅ Click Outside

✅ Escape Close

✅ Screen Reader Support

✅ Trap Screen Reader Navigation
```

---

# Interview Follow-Up Questions

### Why trap focus?

Without it:

```text
TAB
↓
User reaches page behind modal
```

Bad accessibility.

---

### Why restore focus?

```text
Open Modal
↓
Close Modal
↓
Return to trigger button
```

Required for accessibility.

---

### Why use Portal?

```jsx
ReactDOM.createPortal(modal, document.body);
```

Avoids:

```text
overflow: hidden
z-index issues
stacking-context issues
```

---

# Senior-Level Architecture

```text
ModalProvider
      ↓
Portal
      ↓
FocusTrap
      ↓
Keyboard Manager
      ↓
Modal Component
```

This is the accessibility-compliant implementation typically expected in Senior React machine-coding interviews.

# Production Modal Architecture (Senior / Staff Level)

```text
App
 │
 ▼
ModalProvider
 │
 ▼
Portal Layer
 │
 ▼
FocusTrap
 │
 ▼
Keyboard Manager
 │
 ▼
Modal Component
```

This architecture separates concerns and scales to:

```text
✅ Multiple Modals
✅ Nested Modals
✅ Global Modal Service
✅ Accessibility
✅ ESC Handling
✅ Focus Management
✅ Portals
✅ Animations
✅ Modal Queue
```

---

# Folder Structure

```text
src
│
├── modal
│   ├── ModalProvider.jsx
│   ├── ModalContext.js
│   ├── ModalRoot.jsx
│   ├── FocusTrap.jsx
│   ├── KeyboardManager.jsx
│   ├── Modal.jsx
│   └── useModal.js
│
├── App.jsx
│
└── index.js
```

---

# 1. Modal Context

```jsx
import { createContext, useContext } from "react";

export const ModalContext = createContext();

export const useModal = () => useContext(ModalContext);
```

---

# 2. ModalProvider

Global modal management.

```jsx
import { useState } from "react";

import { ModalContext } from "./ModalContext";

import ModalRoot from "./ModalRoot";

export default function ModalProvider({ children }) {
  const [modals, setModals] = useState([]);

  const openModal = (modal) => setModals((prev) => [...prev, modal]);

  const closeModal = () => setModals((prev) => prev.slice(0, -1));

  return (
    <ModalContext.Provider
      value={{
        openModal,
        closeModal,
      }}
    >
      {children}

      <ModalRoot modals={modals} />
    </ModalContext.Provider>
  );
}
```

---

# 3. Portal Layer

```jsx
import { createPortal } from "react-dom";

import Modal from "./Modal";

export default function ModalRoot({ modals }) {
  return createPortal(
    <>
      {modals.map((ModalComponent, index) => (
        <Modal key={index}>
          <ModalComponent />
        </Modal>
      ))}
    </>,
    document.body,
  );
}
```

Why Portal?

```text
Avoid z-index issues

Avoid overflow hidden

Render above page
```

---

# 4. Focus Trap

Accessibility requirement.

```jsx
import { useEffect, useRef } from "react";

export default function FocusTrap({ children }) {
  const containerRef = useRef();

  useEffect(() => {
    const focusable = containerRef.current.querySelectorAll(
      "button,input,select,textarea,a[href]",
    );

    const first = focusable[0];

    const last = focusable[focusable.length - 1];

    const handleTab = (e) => {
      if (e.key !== "Tab") return;

      if (e.shiftKey) {
        if (document.activeElement === first) {
          e.preventDefault();

          last.focus();
        }
      } else {
        if (document.activeElement === last) {
          e.preventDefault();

          first.focus();
        }
      }
    };

    document.addEventListener("keydown", handleTab);

    first?.focus();

    return () => document.removeEventListener("keydown", handleTab);
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
```

---

# 5. Keyboard Manager

Handles all modal keyboard interactions.

```jsx
import { useEffect } from "react";

export default function KeyboardManager({ onClose }) {
  useEffect(() => {
    const handleKeyDown = (e) => {
      switch (e.key) {
        case "Escape":
          onClose();
          break;

        default:
          break;
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => document.removeEventListener("keydown", handleKeyDown);
  }, [onClose]);

  return null;
}
```

---

# 6. Modal Component

```jsx
import { useModal } from "./ModalContext";

import FocusTrap from "./FocusTrap";

import KeyboardManager from "./KeyboardManager";

export default function Modal({ children }) {
  const { closeModal } = useModal();

  const backdropClick = (e) => {
    if (e.target === e.currentTarget) {
      closeModal();
    }
  };

  return (
    <div className="backdrop" onClick={backdropClick}>
      <KeyboardManager onClose={closeModal} />

      <FocusTrap>
        <div role="dialog" aria-modal="true" className="modal">
          {children}
        </div>
      </FocusTrap>
    </div>
  );
}
```

---

# Example Usage

```jsx
import { useModal } from "./modal/ModalContext";

function UserModal() {
  const { closeModal } = useModal();

  return (
    <>
      <h2>User Details</h2>

      <button onClick={closeModal}>Close</button>
    </>
  );
}
```

---

# Open Modal Anywhere

```jsx
function Dashboard() {
  const { openModal } = useModal();

  return <button onClick={() => openModal(UserModal)}>Open User Modal</button>;
}
```

---

# Enterprise Extensions

## Modal Queue

```text
Modal A
↓
Modal B
↓
Modal C
```

Stack automatically maintained.

---

## Nested Modals

```text
Settings
  ↓
Theme
   ↓
Theme Preview
```

Supported via stack.

---

## Animation Layer

```jsx
AnimatePresence;
motion.div;
```

Framer Motion integration.

---

## Body Scroll Lock

```jsx
useEffect(() => {
  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = "";
  };
}, []);
```

---

# Interview Discussion

### Why Portal?

```text
Modal must render outside
application DOM hierarchy.
```

---

### Why Focus Trap?

```text
Accessibility

TAB
stays inside dialog
```

---

### Why ModalProvider?

```text
Open modal from anywhere

Without prop drilling
```

---

### Why Keyboard Manager?

```text
Single place for

ESC
Enter
Shortcuts

instead of every modal
implementing them
```

---

# Staff Engineer Answer

> A scalable modal system separates modal state management, rendering, accessibility, and keyboard interactions into independent layers. A `ModalProvider` manages the modal stack, a Portal handles rendering outside the DOM hierarchy, a FocusTrap enforces accessibility, a Keyboard Manager centralises shortcut handling, and the Modal component remains a simple presentation layer. This architecture supports nested modals, global modal orchestration, animations, and enterprise-scale applications.

******************

Your notes have a good structure and cover the main requirements expected in a Senior React machine-coding interview. However, **the implementation is not yet fully accessible or production-ready**.

There are several important issues in both versions:

1. Focus restoration happens at the wrong time.
2. The focus trap only handles the first and last buttons, not all focusable elements.
3. The trap fails when there are no focusable elements or when focus starts outside the modal.
4. The modal does not prevent interaction with background content.
5. The global modal architecture has problems with nested modals and focus management.
6. The body scroll-lock implementation can incorrectly restore the page's previous styles.

Let's correct these systematically.

# **1. Problems in the basic implementation**

| Problem                                              | Why it matters                                                | Correction                               |
| ---------------------------------------------------- | ------------------------------------------------------------- | ---------------------------------------- |
| Calling `buttonRef.current.focus()` inside `onClose` | The modal is still mounted at that moment                     | Restore focus after it closes            |
| Hardcoded first/last focusable refs                  | Doesn't support dynamic modal content                         | Query focusable elements dynamically     |
| No focusable elements                                | TAB trap breaks                                               | Focus the dialog container               |
| No initial focus fallback                            | Dialog may open without a usable focus target                 | Give dialog `tabIndex="-1"`              |
| No background isolation                              | Keyboard and screen-reader users may reach background content | Use `inert` on background content        |
| No accessible description                            | Screen reader users may miss dialog context                   | Add `aria-describedby` where appropriate |

**Important:** `role="dialog"` and `aria-modal="true"` communicate dialog semantics. They do not automatically implement focus trapping, keyboard navigation, or background isolation.

# **2. Corrected accessible modal implementation**

For a production application, a mature dialog primitive is usually preferable to implementing every accessibility edge case yourself. But for a machine-coding interview, this implementation demonstrates the essential mechanics.

## **App.jsx**

```javascript

import { useRef, useState } from "react";
import Modal from "./Modal";

export default function App() {
  const [open, setOpen] = useState(false);
  const buttonRef = useRef(null);

  return (
    <main>
      <h1>Accessible Modal</h1>

      <button
        ref={buttonRef}
        onClick={() => setOpen(true)}
      >
        Open Modal
      </button>

      {open && (
        <Modal
          onClose={() => setOpen(false)}
          returnFocusRef={buttonRef}
        />
      )}
    </main>
  );
}

```

## **Modal.jsx**

```javascript

import { useEffect, useRef } from "react";

export default function Modal({
  onClose,
  returnFocusRef,
}) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const previousFocus = document.activeElement;

    // Move focus into the dialog.
    const initialFocus = dialog.querySelector(
      "[data-autofocus], button, input, select, textarea, a[href]"
    );

    (initialFocus || dialog).focus();

    function getFocusableElements() {
      return Array.from(
        dialog.querySelectorAll(
          'a[href], button:not([disabled]), input:not([disabled]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])'
        )
      ).filter(
        (element) =>
          !element.hasAttribute("hidden") &&
          element.getAttribute("aria-hidden") !== "true"
      );
    }

    function handleKeyDown(event) {
      if (event.key === "Escape") {
        event.preventDefault();
        onClose();
        return;
      }

      if (event.key !== "Tab") return;

      const focusable = getFocusableElements();

      if (focusable.length === 0) {
        event.preventDefault();
        dialog.focus();
        return;
      }

      const first = focusable[0];
      const last = focusable[focusable.length - 1];

      if (
        event.shiftKey &&
        (document.activeElement === first ||
          !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        last.focus();
      } else if (
        !event.shiftKey &&
        (document.activeElement === last ||
          !dialog.contains(document.activeElement))
      ) {
        event.preventDefault();
        first.focus();
      }
    }

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);

      // Restore focus after the dialog is removed.
      const target = returnFocusRef?.current;

      if (target?.isConnected) {
        target.focus();
      } else if (
        previousFocus instanceof HTMLElement &&
        previousFocus.isConnected
      ) {
        previousFocus.focus();
      }
    };
  }, [onClose, returnFocusRef]);

  function handleBackdropClick(event) {
    if (event.target === event.currentTarget) {
      onClose();
    }
  }

  return (
    <div
      className="backdrop"
      onMouseDown={handleBackdropClick}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        aria-describedby="modal-description"
        tabIndex={-1}
        className="modal"
      >
        <h2 id="modal-title">Confirm Action</h2>

        <p id="modal-description">
          Are you sure you want to continue?
        </p>

        <button onClick={onClose}>
          Cancel
        </button>

        <button
          onClick={() => {
            console.log("Confirmed");
            onClose();
          }}
        >
          Confirm
        </button>
      </div>
    </div>
  );
}

```

**Note:** This is an interview-level foundation, not a complete implementation of the WAI-ARIA dialog pattern. A robust focus trap must also account for dynamically disabled or hidden controls, radio groups, shadow DOM, and programmatic focus changes. For production, use a tested dialog primitive.

# **3. Important bug in the corrected example**

There is one more subtle React issue worth understanding.

In `App.jsx`, this callback is recreated on every render:

```javascript
onClose={() => setOpen(false)}
```

Because `onClose` is an Effect dependency, the Modal Effect can clean up and run again if its parent re-renders while the modal is open.

That can cause unnecessary focus restoration and refocusing.

For a cleaner implementation, stabilize the callback:

```javascript
import { useCallback } from "react";

const handleClose = useCallback(() => {
  setOpen(false);
}, []);
```

Then:

```javascript
<Modal
  onClose={handleClose}
  returnFocusRef={buttonRef}
/>
```

This is a useful interview discussion about **Effect dependencies and focus-management side effects**.

# **4. Problems in your ModalProvider architecture**

Your architecture is a good starting point, but some details need improvement.

### **A. Modal stack should store configuration, not just components**

Instead of:

```javascript
const openModal = (modal) =>
  setModals((prev) => [...prev, modal]);
```

Consider storing descriptors:

```javascript
{
  id: crypto.randomUUID(),
  component: UserModal,
  props: { userId: 101 },
  returnFocusElement: document.activeElement
}
```

Benefits:

- Unique modal identity.
- Support for component props.
- Correct focus restoration.
- Better stack management.
- Easier debugging.

### **B. Only the topmost modal should handle Escape**

Imagine:

```plaintext
Modal A
   |
   ▼
Modal B
   |
   ▼
Modal C
```

If all three register document-level Escape handlers, pressing Escape could close multiple modals.

Correct behavior:

```plaintext
Escape
  |
  ▼
Close Modal C only
  |
  ▼
Modal B remains active
```

The modal manager should route keyboard events to the topmost active dialog.

### **C. Your FocusTrap has limitations**

This selector:

```javascript
"button,input,select,textarea,a[href]"
```

does not cover every possible focusable element.

Examples include:

- Elements with `tabIndex={0}`.
- Contenteditable elements.
- Certain custom interactive controls.

Also, checking only whether focus is on the first or last element is insufficient for every focus-management situation.

For a production implementation, use a tested focus-trap implementation.

### **D. ModalProvider context value**

Your provider currently creates a new context value on every render:

```javascript
<ModalContext.Provider
  value={{ openModal, closeModal }}
>
```

You can stabilize the callbacks and provider value with `useCallback` and `useMemo`.

This can prevent unnecessary context-driven renders, although it does not eliminate renders caused by actual context changes.

# **5. Portal: an important interview clarification**

Your explanation is mostly correct, but there is a common interview trap.

```javascript
createPortal(modal, document.body);
```

A Portal changes where React places the DOM nodes, but it does not change the component's position in the React tree.

Consequently:

- React Context still works.
- React event propagation follows the React tree.
- CSS stacking and overflow behavior can be easier to manage.
- It does not automatically provide accessibility or focus management.

Also, directly referencing `document.body` during rendering requires consideration in server-side rendering environments.

# **6. Body scroll lock: improve cleanup**

Your implementation:

```javascript
useEffect(() => {
  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = "";
  };
}, []);
```

Potential issue: the page might already have an overflow style before the modal opens.

Save and restore the previous value:

```javascript
useEffect(() => {
  const previousOverflow = document.body.style.overflow;

  document.body.style.overflow = "hidden";

  return () => {
    document.body.style.overflow = previousOverflow;
  };
}, []);
```

For multiple or nested modals, use a shared scroll-lock manager or reference counting. Otherwise, closing one modal might unlock scrolling while another is still open.

# **7. Missing accessibility requirements**

Your advanced architecture should also account for these requirements:

| Requirement            | Expected behavior                                                   |
| ---------------------- | ------------------------------------------------------------------- |
| Background isolation   | Background content cannot receive interaction while modal is active |
| Initial focus          | Focus moves to an appropriate element inside the dialog             |
| Focus restoration      | Focus returns to the invoking element when appropriate              |
| Focus containment      | TAB navigation remains inside the active dialog                     |
| Accessible name        | Dialog has `aria-labelledby` or another accessible name             |
| Accessible description | Use `aria-describedby` when a useful description exists             |
| Nested dialogs         | Only the topmost dialog is interactive                              |
| Screen reader support  | Background content is excluded from interaction/navigation          |
| Reduced motion         | Respect `prefers-reduced-motion` for animations                     |

One important distinction: a focus trap handles keyboard focus. It does not independently trap all screen-reader navigation. Background isolation and correct dialog semantics are also needed.

# **8. Production libraries worth knowing**

For senior-level interviews, know when to implement accessibility yourself and when to use an established library.

[Radix UI Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/Wuf3mx6Axm3NO1lnsIkZXi88WfPYrXF63BplQg3901-VVdQm9Q7yn46JIs7jZ_TFdOKBrljPjNurmr3zM8RCfGEf0tiASQ4jdULqVGsM-ZjyJNmD_2fUK95dzFBqi9XVv2YxOI5iA0Nd939ZqZS4If15JcxVACOQUGxBgr2jSoQ?purpose=inline)

**Radix UI Dialog**

Accessible dialog primitives with focus management, keyboard interactions, and portal support.

[Documentation](https://www.radix-ui.com/primitives/docs/components/dialog?utm_source=chatgpt.com)

[React Aria](https://images.openai.com/static-rsc-4/KVoGLaiGAe8OcSdxl-bwz-lmhV_UF_vLvPXM-34fxpysiCIfq-aXFLuhevm9yXo33Jr66K5aWTshJMWNKsGodxgahVGTCMoTBy7WVhY0MFf0zw3AO1l_3_tnhtb2ugwXRstUG6YnkMFakKEQ0wJIcLqn7jkYkK6bVMgoBPxbtTc?purpose=inline)

**React Aria**

Accessibility-focused React hooks and components, including dialog behavior.

[Documentation](https://react-spectrum.adobe.com/react-aria/useDialog.html?utm_source=chatgpt.com)

[Headless UI Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/sMWeVuLH6YIhSfptbG7eXi8mUPIdqV4BH-28e_AaCNInk1U9GhhS-x2AZajBbnF2_cwc8eGzRmP27engvo7SO2E4x-qrHhVx9uV-R4UoDAVFpeDt9dxrm72er2LjcNxVQWtxJOnoNFfz4ieOhFTTWEeHniIgTzYiY5EAAj-wK2w?purpose=inline)

**Headless UI**

Unstyled accessible UI components, including Dialog.

[Documentation](https://headlessui.com/react/dialog?utm_source=chatgpt.com)

# **9. Senior React interview questions**

| Interview question                                    | Key answer                                                                        |
| ----------------------------------------------------- | --------------------------------------------------------------------------------- |
| Why use `aria-modal="true"`?                          | Communicates modal behavior to assistive technology.                              |
| Does `aria-modal` trap focus?                         | No. Focus management must be implemented separately.                              |
| Why use `tabIndex="-1"`?                              | Allows programmatic focus without adding the element to normal TAB order.         |
| Why restore focus?                                    | Returns keyboard navigation to the user's previous workflow.                      |
| Why use Portal?                                       | Changes DOM placement without breaking React context relationships.               |
| Why only close the topmost modal?                     | Prevents multiple nested dialogs from responding to one Escape event.             |
| Does React Portal solve z-index issues automatically? | No. It provides a different DOM placement; CSS still matters.                     |
| What is `inert`?                                      | Makes a subtree unavailable for user interaction and sequential focus navigation. |
| Why avoid custom focus traps in production?           | Browser focus behavior and accessibility edge cases are complex.                  |
| How do you support nested modals?                     | Maintain a stack with topmost-modal ownership of focus and keyboard events.       |

# **10. Interview-ready architecture**

**ModalProvider**

Modal state, stack and lifecycle

**Portal Layer**

DOM placement and rendering

**Dialog Accessibility Layer**

ARIA, focus trap, focus restoration, background isolation

**Keyboard and Interaction Layer**

Escape, backdrop, scroll lock, topmost modal handling

**Modal Content**

Business-specific UI and actions

**Senior/Staff interview answer:**

> I would build a modal system using a centralized modal manager and a Portal-based rendering layer. The active dialog would implement accessible naming, initial focus, focus containment, focus restoration, background isolation, and keyboard handling. For nested dialogs, only the topmost modal would own keyboard and focus interactions. In production, I would prefer a well-tested accessibility primitive such as Radix Dialog or React Aria rather than maintaining a custom focus-management implementation.

**Most important correction to your original notes:** The basic modal is a useful demonstration, but the advanced architecture is not automatically accessibility-compliant just because it contains a FocusTrap, KeyboardManager, and ModalProvider. Their interaction and lifecycle must be implemented correctly.
