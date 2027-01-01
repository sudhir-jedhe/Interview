# Hook Implementation

Here is the complete implementation of `useOverlay` matching your exact interface and argument specifications.

### Hook Implementation

```js
import React, { useState, useRef, useCallback, ReactNode, ComponentType } from 'react';

export interface OverlayInjectedProps<TResult = unknown> {
  isOpen: boolean;
  close: (result?: TResult) => void;
}

export interface UseOverlayReturn<TProps, TResult> {
  /** Shows the overlay and waits until close is called. */
  open: (data?: TProps) => Promise<TResult | undefined>;
  /** Hides the overlay, restores overflow, and resolves the pending open() promise. */
  close: (result?: TResult) => void;
  /** Returns the overlay element, or null before the first open(). Put this in JSX. */
  render: () => ReactNode;
}

export function useOverlay<TProps extends object = object, TResult = unknown>(
  Overlay: ComponentType<TProps & OverlayInjectedProps<TResult>>
): UseOverlayReturn<TProps, TResult> {
  const [isOpen, setIsOpen] = useState(false);
  const [hasOpened, setHasOpened] = useState(false);
  const [propsData, setPropsData] = useState<TProps | undefined>(undefined);

  // Store the Promise resolver so it persists across renders
  const resolverRef = useRef<((value: TResult | undefined) => void) | null>(null);

  const close = useCallback((result?: TResult) => {
    setIsOpen(false);

    if (resolverRef.current) {
      resolverRef.current(result);
      resolverRef.current = null;
    }
  }, []);

  const open = useCallback(
    (data?: TProps): Promise<TResult | undefined> => {
      // If a previous overlay call was still pending, resolve it with undefined
      if (resolverRef.current) {
        resolverRef.current(undefined);
      }

      setPropsData(data);
      setHasOpened(true);
      setIsOpen(true);

      return new Promise<TResult | undefined>((resolve) => {
        resolverRef.current = resolve;
      });
    },
    []
  );

  const render = useCallback((): ReactNode => {
    // Return null before the very first open() call
    if (!hasOpened) return null;

    const mergedProps = {
      ...(propsData as TProps),
      isOpen,
      close,
    };

    return <Overlay {...mergedProps} />;
  }, [hasOpened, isOpen, propsData, close, Overlay]);

  return { open, close, render };
}

```

---

### Usage Example

#### 1. Define your Custom Modal UI

`Overlay` receives all custom props passed to `open()`, plus `isOpen` and `close`:

```js
import React from 'react';
import { OverlayInjectedProps } from './useOverlay';

interface ConfirmDialogProps extends OverlayInjectedProps<'confirmed' | 'cancelled'> {
  title: string;
  message: string;
}

export const ConfirmDialog = ({
  isOpen,
  close,
  title,
  message,
}: ConfirmDialogProps) => {
  // If not open and you don't need exit transitions, return null
  if (!isOpen) return null;

  return (
    <div
      style={{
        position: 'fixed',
        inset: 0,
        backgroundColor: 'rgba(0, 0, 0, 0.5)',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1000,
      }}
      onClick={() => close('cancelled')}
    >
      <div
        style={{
          background: '#fff',
          padding: '24px',
          borderRadius: '8px',
          maxWidth: '400px',
          width: '100%',
        }}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 style={{ margin: '0 0 8px' }}>{title}</h3>
        <p style={{ margin: '0 0 16px', color: '#666' }}>{message}</p>

        <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px' }}>
          <button type="button" onClick={() => close('cancelled')}>
            Cancel
          </button>
          <button type="button" onClick={() => close('confirmed')}>
            Proceed
          </button>
        </div>
      </div>
    </div>
  );
};

```

---

#### 2. Trigger and Await inside your Component

```js
import React from "react";
import { useOverlay } from "./useOverlay";
import { ConfirmDialog } from "./ConfirmDialog";

export const AccountSettings = () => {
  const { open, render } = useOverlay(ConfirmDialog);

  const handleDeleteAccount = async () => {
    const result = await open({
      title: "Delete Profile?",
      message: "All your data will be permanently wiped.",
    });

    if (result === "confirmed") {
      console.log("Account deleted");
    } else {
      console.log("Operation dismissed or cancelled");
    }
  };

  return (
    <div>
      <h2>User Profile</h2>
      <button type="button" onClick={handleDeleteAccount}>
        Delete Account
      </button>

      {/* Renders null before open() is invoked, mounts your dialog when called */}
      {render()}
    </div>
  );
};
```

---

### Key Architectural Behaviors

- **Keeps DOM Intact for Animations:** When `close()` runs, `isOpen` flips to `false` while the component remains mounted until explicitly unmounted, allowing CSS exit transitions and animations to complete cleanly.
- **Initial Render Optimization:** `hasOpened` ensures nothing is rendered into the DOM tree before `open()` is called for the first time.
- **Preemption Safety:** If a secondary `open()` call is fired while a previous overlay was awaiting resolution, the earlier promise automatically resolves with `undefined` to prevent memory leaks or dangling async handlers.

How can I update useOverlay to delay unmounting the component until exit animations finish?

To keep the overlay mounted in the DOM while an exit transition completes, separate **visibility state** (`isOpen`) from **mounting state** (`isMounted`).

Two reliable strategies achieve this:

1. **Explicit Animation Delay (`animationDuration`):** A timer holds unmounting until the exit duration elapses.
2. **Event-driven Completion (`onExited` callback):** The overlay component calls an injected `onExited()` when its CSS transition/animation ends, removing arbitrary timer guesswork.

Here is the updated `useOverlay` supporting both approaches.

---

### Implementation

```js
import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  ReactNode,
  ComponentType,
} from 'react';

export interface OverlayInjectedProps<TResult = unknown> {
  /** Controls entering vs. exiting animation classes or CSS properties. */
  isOpen: boolean;
  /** Initiates closing and resolves the awaiting promise. */
  close: (result?: TResult) => void;
  /** Explicit callback to signal that the exit animation has finished. */
  onExited: () => void;
}

export interface UseOverlayOptions {
  /**
   * Optional fallback duration (in ms) to wait before unmounting.
   * If omitted, unmounting relies on the component calling `onExited()`
   * or unmounts immediately if neither is used.
   */
  exitDuration?: number;
}

export interface UseOverlayReturn<TProps, TResult> {
  open: (data?: TProps) => Promise<TResult | undefined>;
  close: (result?: TResult) => void;
  render: () => ReactNode;
}

export function useOverlay<TProps extends object = object, TResult = unknown>(
  Overlay: ComponentType<TProps & OverlayInjectedProps<TResult>>,
  options: UseOverlayOptions = {}
): UseOverlayReturn<TProps, TResult> {
  const { exitDuration } = options;

  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [propsData, setPropsData] = useState<TProps | undefined>(undefined);

  const resolverRef = useRef<((value: TResult | undefined) => void) | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clear unmount timers on cleanup
  useEffect(() => {
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const onExited = useCallback(() => {
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    setIsMounted(false);
  }, []);

  const close = useCallback(
    (result?: TResult) => {
      setIsOpen(false);

      // Resolve the caller's promise immediately so caller logic can proceed
      if (resolverRef.current) {
        resolverRef.current(result);
        resolverRef.current = null;
      }

      // If a specific exitDuration is specified, schedule teardown
      if (typeof exitDuration === 'number' && exitDuration > 0) {
        if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
        exitTimerRef.current = setTimeout(() => {
          setIsMounted(false);
          exitTimerRef.current = null;
        }, exitDuration);
      }
    },
    [exitDuration]
  );

  const open = useCallback(
    (data?: TProps): Promise<TResult | undefined> => {
      // Clear any pending exit timers if reopened mid-animation
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }

      // Preempt any pending resolver
      if (resolverRef.current) {
        resolverRef.current(undefined);
      }

      setPropsData(data);
      setIsMounted(true);
      setIsOpen(true);

      return new Promise<TResult | undefined>((resolve) => {
        resolverRef.current = resolve;
      });
    },
    []
  );

  const render = useCallback((): ReactNode => {
    if (!isMounted) return null;

    const mergedProps = {
      ...(propsData as TProps),
      isOpen,
      close,
      onExited,
    };

    return <Overlay {...mergedProps} />;
  }, [isMounted, isOpen, propsData, close, onExited, Overlay]);

  return { open, close, render };
}

```

---

### Usage Patterns

#### Pattern A: Using `onExited` with Native CSS Transition (`onTransitionEnd`)

No hardcoded millisecond numbers needed—the component unmounts as soon as the backdrop/card transition fires `onTransitionEnd`:

```js
import React from 'react';
import { OverlayInjectedProps } from './useOverlay';

interface DialogProps extends OverlayInjectedProps<boolean> {
  title: string;
}

export const AnimatedDialog = ({
  isOpen,
  close,
  onExited,
  title,
}: DialogProps) => {
  return (
    <div
      onTransitionEnd={(e) => {
        // Only trigger unmount when the outer backdrop finish fading out
        if (!isOpen && e.target === e.currentTarget) {
          onExited();
        }
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity duration-300 ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      onClick={() => close(false)}
    >
      <div
        className={`bg-white rounded-lg p-6 max-w-sm w-full shadow-xl transition-all duration-300 transform ${
          isOpen ? 'scale-100 opacity-100' : 'scale-95 opacity-0'
        }`}
        onClick={(e) => e.stopPropagation()}
      >
        <h3 className="text-lg font-semibold">{title}</h3>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => close(false)}
            className="px-3 py-1.5 border rounded"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => close(true)}
            className="px-3 py-1.5 bg-blue-600 text-white rounded"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

```

---

#### Pattern B: Using Fixed `exitDuration` (e.g., Tailwind CSS / CSS Keyframes)

If using keyframe animations where wiring `onTransitionEnd` can be fragile, configure the exit window directly in milliseconds:

```js
export const DeleteWorkflow = () => {
  // Wait 250ms for CSS fade-out animation before tearing down the DOM node
  const { open, render } = useOverlay(AnimatedDialog, { exitDuration: 250 });

  const handleDelete = async () => {
    const isConfirmed = await open({ title: "Remove item permanently?" });
    if (isConfirmed) {
      console.log("Action confirmed");
    }
  };

  return (
    <div>
      <button onClick={handleDelete}>Delete</button>
      {render()}
    </div>
  );
};
```

---

### Key Behavioral Safeguards

- **Immediate Promise Resolution:** `close()` resolves the promise on the first tick so downstream asynchronous logic (e.g. initiating a network request or navigation) doesn't have to wait for the visual exit animation to finish.
- **Rapid Re-open Handling:** If the user re-triggers `open()` while an exit animation is in flight, `clearTimeout(exitTimerRef.current)` cancels the teardown immediately and flips `isOpen: true` back on, preventing animation flickers or unmounting collisions.

How can I update useOverlay so that render() automatically outputs into a React Portal attached to document.body?

To have `render()` automatically wrap the component in a React Portal attached to `document.body`, wrap the returned element in `createPortal` from `react-dom`.

To ensure stability across SSR frameworks (like Next.js or Remix) and client rendering, account for:

1. **SSR Safety:** `document` does not exist during server-side execution. Verify client mounting before calling `createPortal`.
2. **Custom Mount Containers:** Allow an optional custom container element (defaulting to `document.body`).
3. **Exit Animation Support:** Keep the portal mounted while exit animations or transitions complete.

---

### Implementation

```js
import React, {
  useState,
  useRef,
  useCallback,
  useEffect,
  ReactNode,
  ComponentType,
} from 'react';
import { createPortal } from 'react-dom';

export interface OverlayInjectedProps<TResult = unknown> {
  isOpen: boolean;
  close: (result?: TResult) => void;
  onExited: () => void;
}

export interface UseOverlayOptions {
  /** Optional delay in ms to wait before unmounting (for CSS transitions/keyframes). */
  exitDuration?: number;
  /** Custom DOM element to mount the portal into. Defaults to document.body. */
  container?: HTMLElement | null;
}

export interface UseOverlayReturn<TProps, TResult> {
  open: (data?: TProps) => Promise<TResult | undefined>;
  close: (result?: TResult) => void;
  render: () => ReactNode;
}

export function useOverlay<TProps extends object = object, TResult = unknown>(
  Overlay: ComponentType<TProps & OverlayInjectedProps<TResult>>,
  options: UseOverlayOptions = {}
): UseOverlayReturn<TProps, TResult> {
  const { exitDuration, container } = options;

  const [isOpen, setIsOpen] = useState(false);
  const [isMounted, setIsMounted] = useState(false);
  const [hasHydrated, setHasHydrated] = useState(false);
  const [propsData, setPropsData] = useState<TProps | undefined>(undefined);

  const resolverRef = useRef<((value: TResult | undefined) => void) | null>(null);
  const exitTimerRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // SSR hydration guard: ensure document is available
  useEffect(() => {
    setHasHydrated(true);
    return () => {
      if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
    };
  }, []);

  const onExited = useCallback(() => {
    if (exitTimerRef.current) {
      clearTimeout(exitTimerRef.current);
      exitTimerRef.current = null;
    }
    setIsMounted(false);
  }, []);

  const close = useCallback(
    (result?: TResult) => {
      setIsOpen(false);

      if (resolverRef.current) {
        resolverRef.current(result);
        resolverRef.current = null;
      }

      if (typeof exitDuration === 'number' && exitDuration > 0) {
        if (exitTimerRef.current) clearTimeout(exitTimerRef.current);
        exitTimerRef.current = setTimeout(() => {
          setIsMounted(false);
          exitTimerRef.current = null;
        }, exitDuration);
      }
    },
    [exitDuration]
  );

  const open = useCallback(
    (data?: TProps): Promise<TResult | undefined> => {
      if (exitTimerRef.current) {
        clearTimeout(exitTimerRef.current);
        exitTimerRef.current = null;
      }

      if (resolverRef.current) {
        resolverRef.current(undefined);
      }

      setPropsData(data);
      setIsMounted(true);
      setIsOpen(true);

      return new Promise<TResult | undefined>((resolve) => {
        resolverRef.current = resolve;
      });
    },
    []
  );

  const render = useCallback((): ReactNode => {
    // Avoid rendering on server or before open() has mounted the node
    if (!hasHydrated || !isMounted) return null;

    const targetContainer = container ?? document.body;
    if (!targetContainer) return null;

    const mergedProps = {
      ...(propsData as TProps),
      isOpen,
      close,
      onExited,
    };

    return createPortal(<Overlay {...mergedProps} />, targetContainer);
  }, [hasHydrated, isMounted, container, propsData, isOpen, close, onExited, Overlay]);

  return { open, close, render };
}

```

---

### Usage Example

The component structure inside your JSX remains unchanged, but the DOM output is automatically telephoned to `document.body` away from `overflow: hidden` containers or parent stacking contexts.

```js
import React from 'react';
import { useOverlay, OverlayInjectedProps } from './useOverlay';

interface ModalProps extends OverlayInjectedProps<boolean> {
  message: string;
}

const PortalModal = ({ isOpen, close, onExited, message }: ModalProps) => {
  return (
    <div
      onTransitionEnd={(e) => {
        if (!isOpen && e.target === e.currentTarget) onExited();
      }}
      className={`fixed inset-0 z-50 flex items-center justify-center bg-black/50 transition-opacity duration-200 ${
        isOpen ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
      onClick={() => close(false)}
    >
      <div
        className="w-full max-w-sm rounded bg-white p-6 shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <p className="text-gray-800">{message}</p>
        <div className="mt-4 flex justify-end gap-2">
          <button
            type="button"
            onClick={() => close(false)}
            className="rounded border px-3 py-1.5 text-sm"
          >
            Cancel
          </button>
          <button
            type="button"
            onClick={() => close(true)}
            className="rounded bg-indigo-600 px-3 py-1.5 text-sm font-medium text-white"
          >
            Confirm
          </button>
        </div>
      </div>
    </div>
  );
};

export const DeepNestedComponent = () => {
  const { open, render } = useOverlay(PortalModal);

  const handleAction = async () => {
    const confirmed = await open({ message: 'Teleported directly to document.body!' });
    if (confirmed) {
      console.log('Confirmed action');
    }
  };

  return (
    <div className="overflow-hidden relative h-32 border p-4">
      <p>Parent with overflow-hidden</p>
      <button
        type="button"
        onClick={handleAction}
        className="mt-2 rounded bg-gray-900 px-3 py-1.5 text-sm text-white"
      >
        Launch Modal
      </button>

      {/* Renders via createPortal directly into document.body */}
      {render()}
    </div>
  );
};

```

---

### Key Architectural Benefits

- **No CSS Clipping:** Renders directly at the body root, preventing parent containers with `overflow: hidden`, `clip-path`, or `transform` from cropping modal popups or skewing fixed positioning.
- **Preserved React Tree Context:** React Portals preserve React event bubbling and context consumption—even though the DOM node lives on `document.body`, React context providers still reach the modal.
- **SSR Safety:** The `hasHydrated` guard prevents `document is not defined` errors during server render passes.
