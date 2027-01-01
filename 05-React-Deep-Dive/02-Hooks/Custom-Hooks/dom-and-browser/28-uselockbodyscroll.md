# Implementation

`useLockBodyScroll` is a custom React hook that freezes scrolling on `document.body` (by setting `overflow: hidden`) as long as the calling component is mounted (or active), automatically restoring the body's original `overflow` style during cleanup when the component unmounts.

### Implementation

Using `useLayoutEffect` instead of `useEffect` ensures the scroll lock is applied synchronously before the browser paints the modal or overlay—preventing a brief flash where the background remains scrollable or jumps visually:

```javascript
import { useLayoutEffect } from "react";

export function useLockBodyScroll(locked = true) {
  useLayoutEffect(() => {
    if (!locked || typeof document === "undefined") return;

    // Capture the exact inline or computed overflow value before mutating it
    const originalStyle = window.getComputedStyle(document.body).overflow;

    // Disable scrolling on the document body
    document.body.style.overflow = "hidden";

    // Restore original overflow style on unmount or when `locked` becomes false
    return () => {
      document.body.style.overflow = originalStyle;
    };
  }, [locked]);
}
```

### Usage Example: Modal Dialog

Because `useLockBodyScroll` ties directly to component mount/unmount (or the optional `locked` boolean), rendering a modal conditionally automatically locks background scrolling and unlocks it the moment the modal closes:

```js
import { useState } from "react";
import { useLockBodyScroll } from "@uidotdev/usehooks"; // or './useLockBodyScroll'

function Modal({ title, children, onClose }) {
  // Locks body scroll for the entire lifetime of this Modal component
  useLockBodyScroll();

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-title"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "grid",
        placeItems: "center",
      }}
      onClick={onClose}
    >
      <div
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          maxWidth: 420,
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h2 id="modal-title">{title}</h2>
        {children}
        <button type="button" onClick={onClose}>
          Close Modal
        </button>
      </div>
    </div>
  );
}

export function App() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div style={{ height: "200vh", padding: 24 }}>
      <button type="button" onClick={() => setIsOpen(true)}>
        Open Modal
      </button>
      {isOpen && (
        <Modal title="Focus Mode" onClose={() => setIsOpen(false)}>
          <p>
            Background page scrolling is locked until you close this dialog.
          </p>
        </Modal>
      )}
    </div>
  );
}
```

### Real-World Edge Cases & Nuances

- **Layout shift from disappearing scrollbars:** On desktop browsers with classic visible scrollbars (Windows/Linux), setting `overflow: hidden` removes the ~15–17px scrollbar gutter, causing centered page content to jump horizontally. Compensating with `padding-right` equal to `window.innerWidth - document.documentElement.clientWidth` (or CSS `scrollbar-gutter: stable`) prevents that shift.
- **Nested / stacked modals:** If Modal A opens Modal B, and Modal B closes first, a naive single-instance `useLockBodyScroll` would restore `overflow` to `'visible'`/`'auto'` while Modal A is still open—unless you track active lock depth with a reference counter.
- **iOS Safari rubber-band scrolling:** Mobile Safari historically ignores `overflow: hidden` on `<body>` for touch-drag gestures unless paired with `position: fixed; width: 100%` (preserving `window.scrollY`) or CSS `overscroll-behavior: none`.

| Aspect               | Behavior                                                                  |
| -------------------- | ------------------------------------------------------------------------- |
| **Effect hook used** | `useLayoutEffect` (runs synchronously before browser paint)               |
| **Cleanup trigger**  | Component unmount or `locked` transitioning from `true` to `false`        |
| **Restored value**   | Captures `getComputedStyle(document.body).overflow` prior to locking      |
| **SSR safety**       | Guards `typeof document === 'undefined'` so server rendering never throws |

Show how to enhance useLockBodyScroll to compensate for scrollbar width layout shift and support multiple stacked modals via reference counting.

To solve both horizontal layout shift (when the scrollbar disappears) and premature unlocking (when stacked modals close out of order), `useLockBodyScroll` should maintain a module-level **reference counter** and snapshot the body's original inline styles once when the first lock acquires, restoring them only when the active lock count drops back to `0`.

### Production-Hardened Implementation (`useLockBodyScroll.js`)

```javascript
import { useLayoutEffect } from "react";

// Module-level state shared across all mounted instances of the hook
let lockCount = 0;
let originalStyles = null;

function applyScrollLock() {
  const { body, documentElement } = document;

  // Measure the scrollbar gutter before hiding overflow
  const scrollbarWidth = window.innerWidth - documentElement.clientWidth;

  // Save exact inline styles so we restore cleanly without clobbering existing CSS
  originalStyles = {
    overflow: body.style.overflow,
    paddingRight: body.style.paddingRight,
  };

  if (scrollbarWidth > 0) {
    const computedPaddingRight =
      parseFloat(window.getComputedStyle(body).paddingRight) || 0;
    body.style.paddingRight = `${computedPaddingRight + scrollbarWidth}px`;
  }

  body.style.overflow = "hidden";
}

function releaseScrollLock() {
  if (!originalStyles) return;

  const { body } = document;
  body.style.overflow = originalStyles.overflow;
  body.style.paddingRight = originalStyles.paddingRight;
  originalStyles = null;
}

export function useLockBodyScroll(locked = true) {
  useLayoutEffect(() => {
    if (!locked || typeof document === "undefined") return;

    // Acquire lock: apply DOM mutations only on the 0 -> 1 transition
    if (lockCount === 0) {
      applyScrollLock();
    }
    lockCount += 1;

    return () => {
      // Release lock: restore DOM styles only on the 1 -> 0 transition
      lockCount = Math.max(0, lockCount - 1);
      if (lockCount === 0) {
        releaseScrollLock();
      }
    };
  }, [locked]);
}
```

### Usage Example: Stacked Modals Without Layout Shift

In this example, opening a confirmation dialog on top of an already-open settings modal increments `lockCount` to `2`. Closing the confirmation dialog decrements `lockCount` to `1`—keeping the background page locked and free of scrollbar jump until the base modal also closes:

```js
import { useState } from "react";
import { useLockBodyScroll } from "./useLockBodyScroll";

function ConfirmDialog({ onConfirm, onCancel }) {
  useLockBodyScroll(); // lockCount: 1 -> 2

  return (
    <div
      role="alertdialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.65)",
        display: "grid",
        placeItems: "center",
        zIndex: 20,
      }}
    >
      <div style={{ background: "#fff", padding: 20, borderRadius: 8 }}>
        <h3>Discard unsaved changes?</h3>
        <button type="button" onClick={onConfirm}>
          Yes, Discard
        </button>
        <button type="button" onClick={onCancel}>
          Keep Editing
        </button>
      </div>
    </div>
  );
}

function SettingsModal({ onClose }) {
  const [showConfirm, setShowConfirm] = useState(false);
  useLockBodyScroll(); // lockCount: 0 -> 1

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.45)",
        display: "grid",
        placeItems: "center",
        zIndex: 10,
      }}
    >
      <div
        style={{ background: "#fff", padding: 24, borderRadius: 8, width: 380 }}
      >
        <h2>Account Settings</h2>
        <p>
          Background scrolling stays locked even when nested dialogs open and
          close.
        </p>
        <button type="button" onClick={() => setShowConfirm(true)}>
          Close Settings
        </button>

        {showConfirm && (
          <ConfirmDialog
            onConfirm={onClose}
            onCancel={() => setShowConfirm(false)}
          />
        )}
      </div>
    </div>
  );
}
```

### How Edge Cases Are Handled

- **Preserving existing inline vs. stylesheet styles:** Saving `body.style.overflow` (inline) rather than `getComputedStyle(body).overflow` avoids leaving a hardcoded `overflow: visible` inline style on `<body>` after cleanup, while still computing `parseFloat(getComputedStyle(body).paddingRight)` so any existing CSS padding on `<body>` is added to `scrollbarWidth` rather than overwritten.
- **React 18+ `<StrictMode>` compatibility:** During Strict Mode's simulated mount/unmount cycle (`lockCount` goes `0 → 1 → 0 → 1`), the reference counter stays balanced and re-acquires the exact same lock state before paint.
- **`position: fixed` header compensation (optional extension):** If your layout includes a `position: fixed; width: 100%` top navbar, `body` padding alone will not shift fixed elements—setting a CSS custom property like `--scrollbar-width: ${scrollbarWidth}px` on `document.documentElement.style` lets fixed headers apply `padding-right: var(--scrollbar-width, 0px)` automatically.

| Transition                      | `lockCount` | DOM Effect                                                             |
| ------------------------------- | ----------- | ---------------------------------------------------------------------- |
| **First modal opens**           | `0 → 1`     | Measures scrollbar width, sets `padding-right` and `overflow: hidden`. |
| **Second (nested) modal opens** | `1 → 2`     | No-op (lock and padding compensation are already active).              |
| **Second modal closes**         | `2 → 1`     | No-op (background remains locked for the first modal).                 |
| **First modal closes**          | `1 → 0`     | Restores original `overflow` and `padding-right` inline styles.        |
