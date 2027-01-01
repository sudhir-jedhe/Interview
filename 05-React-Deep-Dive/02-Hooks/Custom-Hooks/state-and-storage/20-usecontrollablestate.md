# Interview Breakdown: Staff-Level Dropdown Component

### Interview Breakdown: Staff-Level Dropdown Component

At a Staff Front End level, a prompt like *"Write a dropdown component"* is not an assessment of basic HTML/CSS or a simple `useState` toggle. It evaluates your ability to design robust, reusable design-system architecture, support dual-mode state patterns, and handle complex DOM and accessibility requirements.

---

### Core Architectural Concepts Covered

#### 1. Controlled vs. Uncontrolled State (`useControllableState`)

A production-ready design system component must support both uncontrolled usage (internal state with optional defaults) and controlled usage (parent owns the state via props):

* **Rule**: A component cannot toggle between controlled and uncontrolled states during its lifecycle.

* **Implementation pattern**:

```typescript
import { useState, useCallback, useRef, useEffect } from 'react';

interface UseControllableStateProps<T> {
  value?: T;
  defaultValue?: T;
  onChange?: (value: T) => void;
}

function useControllableState<T>({
  value: controlledValue,
  defaultValue,
  onChange,
}: UseControllableStateProps<T>) {
  const [internalValue, setInternalValue] = useState<T | undefined>(defaultValue);
  const isControlled = controlledValue !== undefined;
  const value = isControlled ? controlledValue : internalValue;

  // Track initial controlled status to warn against runtime switching
  const wasControlled = useRef(isControlled);
  useEffect(() => {
    if (wasControlled.current !== isControlled) {
      console.warn('Component is changing between controlled and uncontrolled state.');
    }
  }, [isControlled]);

  const setValue = useCallback(
    (next: T) => {
      if (!isControlled) {
        setInternalValue(next);
      }
      onChange?.(next);
    },
    [isControlled, onChange]
  );

  return [value, setValue] as const;
}

```

#### 2. Dual State Management: Selection & Menu Openness

State management applies to two distinct aspects of the component:

* **Selected Value**: Handled via `value` + `onChange` (controlled) or `defaultValue` (uncontrolled).

* **Menu Open/Close**: Handled via `open` + `onOpenChange` (controlled) or `defaultOpen` (uncontrolled). This allows parents to programmatically dismiss menus on route changes, synchronise tours, or automate tests.

#### 3. Compound / Headless Parts Pattern

Expose composable subcomponents (similar to Radix UI or Coinbase CDS `SelectAlpha`) rather than packing everything into a rigid, monolithic set of props:

* Trigger / Control part

* Content / Menu wrapper part

* Item / Option part

---

### Interaction & Accessibility Checklist (WAI-ARIA 1.2 Combobox / Listbox)

| Area                   | Requirements                                                                                                                 |
| ---------------------- | ---------------------------------------------------------------------------------------------------------------------------- |
| **Roles & Attributes** | • Trigger: `role="combobox"`, `aria-expanded`, `aria-haspopup="listbox"`, `aria-controls="menu-id"`, `aria-activedescendant` |

<br>

<br>• Popup: `role="listbox"`, `id="menu-id"`

<br>

<br>• Options: `role="option"`, `aria-selected="true/false"`

 |
| **Keyboard Navigation** | • **Open**: Enter, Space, or ↓ opens menu

<br>

<br>• **Navigate**: ↑ and ↓ cycles focus across options

<br>

<br>• **Select**: Enter or Space selects option and closes menu

<br>

<br>• **Dismiss**: Escape closes menu and returns focus to the trigger

<br>

<br>• **Type-ahead**: Typing characters jumps to matching options

 |
| **Mouse / Pointer** | • Outside click closes menu (handling event capturing vs bubbling)

<br>

<br>• Focus retention prevents focus loss during menu toggle

 |

---

### Production Considerations to Voice Out Loud

In a 45–60 minute tech execution round, you cannot build a production design-system dropdown from scratch. Signal Staff-level seniority by explicitly calling out features deferred to production:

1. **Collision Detection & Dynamic Positioning**:

* Mention screen-edge collision flips, boundary shifts, and viewport clipping (e.g., how Floating UI / Popper.js calculates fallback placement with `flip()` and `shift()`).

1. **Portaling & Stacking Context**:

* Rendering the listbox into a `React.createPortal` (at `document.body`) to prevent layout clipping caused by parent `overflow: hidden` or `z-index` stacking context traps.

1. **Scroll Virtualization**:

* Handling large datasets (thousands of assets or options) using windowing libraries (like `@tanstack/react-virtual`).

1. **Form Association**:

* Emitting hidden `<input type="hidden" name={name} value={value} />` elements to integrate seamlessly with native `<form>` elements and FormData APIs.

Would you like to write a complete, accessible React implementation combining `useControllableState` with compound keyboard navigation?
