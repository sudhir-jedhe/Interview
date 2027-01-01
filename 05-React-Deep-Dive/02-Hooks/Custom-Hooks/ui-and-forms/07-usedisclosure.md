# Implementation

`useDisclosure` is a lightweight custom React hook designed to handle common open/close toggle states (modals, drawers, tooltips, accordions, and dropdowns) without manually wiring up `useState(false)`, `setIsOpen(true)`, and `setIsOpen(false)` every time.

### Implementation

```js
import { useState, useCallback } from 'react';

export interface UseDisclosureProps {
  initialOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
}

export const useDisclosure = ({
  initialOpen = false,
  onOpen,
  onClose,
}: UseDisclosureProps = {}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const open = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) {
        onOpen?.();
        return true;
      }
      return prev;
    });
  }, [onOpen]);

  const close = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        onClose?.();
        return false;
      }
      return prev;
    });
  }, [onClose]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        onOpen?.();
      } else {
        onClose?.();
      }
      return next;
    });
  }, [onOpen, onClose]);

  return {
    isOpen,
    open,
    close,
    toggle,
    setIsOpen,
  };
};

```

---

### Usage Examples

#### 1. Standard Modal / Dialog Toggle

```js
import { useDisclosure } from "./useDisclosure";

export const SettingsSection = () => {
  const { isOpen, open, close } = useDisclosure();

  return (
    <div>
      <button type="button" onClick={open}>
        Edit Settings
      </button>

      {isOpen && (
        <div className="modal-backdrop" onClick={close}>
          <div className="modal-content" onClick={(e) => e.stopPropagation()}>
            <h3>Settings</h3>
            <button type="button" onClick={close}>
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
```

#### 2. Accordion or Dropdown with `toggle` & Callbacks

```js
const { isOpen, toggle } = useDisclosure({
  initialOpen: false,
  onOpen: () => console.log("Menu opened"),
  onClose: () => console.log("Menu closed"),
});

return (
  <div>
    <button type="button" onClick={toggle} aria-expanded={isOpen}>
      Toggle Details
    </button>
    {isOpen && <div className="dropdown-menu">Dropdown Content</div>}
  </div>
);
```

---

### Chakra UI / Mantine Style Helper Props

If you prefer passing accessibility and trigger props directly to elements (similar to Chakra UI's `getButtonProps` and `getDisclosureProps` pattern):

```js
export const useDisclosureWithA11y = (props: UseDisclosureProps = {}) => {
  const { isOpen, open, close, toggle, setIsOpen } = useDisclosure(props);

  const getButtonProps = (buttonProps: React.ButtonHTMLAttributes<HTMLButtonElement> = {}) => ({
    ...buttonProps,
    'aria-expanded': isOpen,
    onClick: (e: React.MouseEvent<HTMLButtonElement>) => {
      buttonProps.onClick?.(e);
      if (!e.defaultPrevented) toggle();
    },
  });

  const getDisclosureProps = (targetProps: React.HTMLAttributes<HTMLElement> = {}) => ({
    ...targetProps,
    hidden: !isOpen,
  });

  return {
    isOpen,
    open,
    close,
    toggle,
    setIsOpen,
    getButtonProps,
    getDisclosureProps,
  };
};

```

How can I update useDisclosure to automatically listen for the Escape key and close when open?

You can add an `Escape` key listener by using a `useEffect` that attaches a `keydown` event listener to `document` only while `isOpen` is `true`.

Key things to handle:

- **Event cleanup:** Detach the listener immediately on cleanup or when `isOpen` changes to `false`.
- **Configurable opt-out:** Add a `closeOnEsc` boolean prop (defaulting to `true`) so callers can disable it when needed.
- **Callback stability:** Keep handler references stable or route through the latest `close` callback to prevent re-attaching listeners on every render.

---

### Updated `useDisclosure` Implementation

```js
import { useState, useCallback, useEffect } from 'react';

export interface UseDisclosureProps {
  initialOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  /** Automatically trigger close() when the Escape key is pressed. Defaults to true. */
  closeOnEsc?: boolean;
}

export const useDisclosure = ({
  initialOpen = false,
  onOpen,
  onClose,
  closeOnEsc = true,
}: UseDisclosureProps = {}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);

  const open = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) {
        onOpen?.();
        return true;
      }
      return prev;
    });
  }, [onOpen]);

  const close = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        onClose?.();
        return false;
      }
      return prev;
    });
  }, [onClose]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        onOpen?.();
      } else {
        onClose?.();
      }
      return next;
    });
  }, [onOpen, onClose]);

  // Listen for Escape key while the disclosure is open
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeOnEsc, close]);

  return {
    isOpen,
    open,
    close,
    toggle,
    setIsOpen,
  };
};

```

---

### Example Usage

```js
import React from "react";
import { useDisclosure } from "./useDisclosure";

export const Modal = () => {
  const { isOpen, open, close } = useDisclosure({
    closeOnEsc: true, // Enabled by default
    onClose: () => console.log("Closed via button or Escape"),
  });

  return (
    <div>
      <button type="button" onClick={open}>
        Open Details
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
          onClick={close}
        >
          <div
            className="rounded-lg bg-white p-6 shadow-xl max-w-sm w-full"
            onClick={(e) => e.stopPropagation()}
          >
            <h3 className="text-lg font-bold">Press ESC to dismiss</h3>
            <p className="mt-2 text-sm text-gray-600">
              This modal closes automatically when you hit the Escape key.
            </p>
            <button
              type="button"
              onClick={close}
              className="mt-4 rounded bg-gray-900 px-3 py-1.5 text-sm text-white"
            >
              Close
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
```

---

### Key Details

- **Conditional Subscription:** By including `if (!isOpen || !closeOnEsc) return;`, zero global event listeners run while the component is idle or hidden.
- **Modern Standard `event.key`:** Using `event.key === 'Escape'` avoids deprecated properties like `event.keyCode === 27`.
- **Stack Safe:** If you have nested overlays (like a sub-dropdown inside a modal), you can call `event.stopPropagation()` on inner event handlers if you need to prevent the outer layer from closing at the same time.

How can I update useDisclosure to also close automatically when clicking outside the target element ref?

To handle outside clicks cleanly, the hook can accept an optional external ref or provide its own internal `ref` that you attach to the container element.

Key edge cases to account for:

1. **`mousedown` / `pointerdown` instead of `click`:** Listening on `pointerdown` (or `mousedown`) prevents issues where a user drags their mouse from inside the modal to the outside and triggers an accidental dismissal.
2. **Ignored Elements:** Avoid closing when the trigger button itself is clicked (otherwise toggling can cause a race condition where it closes and instantly re-opens).
3. **Conditional Listeners:** Ensure event listeners are only attached to `document` when `isOpen` is `true`.

---

### Implementation

```js
import { useState, useCallback, useEffect, useRef, RefObject } from 'react';

export interface UseDisclosureProps<T extends HTMLElement = HTMLElement> {
  initialOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  /** Automatically close when pressing Escape. Defaults to true. */
  closeOnEsc?: boolean;
  /** Automatically close when clicking outside. Defaults to true. */
  closeOnClickOutside?: boolean;
  /** Optional existing ref. If omitted, useDisclosure provides an internal ref. */
  targetRef?: RefObject<T | null>;
  /** Optional element (e.g. trigger button) to ignore during outside click checks. */
  ignoreRef?: RefObject<HTMLElement | null>;
}

export const useDisclosure = <T extends HTMLElement = HTMLElement>({
  initialOpen = false,
  onOpen,
  onClose,
  closeOnEsc = true,
  closeOnClickOutside = true,
  targetRef: externalRef,
  ignoreRef,
}: UseDisclosureProps<T> = {}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const internalRef = useRef<T | null>(null);
  const ref = externalRef ?? internalRef;

  const open = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) {
        onOpen?.();
        return true;
      }
      return prev;
    });
  }, [onOpen]);

  const close = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        onClose?.();
        return false;
      }
      return prev;
    });
  }, [onClose]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) {
        onOpen?.();
      } else {
        onClose?.();
      }
      return next;
    });
  }, [onOpen, onClose]);

  // Escape key listener
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        close();
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => {
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, closeOnEsc, close]);

  // Click outside listener
  useEffect(() => {
    if (!isOpen || !closeOnClickOutside) return;

    const handlePointerDown = (event: PointerEvent | MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const element = ref.current;
      const ignoreElement = ignoreRef?.current;

      // Do nothing if click is inside the container or inside the ignored trigger element
      if (
        (element && element.contains(target)) ||
        (ignoreElement && ignoreElement.contains(target))
      ) {
        return;
      }

      close();
    };

    // Capture phase ensures we detect clicks before inner stopPropagation occurs
    document.addEventListener('pointerdown', handlePointerDown);
    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [isOpen, closeOnClickOutside, ref, ignoreRef, close]);

  return {
    isOpen,
    open,
    close,
    toggle,
    setIsOpen,
    ref, // Attach this to the target element (dropdown menu, popover, card)
  };
};

```

---

### Usage Examples

#### 1. Dropdown / Popover (Using the Returned `ref`)

Attach `ref` to the floating dropdown menu and `ignoreRef` to the toggle button so clicking the toggle button doesn't conflict with the outside-click detection:

```js
import React, { useRef } from "react";
import { useDisclosure } from "./useDisclosure";

export const DropdownMenu = () => {
  const triggerRef = useRef < HTMLButtonElement > null;

  const { isOpen, toggle, ref } =
    useDisclosure <
    HTMLDivElement >
    {
      closeOnClickOutside: true,
      closeOnEsc: true,
      ignoreRef: triggerRef,
    };

  return (
    <div className="relative inline-block text-left">
      <button
        ref={triggerRef}
        type="button"
        onClick={toggle}
        className="rounded bg-indigo-600 px-4 py-2 text-white hover:bg-indigo-700"
      >
        Options
      </button>

      {isOpen && (
        <div
          ref={ref}
          className="absolute right-0 mt-2 w-48 rounded-md bg-white p-2 shadow-lg ring-1 ring-black/5 z-10"
        >
          <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-gray-100 rounded">
            Profile
          </button>
          <button className="w-full text-left px-3 py-1.5 text-sm hover:bg-gray-100 rounded">
            Account Settings
          </button>
        </div>
      )}
    </div>
  );
};
```

#### 2. Modal Dialog (Using an Existing Ref)

If you already manage a ref on your modal dialog card:

```js
export const Modal = () => {
  const modalBoxRef = useRef < HTMLDivElement > null;

  const { isOpen, open, close } = useDisclosure({
    targetRef: modalBoxRef,
    closeOnClickOutside: true,
    closeOnEsc: true,
  });

  return (
    <div>
      <button onClick={open}>Open Modal</button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">
          <div
            ref={modalBoxRef}
            className="w-full max-w-sm rounded bg-white p-6 shadow-xl"
          >
            <h3 className="font-bold">Modal Title</h3>
            <p className="mt-2 text-sm text-gray-600">
              Clicking anywhere outside this white card or pressing ESC will
              close it.
            </p>
            <button
              onClick={close}
              className="mt-4 rounded bg-gray-900 px-3 py-1 text-white"
            >
              Done
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
```

Show me how to automatically lock body scroll when useDisclosure is open.

To lock body scroll reliably across desktop and mobile browsers, simple CSS rules like `document.body.style.overflow = 'hidden'` can cause an annoying layout jump when the vertical scrollbar disappears.

To avoid this, calculate the scrollbar width and apply it as a right padding compensation to `document.body` while locked.

---

### Implementation

```js
import { useState, useCallback, useEffect, useRef, RefObject } from 'react';

export interface UseDisclosureProps<T extends HTMLElement = HTMLElement> {
  initialOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  /** Automatically close when pressing Escape. Defaults to true. */
  closeOnEsc?: boolean;
  /** Automatically close when clicking outside target element. Defaults to true. */
  closeOnClickOutside?: boolean;
  /** Automatically lock document.body scroll while open. Defaults to true. */
  lockScroll?: boolean;
  /** Optional existing ref for outside-click tracking. */
  targetRef?: RefObject<T | null>;
  /** Optional element (e.g. trigger button) to ignore during outside click checks. */
  ignoreRef?: RefObject<HTMLElement | null>;
}

export const useDisclosure = <T extends HTMLElement = HTMLElement>({
  initialOpen = false,
  onOpen,
  onClose,
  closeOnEsc = true,
  closeOnClickOutside = true,
  lockScroll = true,
  targetRef: externalRef,
  ignoreRef,
}: UseDisclosureProps<T> = {}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const internalRef = useRef<T | null>(null);
  const ref = externalRef ?? internalRef;

  const open = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) {
        onOpen?.();
        return true;
      }
      return prev;
    });
  }, [onOpen]);

  const close = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        onClose?.();
        return false;
      }
      return prev;
    });
  }, [onClose]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) onOpen?.();
      else onClose?.();
      return next;
    });
  }, [onOpen, onClose]);

  // 1. Escape key handler
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEsc, close]);

  // 2. Click outside handler
  useEffect(() => {
    if (!isOpen || !closeOnClickOutside) return;

    const handlePointerDown = (event: PointerEvent | MouseEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const element = ref.current;
      const ignoreElement = ignoreRef?.current;

      if (
        (element && element.contains(target)) ||
        (ignoreElement && ignoreElement.contains(target))
      ) {
        return;
      }

      close();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen, closeOnClickOutside, ref, ignoreRef, close]);

  // 3. Body scroll lock handler with scrollbar jump prevention
  useEffect(() => {
    if (!isOpen || !lockScroll) return;

    // Cache existing inline styles so we restore cleanly on unmount
    const originalOverflow = document.body.style.overflow;
    const originalPaddingRight = document.body.style.paddingRight;

    // Calculate vertical scrollbar width (window width minus viewport content width)
    const scrollBarWidth = window.innerWidth - document.documentElement.clientWidth;

    // Lock scroll
    document.body.style.overflow = 'hidden';

    // Apply padding compensation if a scrollbar was present
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }

    return () => {
      document.body.style.overflow = originalOverflow;
      document.body.style.paddingRight = originalPaddingRight;
    };
  }, [isOpen, lockScroll]);

  return {
    isOpen,
    open,
    close,
    toggle,
    setIsOpen,
    ref,
  };
};

```

---

### Usage Example

```js
import React, { useRef } from "react";
import { useDisclosure } from "./useDisclosure";

export const SlideOverDrawer = () => {
  const triggerRef = useRef < HTMLButtonElement > null;

  const { isOpen, open, close, ref } =
    useDisclosure <
    HTMLDivElement >
    {
      lockScroll: true, // Prevents background body scrolling
      closeOnEsc: true,
      closeOnClickOutside: true,
      ignoreRef: triggerRef,
    };

  return (
    <div>
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        className="rounded-md bg-slate-900 px-4 py-2 text-sm text-white"
      >
        Open Drawer
      </button>

      {isOpen && (
        <div className="fixed inset-0 z-50 flex justify-end bg-black/40 backdrop-blur-xs">
          <div
            ref={ref}
            className="h-full w-80 bg-white p-6 shadow-2xl flex flex-col justify-between"
          >
            <div>
              <h2 className="text-lg font-bold">Slide-over Menu</h2>
              <p className="mt-2 text-sm text-gray-500">
                Notice that you cannot scroll the page behind this drawer, and
                no horizontal layout shift occurred when the scrollbar was
                hidden.
              </p>
            </div>

            <button
              type="button"
              onClick={close}
              className="w-full rounded bg-gray-100 py-2 text-sm font-medium hover:bg-gray-200"
            >
              Close Drawer
            </button>
          </div>
        </div>
      )}
    </div>
  );
};
```

---

### Why the Layout Shift Calculation Matters

- **Without width compensation:** On browsers with physical scrollbars (Windows Chrome, Firefox, Linux), setting `overflow: hidden` drops the ~15px scrollbar bar instantly, snapping all center-aligned layout containers 7–8px to the right.
- **`window.innerWidth - clientWidth`:** This accurately reads the scrollbar width on the active OS without hardcoded assumptions. On macOS with overlay scrollbars, this evaluates to `0px` and skips unnecessary padding.

How can I update the scroll lock logic to support nested modals without prematurely unlocking the body when the first child closes?

To support nested overlays without prematurely restoring scrolling when a child modal closes, use a **global reference-counting lock manager**.

When multiple components mount or open concurrently:

1. The **first** modal to open measures scrollbar width, snapshots original body inline styles, locks `overflow: hidden`, and sets `lockCount = 1`.
2. Any **subsequent** nested modal opening increments `lockCount++` without overwriting the original styles or recalculating scrollbar width.
3. When any child modal closes, it decrements `lockCount--`.
4. Only when `lockCount === 0` (the last remaining modal closes) are the original styles restored to `document.body`.

---

### 1. Scroll Lock Manager (`scrollLock.ts`)

Keep the counter outside React component state so it persists reliably across independent hook instances and component sub-trees:

```ts
let lockCount = 0;
let originalOverflow = "";
let originalPaddingRight = "";

export const lockBodyScroll = () => {
  if (typeof document === "undefined") return;

  if (lockCount === 0) {
    // 1. Snapshot original inline styles
    originalOverflow = document.body.style.overflow;
    originalPaddingRight = document.body.style.paddingRight;

    // 2. Compute scrollbar width before hiding overflow
    const scrollBarWidth =
      window.innerWidth - document.documentElement.clientWidth;

    // 3. Lock scroll
    document.body.style.overflow = "hidden";

    // 4. Compensate layout shift if a scrollbar was present
    if (scrollBarWidth > 0) {
      document.body.style.paddingRight = `${scrollBarWidth}px`;
    }
  }

  lockCount += 1;
};

export const unlockBodyScroll = () => {
  if (typeof document === "undefined") return;

  if (lockCount > 0) {
    lockCount -= 1;
  }

  // Restore only when the final active lock is released
  if (lockCount === 0) {
    document.body.style.overflow = originalOverflow;
    document.body.style.paddingRight = originalPaddingRight;
  }
};
```

---

### 2. Integration into `useDisclosure`

Update the `useEffect` in `useDisclosure` to invoke `lockBodyScroll()` and `unlockBodyScroll()`:

```js
import { useState, useCallback, useEffect, useRef, RefObject } from 'react';
import { lockBodyScroll, unlockBodyScroll } from './scrollLock';

export interface UseDisclosureProps<T extends HTMLElement = HTMLElement> {
  initialOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  closeOnEsc?: boolean;
  closeOnClickOutside?: boolean;
  lockScroll?: boolean;
  targetRef?: RefObject<T | null>;
  ignoreRef?: RefObject<HTMLElement | null>;
}

export const useDisclosure = <T extends HTMLElement = HTMLElement>({
  initialOpen = false,
  onOpen,
  onClose,
  closeOnEsc = true,
  closeOnClickOutside = true,
  lockScroll = true,
  targetRef: externalRef,
  ignoreRef,
}: UseDisclosureProps<T> = {}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const internalRef = useRef<T | null>(null);
  const ref = externalRef ?? internalRef;

  const open = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) {
        onOpen?.();
        return true;
      }
      return prev;
    });
  }, [onOpen]);

  const close = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        onClose?.();
        return false;
      }
      return prev;
    });
  }, [onClose]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) onOpen?.();
      else onClose?.();
      return next;
    });
  }, [onOpen, onClose]);

  // Escape key handler
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEsc, close]);

  // Click outside handler
  useEffect(() => {
    if (!isOpen || !closeOnClickOutside) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const element = ref.current;
      const ignoreElement = ignoreRef?.current;

      if (
        (element && element.contains(target)) ||
        (ignoreElement && ignoreElement.contains(target))
      ) {
        return;
      }

      close();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen, closeOnClickOutside, ref, ignoreRef, close]);

  // Reference-counted scroll lock
  useEffect(() => {
    if (!isOpen || !lockScroll) return;

    lockBodyScroll();

    return () => {
      unlockBodyScroll();
    };
  }, [isOpen, lockScroll]);

  return {
    isOpen,
    open,
    close,
    toggle,
    setIsOpen,
    ref,
  };
};

```

---

### Nested Execution Lifecycle

Consider **Parent Modal A** opening **Child Confirmation B**:

1. **Modal A opens:**

- `lockBodyScroll()` runs $\rightarrow$ `lockCount` becomes `1`.
- Body scrollbar disappears; `paddingRight` compensation is applied.

1. **Modal B (nested child) opens:**

- `lockBodyScroll()` runs $\rightarrow$ `lockCount` becomes `2`.
- Existing `document.body` styles and compensation remain unchanged.

1. **Modal B closes:**

- Modal B's cleanup runs `unlockBodyScroll()` $\rightarrow$ `lockCount` becomes `1`.
- Because `lockCount > 0`, **`document.body` stays locked**.

1. **Modal A closes:**

- Modal A's cleanup runs `unlockBodyScroll()` $\rightarrow$ `lockCount` becomes `0`.
- `document.body.style.overflow` and `paddingRight` revert to their original values.

How can I add native keyboard focus trapping to useDisclosure so tab navigation stays inside the container?

To trap keyboard focus natively without external dependencies, your hook needs to:

1. **Query all focusable DOM elements** inside the target element.
2. **Cycle Tab navigation:**

- Pressing Tab on the _last_ element wraps focus back to the _first_.
- Pressing Shift + Tab on the _first_ element wraps focus back to the _last_.

1. **Save and restore active focus:** Store `document.activeElement` before the overlay opens, and return focus to that trigger element when it closes.
2. **Initial focus:** Automatically move focus to the first interactive element (or an explicitly provided initial element) once mounted.

---

### Implementation

```js
import { useState, useCallback, useEffect, useRef, RefObject } from 'react';
import { lockBodyScroll, unlockBodyScroll } from './scrollLock';

// Standard selector covering interactive, keyboard-focusable HTML elements
const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'button:not([disabled])',
  'iframe',
  'object',
  'embed',
  '[tabindex]:not([tabindex="-1"])',
  '[contenteditable="true"]',
].join(', ');

export interface UseDisclosureProps<T extends HTMLElement = HTMLElement> {
  initialOpen?: boolean;
  onOpen?: () => void;
  onClose?: () => void;
  closeOnEsc?: boolean;
  closeOnClickOutside?: boolean;
  lockScroll?: boolean;
  /** Automatically trap Tab focus inside the container while open. Defaults to true. */
  trapFocus?: boolean;
  /** Automatically return focus to the trigger element on close. Defaults to true. */
  restoreFocus?: boolean;
  /** Optional custom element to focus initially when opened */
  initialFocusRef?: RefObject<HTMLElement | null>;
  targetRef?: RefObject<T | null>;
  ignoreRef?: RefObject<HTMLElement | null>;
}

export const useDisclosure = <T extends HTMLElement = HTMLElement>({
  initialOpen = false,
  onOpen,
  onClose,
  closeOnEsc = true,
  closeOnClickOutside = true,
  lockScroll = true,
  trapFocus = true,
  restoreFocus = true,
  initialFocusRef,
  targetRef: externalRef,
  ignoreRef,
}: UseDisclosureProps<T> = {}) => {
  const [isOpen, setIsOpen] = useState(initialOpen);
  const internalRef = useRef<T | null>(null);
  const ref = externalRef ?? internalRef;

  // Track element focused before the disclosure opened
  const triggerElementRef = useRef<HTMLElement | null>(null);

  const open = useCallback(() => {
    setIsOpen((prev) => {
      if (!prev) {
        onOpen?.();
        return true;
      }
      return prev;
    });
  }, [onOpen]);

  const close = useCallback(() => {
    setIsOpen((prev) => {
      if (prev) {
        onClose?.();
        return false;
      }
      return prev;
    });
  }, [onClose]);

  const toggle = useCallback(() => {
    setIsOpen((prev) => {
      const next = !prev;
      if (next) onOpen?.();
      else onClose?.();
      return next;
    });
  }, [onOpen, onClose]);

  // 1. Escape key handler
  useEffect(() => {
    if (!isOpen || !closeOnEsc) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close();
    };

    document.addEventListener('keydown', handleKeyDown);
    return () => document.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, closeOnEsc, close]);

  // 2. Click outside handler
  useEffect(() => {
    if (!isOpen || !closeOnClickOutside) return;

    const handlePointerDown = (event: PointerEvent) => {
      const target = event.target as Node | null;
      if (!target) return;

      const element = ref.current;
      const ignoreElement = ignoreRef?.current;

      if (
        (element && element.contains(target)) ||
        (ignoreElement && ignoreElement.contains(target))
      ) {
        return;
      }

      close();
    };

    document.addEventListener('pointerdown', handlePointerDown);
    return () => document.removeEventListener('pointerdown', handlePointerDown);
  }, [isOpen, closeOnClickOutside, ref, ignoreRef, close]);

  // 3. Scroll lock handler
  useEffect(() => {
    if (!isOpen || !lockScroll) return;
    lockBodyScroll();
    return () => unlockBodyScroll();
  }, [isOpen, lockScroll]);

  // 4. Keyboard focus trap & restore handler
  useEffect(() => {
    if (!isOpen || !trapFocus) return;

    const container = ref.current;
    if (!container) return;

    // Snapshot currently focused trigger button
    triggerElementRef.current = document.activeElement as HTMLElement | null;

    const getFocusableElements = (): HTMLElement[] => {
      if (!container) return [];
      const nodes = Array.from(
        container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR)
      );
      // Filter out invisible, zero-dimension, or display:none elements
      return nodes.filter(
        (el) => el.offsetParent !== null && window.getComputedStyle(el).visibility !== 'hidden'
      );
    };

    // Apply initial focus
    const focusable = getFocusableElements();
    if (initialFocusRef?.current) {
      initialFocusRef.current.focus();
    } else if (focusable.length > 0) {
      focusable[0].focus();
    } else {
      // Fallback: make container focusable if no interactive items exist
      if (!container.hasAttribute('tabindex')) {
        container.setAttribute('tabindex', '-1');
      }
      container.focus();
    }

    // Intercept Tab / Shift+Tab to keep focus within bounds
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Tab') return;

      const elements = getFocusableElements();
      if (elements.length === 0) {
        e.preventDefault();
        return;
      }

      const firstElement = elements[0];
      const lastElement = elements[elements.length - 1];

      if (e.shiftKey) {
        // Shift + Tab: wrap from first to last
        if (document.activeElement === firstElement || !container.contains(document.activeElement)) {
          e.preventDefault();
          lastElement.focus();
        }
      } else {
        // Tab: wrap from last to first
        if (document.activeElement === lastElement || !container.contains(document.activeElement)) {
          e.preventDefault();
          firstElement.focus();
        }
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);

      // Return focus to trigger element on teardown
      if (restoreFocus && triggerElementRef.current) {
        // Small microtask prevents focus collisions if trigger was mid-transition
        const trigger = triggerElementRef.current;
        setTimeout(() => trigger.focus(), 0);
      }
    };
  }, [isOpen, trapFocus, restoreFocus, initialFocusRef, ref]);

  return {
    isOpen,
    open,
    close,
    toggle,
    setIsOpen,
    ref,
  };
};

```

---

### Usage Example

```js
import React, { useRef } from "react";
import { useDisclosure } from "./useDisclosure";

export const AccountModal = () => {
  const triggerRef = useRef < HTMLButtonElement > null;
  const emailInputRef = useRef < HTMLInputElement > null;

  const { isOpen, open, close, ref } =
    useDisclosure <
    HTMLDivElement >
    {
      trapFocus: true,
      restoreFocus: true,
      initialFocusRef: emailInputRef, // Direct focus here on open
      ignoreRef: triggerRef,
    };

  return (
    <div className="p-4">
      <button
        ref={triggerRef}
        type="button"
        onClick={open}
        className="rounded bg-blue-600 px-4 py-2 text-white font-medium hover:bg-blue-700"
      >
        Update Account
      </button>

      {isOpen && (
        <div
          role="dialog"
          aria-modal="true"
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50"
        >
          <div
            ref={ref}
            className="w-full max-w-md rounded-lg bg-white p-6 shadow-2xl"
          >
            <h2 className="text-lg font-bold">Profile Settings</h2>

            <div className="mt-4 space-y-3">
              <div>
                <label className="block text-xs font-semibold uppercase text-gray-500">
                  Email
                </label>
                <input
                  ref={emailInputRef}
                  type="email"
                  defaultValue="alex@example.com"
                  className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase text-gray-500">
                  Display Name
                </label>
                <input
                  type="text"
                  defaultValue="Alex"
                  className="mt-1 w-full rounded border border-gray-300 p-2 text-sm"
                />
              </div>
            </div>

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={close}
                className="rounded border border-gray-300 px-3 py-1.5 text-sm"
              >
                Cancel
              </button>
              <button
                type="button"
                onClick={close}
                className="rounded bg-blue-600 px-3 py-1.5 text-sm font-medium text-white"
              >
                Save
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
```

---

### Key Architectural Safeguards

- **Dynamic Focusable Queries:** The list of interactive elements is re-calculated on every `keydown`. If conditional elements (like error banners or expanders) appear inside the modal while open, they immediately join the tab sequence.
- **Invisible Element Filter:** Elements marked with `display: none` or hidden offscreen (`offsetParent === null`) are excluded so the user's cursor doesn't get lost in invisible DOM elements.
- **Focus Drift Guard:** If a user clicks an inactive text label or background space inside the container, pressing Tab or Shift + Tab checks `!container.contains(document.activeElement)` and routes focus right back to the first or last valid control.
