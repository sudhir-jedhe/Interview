![alt text](image.png)

The graphic highlights the fundamental shift from manually polyfilling modal behavior via JavaScript and portals to letting the browser engine handle accessibility, layering, and interaction through `<dialog>` and `showModal()`.

---

### The Browser Engine Capabilities Behind `showModal()`

| Feature | Custom JS Modal (`createPortal` + `div`)

 | Native `<dialog>` via `d.showModal()`

 |                         |
 | ----------------------- | -------------------------------------------------------------------------------------------------- |  |
 | **Layering & Stacking** | Relies on manual `z-index` hierarchies and portal positioning to avoid ancestor stacking contexts. |

 | Promoted directly to the browser's internal **Top Layer**. Bypasses all `z-index`, `overflow: hidden`, and ancestor transform/opacity containment. |
| **Backdrop Element** | Requires rendering a separate overlay `div` with styling and click listeners.

 | Provides native `::backdrop` pseudo-element managed directly by the engine compositor. |
| **Focus Trapping** | Requires a manual focus-trap script to intercept Tab / Shift+Tab and loop focusable DOM elements. | Browser engine enforces focus trapping out of the box; tabbing cannot escape the dialog boundaries. |
| **Background Inactivity** | Background elements remain accessible to screen readers unless manually marked with `aria-hidden="true"` or `inert`. | Automatically treats all sibling and ancestor DOM trees outside the dialog as **inert** (pointer events blocked and removed from the accessibility tree).

 |
| **Keyboard Dismissal** | Requires manual `keydown` event listeners bound to `document` checking for `e.key === "Escape"`.

 | Browser natively intercepts Escape, triggers the `cancel` event (which can be `preventDefault`ed if needed), and executes the native `close` event.

 |
| **Focus Restoration** | Requires storing `document.activeElement` prior to mount and restoring focus manually on unmount. | Browser engine automatically restores keyboard focus to the triggering element once the dialog closes. |

---

### Edge Cases in the Native Implementation

While `<dialog>` eliminates significant boilerplate, a production React implementation requires handling a few platform quirks:

#### 1. Light-Dismiss (Click Outside to Close)

Unlike popovers (`popover="auto"`), `<dialog>` does not natively close when clicking outside on the `::backdrop`. Because clicks on `::backdrop` register on the `<dialog>` element itself, you detect bounds:

```tsx
const handleDialogClick = (e: React.MouseEvent<HTMLDialogElement>) => {
  const dialog = e.currentTarget;
  const rect = dialog.getBoundingClientRect();
  const clickedInDialog =
    e.clientX >= rect.left &&
    e.clientX <= rect.right &&
    e.clientY >= rect.top &&
    e.clientY <= rect.bottom;

  if (!clickedInDialog) {
    dialog.close();
  }
};

```

#### 2. Native `close` Synchronization

When a user presses Escape, the browser calls `.close()` natively and fires the `close` event without notifying React state first. Passing `onClose={onClose}` (as shown in the snippet) ensures the parent component's `open` state stays synchronized:

```tsx
<dialog
  ref={ref}
  onClick={handleDialogClick}
  onClose={onClose}
>
  {children}
</dialog>

```

#### 3. Enter/Exit Animations

Because elements transitioning into or out of the Top Layer change their `display` property (`none` to `block`), CSS animations historically failed. Modern CSS resolves this via `@starting-style` and `transition-behavior: allow-discrete`:

```css
dialog {
  opacity: 0;
  transform: scale(0.95);
  transition: opacity 0.2s ease-out, transform 0.2s ease-out, display 0.2s allow-discrete, overlay 0.2s allow-discrete;
}

dialog[open] {
  opacity: 1;
  transform: scale(1);
}

@starting-style {
  dialog[open] {
    opacity: 0;
    transform: scale(0.95);
  }
}

dialog::backdrop {
  background-color: rgb(0 0 0 / 0%);
  transition: background-color 0.2s ease-out, display 0.2s allow-discrete, overlay 0.2s allow-discrete;
}

dialog[open]::backdrop {
  background-color: rgb(0 0 0 / 50%);
}

@starting-style {
  dialog[open]::backdrop {
    background-color: rgb(0 0 0 / 0%);
  }
}

```
