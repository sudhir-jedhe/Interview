Here is an implementation of `useConfirm` that matches your exact syntax and usage pattern using a Promise resolver pattern.

### Custom Hook Implementation

```tsx
import React, { useState, useRef, useCallback } from 'react';

export interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
}

export const useConfirm = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions>({});
  
  // Store the Promise resolver so it persists across renders
  const resolverRef = useRef<((value: boolean) => void) | null>(null);

  const confirm = useCallback((opts?: ConfirmOptions): Promise<boolean> => {
    setOptions(opts || {});
    setIsOpen(true);

    return new Promise<boolean>((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const handleClose = useCallback((result: boolean) => {
    setIsOpen(false);
    if (resolverRef.current) {
      resolverRef.current(result);
      resolverRef.current = null;
    }
  }, []);

  const render = useCallback(() => {
    if (!isOpen) return null;

    return (
      <div style={backdropStyle} onClick={() => handleClose(false)}>
        <div style={modalStyle} onClick={(e) => e.stopPropagation()}>
          <h3 style={{ margin: '0 0 8px' }}>{options.title || 'Are you sure?'}</h3>
          {options.description && (
            <p style={{ margin: '0 0 16px', color: '#555' }}>{options.description}</p>
          )}

          <div style={{ display: 'flex', justifyContent: 'flex-end', gap: '8px', marginTop: '16px' }}>
            <button
              type="button"
              onClick={() => handleClose(false)}
              style={cancelBtnStyle}
            >
              {options.cancelText || 'Cancel'}
            </button>
            <button
              type="button"
              onClick={() => handleClose(true)}
              style={confirmBtnStyle}
            >
              {options.confirmText || 'Confirm'}
            </button>
          </div>
        </div>
      </div>
    );
  }, [isOpen, options, handleClose]);

  return { confirm, render };
};

// Inline basic styles for demonstration
const backdropStyle: React.CSSProperties = {
  position: 'fixed',
  inset: 0,
  backgroundColor: 'rgba(0, 0, 0, 0.45)',
  display: 'flex',
  alignItems: 'center',
  justifyContent: 'center',
  zIndex: 1000,
};

const modalStyle: React.CSSProperties = {
  backgroundColor: '#fff',
  borderRadius: '8px',
  padding: '20px',
  minWidth: '320px',
  maxWidth: '480px',
  boxShadow: '0 8px 24px rgba(0, 0, 0, 0.15)',
};

const cancelBtnStyle: React.CSSProperties = {
  padding: '6px 14px',
  borderRadius: '4px',
  border: '1px solid #ccc',
  backgroundColor: '#f5f5f5',
  cursor: 'pointer',
};

const confirmBtnStyle: React.CSSProperties = {
  padding: '6px 14px',
  borderRadius: '4px',
  border: 'none',
  backgroundColor: '#dc2626',
  color: '#fff',
  cursor: 'pointer',
};

```

---

### How It Works

1. **`resolverRef` retains the Promise's `resolve` function:** When `confirm(...)` is triggered, it instantiates a new `Promise` and holds onto `resolve` in a ref without triggering an unneeded extra render.
2. **`await confirm(...)` blocks until user action:** The promise stays pending until the user clicks either Confirm or Cancel (or the backdrop).
3. **Clean teardown:** `handleClose` sets `isOpen` to `false`, fulfills the promise with `true` or `false`, and nulls the reference to prevent memory leaks or duplicate resolutions.
4. **Custom dialog UI:** Replace the JSX inside `render()` with your own UI library modal (e.g., Radix Dialog, MUI `Dialog`, or a Chakra/Tailwind modal component) whenever needed.

How can I turn this useConfirm hook into a global React Context provider so I don't have to call render() in every component?

Here is how to refactor confirmation dialogs into a single global **Context Provider**. This eliminates the need to invoke `render()` in individual components—any child component simply calls `const confirm = useConfirm()` and awaits the response.

---

### 1. Create the Context & Provider (`ConfirmContext.tsx`)

This module defines the context, hosts the state and Promise resolution logic, and renders the Radix Dialog at the top level of your application.

```tsx
import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
  ReactNode,
} from 'react';
import * as Dialog from '@radix-ui/react-dialog';

export interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
}

type ConfirmFunction = (options?: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFunction | null>(null);

export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [options, setOptions] = useState<ConfirmOptions>({});
  const resolverRef = useRef<((value: boolean) => void) | null>(null);

  const confirm = useCallback((opts?: ConfirmOptions): Promise<boolean> => {
    setOptions(opts || {});
    setIsOpen(true);

    return new Promise<boolean>((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const handleAction = useCallback((result: boolean) => {
    setIsOpen(false);
    if (resolverRef.current) {
      resolverRef.current(result);
      resolverRef.current = null;
    }
  }, []);

  const isDanger = (options.variant ?? 'danger') === 'danger';

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}

      <Dialog.Root
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) handleAction(false);
        }}
      >
        <Dialog.Portal>
          {/* Backdrop Overlay */}
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" />

          {/* Modal Content */}
          <Dialog.Content className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl border border-gray-100 transition-all focus:outline-none animate-in fade-in zoom-in-95 duration-200">
            <Dialog.Title className="text-lg font-semibold text-gray-900">
              {options.title || 'Are you sure?'}
            </Dialog.Title>

            {options.description && (
              <Dialog.Description className="mt-2 text-sm text-gray-600">
                {options.description}
              </Dialog.Description>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                onClick={() => handleAction(false)}
                className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2"
              >
                {options.cancelText || 'Cancel'}
              </button>
              <button
                type="button"
                onClick={() => handleAction(true)}
                className={`rounded-md px-3.5 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                  isDanger
                    ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                    : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                }`}
              >
                {options.confirmText || 'Confirm'}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error('useConfirm must be used within a ConfirmProvider');
  }
  return context;
};

```

---

### 2. Wrap Your App in `ConfirmProvider`

Add the provider near the root of your application tree (e.g., in `App.tsx` or `layout.tsx`):

```tsx
import React from 'react';
import { ConfirmProvider } from './ConfirmContext';
import { UserList } from './UserList';

export default function App() {
  return (
    <ConfirmProvider>
      <main className="max-w-3xl mx-auto p-6">
        <h1 className="text-2xl font-bold mb-4">Team Members</h1>
        <UserList />
      </main>
    </ConfirmProvider>
  );
}

```

---

### 3. Usage in Any Child Component

No `<render />` or local modal mounting required. The hook directly exposes the `confirm` async function:

```tsx
import React from 'react';
import { useConfirm } from './ConfirmContext';

export const Row = ({ id, onDelete }: { id: string; onDelete: (id: string) => void }) => {
  const confirm = useConfirm();

  const handleDelete = async () => {
    const isConfirmed = await confirm({
      title: 'Delete Item?',
      description: 'This will remove the item from your workspace immediately.',
      confirmText: 'Delete',
      variant: 'danger',
    });

    if (isConfirmed) {
      onDelete(id);
    }
  };

  return (
    <div className="flex items-center justify-between py-2 border-b">
      <span>Item #{id}</span>
      <button
        type="button"
        onClick={handleDelete}
        className="text-sm font-medium text-red-600 hover:underline"
      >
        Delete
      </button>
    </div>
  );
};

```

---

### Why This Is Cleaner

* **No Per-Row Overhead:** If you render a table with 500 rows, you mount zero modals per row instead of 500 distinct Radix dialog instances.
* **Stable Identity:** `confirm` is wrapped in `useCallback` with empty dependencies, meaning consuming components never re-render just because the provider's open/closed state changes.
* **Unified Design System:** Confirmation dialog styling, transitions, and accessibility behaviors are configured once in `ConfirmProvider`.

Show me how to update ConfirmProvider to support an async onConfirm callback that displays a loading spinner before resolving.

To support an async `onConfirm` action directly inside the confirmation dialog, the provider needs to:

1. Accept an optional `onConfirm?: () => Promise<void> | void` inside the options.
2. Maintain an `isLoading` state.
3. Keep the dialog open, disable buttons, and show a spinner while the promise executes.
4. Prevent backdrop clicks or Esc dismissal while loading.
5. Close the dialog and resolve only after the operation finishes (or keep it open if an error is thrown so the user can retry).

---

### 1. Updated `ConfirmContext.tsx`

```tsx
import React, {
  createContext,
  useContext,
  useState,
  useRef,
  useCallback,
  ReactNode,
} from 'react';
import * as Dialog from '@radix-ui/react-dialog';

export interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
  /** Optional async task to run directly within the dialog */
  onConfirm?: () => Promise<void> | void;
}

type ConfirmFunction = (options?: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFunction | null>(null);

export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [options, setOptions] = useState<ConfirmOptions>({});

  const resolverRef = useRef<((value: boolean) => void) | null>(null);

  const confirm = useCallback((opts?: ConfirmOptions): Promise<boolean> => {
    setOptions(opts || {});
    setErrorMessage(null);
    setIsLoading(false);
    setIsOpen(true);

    return new Promise<boolean>((resolve) => {
      resolverRef.current = resolve;
    });
  }, []);

  const handleClose = useCallback((result: boolean) => {
    // Block closing if an operation is actively executing
    if (isLoading) return;

    setIsOpen(false);
    setIsLoading(false);
    setErrorMessage(null);

    if (resolverRef.current) {
      resolverRef.current(result);
      resolverRef.current = null;
    }
  }, [isLoading]);

  const handleConfirmClick = async () => {
    if (options.onConfirm) {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        await options.onConfirm();
        handleClose(true);
      } catch (err) {
        // Keep dialog open on failure so the user is informed
        setIsLoading(false);
        setErrorMessage(
          err instanceof Error ? err.message : 'An unexpected error occurred. Please try again.'
        );
      }
    } else {
      // Standard synchronous resolution
      handleClose(true);
    }
  };

  const isDanger = (options.variant ?? 'danger') === 'danger';

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}

      <Dialog.Root
        open={isOpen}
        onOpenChange={(open) => {
          if (!open) handleClose(false);
        }}
      >
        <Dialog.Portal>
          {/* Overlay - disable pointer events when loading */}
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" />

          <Dialog.Content
            // Prevent Radix from auto-dismissing via Esc key or outside pointer interaction while loading
            onEscapeKeyDown={(e) => isLoading && e.preventDefault()}
            onPointerDownOutside={(e) => isLoading && e.preventDefault()}
            className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl border border-gray-100 transition-all focus:outline-none animate-in fade-in zoom-in-95 duration-200"
          >
            <Dialog.Title className="text-lg font-semibold text-gray-900">
              {options.title || 'Are you sure?'}
            </Dialog.Title>

            {options.description && (
              <Dialog.Description className="mt-2 text-sm text-gray-600">
                {options.description}
              </Dialog.Description>
            )}

            {errorMessage && (
              <div className="mt-3 rounded-md bg-red-50 p-2.5 text-xs text-red-700 border border-red-200">
                {errorMessage}
              </div>
            )}

            <div className="mt-6 flex justify-end gap-3">
              <button
                type="button"
                disabled={isLoading}
                onClick={() => handleClose(false)}
                className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
              >
                {options.cancelText || 'Cancel'}
              </button>

              <button
                type="button"
                disabled={isLoading}
                onClick={handleConfirmClick}
                className={`inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-75 disabled:cursor-wait ${
                  isDanger
                    ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                    : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                }`}
              >
                {isLoading && (
                  <svg
                    className="h-4 w-4 animate-spin text-white"
                    xmlns="http://www.w3.org/2000/svg"
                    fill="none"
                    viewBox="0 0 24 24"
                  >
                    <circle
                      className="opacity-25"
                      cx="12"
                      cy="12"
                      r="10"
                      stroke="currentColor"
                      strokeWidth="4"
                    />
                    <path
                      className="opacity-75"
                      fill="currentColor"
                      d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                    />
                  </svg>
                )}
                {options.confirmText || 'Confirm'}
              </button>
            </div>
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error('useConfirm must be used within a ConfirmProvider');
  }
  return context;
};

```

---

### 2. Usage Patterns

This setup allows you to use either an inline async executor or standard boolean awaiting.

#### Pattern A: Async `onConfirm` Callback (Spinner Inside Dialog)

The dialog stays open while the network request is running and shows a spinner. The promise resolves `true` only after `deleteWorkspaceApi` finishes:

```tsx
import React from 'react';
import { useConfirm } from './ConfirmContext';

export const WorkspaceCard = ({ id }: { id: string }) => {
  const confirm = useConfirm();

  const handleDelete = async () => {
    const success = await confirm({
      title: 'Delete entire workspace?',
      description: 'Removing this workspace will delete all projects, billing, and team seats.',
      confirmText: 'Delete Workspace',
      variant: 'danger',
      // The modal stays open with a spinner until this promise resolves:
      onConfirm: async () => {
        await fetch(`/api/workspaces/${id}`, { method: 'DELETE' });
      },
    });

    if (success) {
      console.log('Workspace deleted successfully');
    }
  };

  return (
    <button
      type="button"
      onClick={handleDelete}
      className="text-sm text-red-600 hover:text-red-800"
    >
      Delete Workspace
    </button>
  );
};

```

#### Pattern B: Classic Boolean Mode (Backwards-Compatible)

Omitting `onConfirm` keeps the original behavior:

```tsx
const isConfirmed = await confirm({
  title: 'Discard draft?',
  confirmText: 'Discard',
});

if (isConfirmed) {
  resetForm();
}

```

How can I update the ConfirmProvider to support queueing multiple modal requests without them conflicting?

To handle multiple consecutive or concurrent confirmation requests without conflicts, you can model the dialog state as a **FIFO queue**.

Each incoming request is pushed into a queue with its options and promise resolver. The dialog renders whichever item is at the head of the queue (`queue[0]`), and dismissing or resolving that dialog pops it off, immediately revealing the next queued dialog in sequence.

---

### Updated `ConfirmContext.tsx` with Request Queue

```tsx
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  ReactNode,
} from 'react';
import * as Dialog from '@radix-ui/react-dialog';

export interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
  /** Optional async task to run directly within the dialog */
  onConfirm?: () => Promise<void> | void;
}

interface QueuedConfirmRequest {
  id: string;
  options: ConfirmOptions;
  resolve: (value: boolean) => void;
}

type ConfirmFunction = (options?: ConfirmOptions) => Promise<boolean>;

const ConfirmContext = createContext<ConfirmFunction | null>(null);

export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const [queue, setQueue] = useState<QueuedConfirmRequest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Active dialog is always the first item in the queue
  const currentRequest = queue[0] ?? null;
  const currentOptions = currentRequest?.options ?? {};

  const confirm = useCallback((opts?: ConfirmOptions): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      const newRequest: QueuedConfirmRequest = {
        id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
        options: opts || {},
        resolve,
      };

      // Append request to queue
      setQueue((prevQueue) => [...prevQueue, newRequest]);
    });
  }, []);

  const handleClose = useCallback(
    (result: boolean) => {
      if (isLoading || !currentRequest) return;

      // 1. Resolve current promise
      currentRequest.resolve(result);

      // 2. Reset dialog sub-state
      setIsLoading(false);
      setErrorMessage(null);

      // 3. Dequeue: shift head item out
      setQueue((prevQueue) => prevQueue.slice(1));
    },
    [isLoading, currentRequest]
  );

  const handleConfirmClick = async () => {
    if (!currentRequest) return;

    if (currentOptions.onConfirm) {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        await currentOptions.onConfirm();
        handleClose(true);
      } catch (err) {
        setIsLoading(false);
        setErrorMessage(
          err instanceof Error ? err.message : 'An error occurred. Please try again.'
        );
      }
    } else {
      handleClose(true);
    }
  };

  const isDanger = (currentOptions.variant ?? 'danger') === 'danger';

  return (
    <ConfirmContext.Provider value={confirm}>
      {children}

      <Dialog.Root
        // Keep open as long as there is an item in the queue
        open={Boolean(currentRequest)}
        onOpenChange={(open) => {
          if (!open) handleClose(false);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" />

          {currentRequest && (
            <Dialog.Content
              // Keying by ID forces Radix/React to re-render fresh content and transitions per dialog
              key={currentRequest.id}
              onEscapeKeyDown={(e) => isLoading && e.preventDefault()}
              onPointerDownOutside={(e) => isLoading && e.preventDefault()}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl border border-gray-100 transition-all focus:outline-none animate-in fade-in zoom-in-95 duration-200"
            >
              <Dialog.Title className="text-lg font-semibold text-gray-900">
                {currentOptions.title || 'Are you sure?'}
              </Dialog.Title>

              {currentOptions.description && (
                <Dialog.Description className="mt-2 text-sm text-gray-600">
                  {currentOptions.description}
                </Dialog.Description>
              )}

              {errorMessage && (
                <div className="mt-3 rounded-md bg-red-50 p-2.5 text-xs text-red-700 border border-red-200">
                  {errorMessage}
                </div>
              )}

              <div className="mt-6 flex justify-end gap-3">
                <button
                  type="button"
                  disabled={isLoading}
                  onClick={() => handleClose(false)}
                  className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {currentOptions.cancelText || 'Cancel'}
                </button>

                <button
                  type="button"
                  disabled={isLoading}
                  onClick={handleConfirmClick}
                  className={`inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-75 disabled:cursor-wait ${
                    isDanger
                      ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                      : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                  }`}
                >
                  {isLoading && (
                    <svg
                      className="h-4 w-4 animate-spin text-white"
                      xmlns="http://www.w3.org/2000/svg"
                      fill="none"
                      viewBox="0 0 24 24"
                    >
                      <circle
                        className="opacity-25"
                        cx="12"
                        cy="12"
                        r="10"
                        stroke="currentColor"
                        strokeWidth="4"
                      />
                      <path
                        className="opacity-75"
                        fill="currentColor"
                        d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                      />
                    </svg>
                  )}
                  {currentOptions.confirmText || 'Confirm'}
                </button>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error('useConfirm must be used within a ConfirmProvider');
  }
  return context;
};

```

---

### How It Solves the Concurrency Problem

1. **Independent Promises:** Each call to `confirm(...)` creates its own standalone `Promise` and appends an entry to the `queue` array.
2. **Sequential Presentation:** The component renders `queue[0]`. When the user clicks Confirm or Cancel, `queue.slice(1)` pops the first item off. React re-renders, immediately promoting `queue[1]` to the active modal slot.
3. **`key={currentRequest.id}` Reset:** Providing the request ID as the key on `<Dialog.Content>` ensures React tears down local internal state and applies entering CSS transition animations for each consecutive modal.
4. **Queue Counter / Badge (Optional):** If needed, you can display how many confirmations remain (e.g., `{queue.length > 1 && <span>1 of {queue.length}</span>}`).

---

### Batch / Multi-Step Trigger Example

You can fire multiple prompts in an asynchronous pipeline or batch operation without worrying about race conditions or state overwrite:

```tsx
import React from 'react';
import { useConfirm } from './ConfirmContext';

export const BatchActionToolbar = () => {
  const confirm = useConfirm();

  const handleRunBatch = async () => {
    // Step 1 prompt
    const stepOneConfirmed = await confirm({
      title: 'Archive 12 stale projects?',
      description: 'These projects will be moved to the archive workspace.',
      confirmText: 'Archive Projects',
      variant: 'primary',
    });

    if (!stepOneConfirmed) return;

    // Step 2 prompt - cleanly queued after Step 1 is resolved
    const stepTwoConfirmed = await confirm({
      title: 'Notify assigned members?',
      description: 'Send an automated email notification to 8 collaborators?',
      confirmText: 'Send Notifications',
      cancelText: 'Skip Notification',
      variant: 'primary',
    });

    if (stepTwoConfirmed) {
      console.log('Archived and notified members');
    }
  };

  return (
    <button
      type="button"
      onClick={handleRunBatch}
      className="rounded bg-slate-900 px-4 py-2 text-white hover:bg-slate-800"
    >
      Run Workspace Cleanup
    </button>
  );
};

```

Show me how to add a cancelAll or clearQueue method to the ConfirmContext to drop all pending queued modals at once.

To add `cancelAll` or `clearQueue`, the context needs to:

1. Resolve all currently queued requests with `false` (so their awaiting callers unblock cleanly rather than hanging indefinitely).
2. Reset any active loading/error state.
3. Empty the queue array to immediately unmount the modal.
4. Expose the method alongside `confirm` in the context object.

---

### Updated `ConfirmContext.tsx`

```tsx
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  ReactNode,
} from 'react';
import * as Dialog from '@radix-ui/react-dialog';

export interface ConfirmOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
  onConfirm?: () => Promise<void> | void;
}

interface QueuedConfirmRequest {
  id: string;
  options: ConfirmOptions;
  resolve: (value: boolean) => void;
}

export interface ConfirmContextValue {
  confirm: (options?: ConfirmOptions) => Promise<boolean>;
  cancelAll: () => void;
  /** Current number of requests waiting in the queue */
  queueLength: number;
}

const ConfirmContext = createContext<ConfirmContextValue | null>(null);

export const ConfirmProvider = ({ children }: { children: ReactNode }) => {
  const [queue, setQueue] = useState<QueuedConfirmRequest[]>([]);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Ref mirrors the queue so synchronous methods can inspect all items immediately
  const queueRef = useRef<QueuedConfirmRequest[]>([]);
  queueRef.current = queue;

  const currentRequest = queue[0] ?? null;
  const currentOptions = currentRequest?.options ?? {};

  const confirm = useCallback((opts?: ConfirmOptions): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      const newRequest: QueuedConfirmRequest = {
        id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
        options: opts || {},
        resolve,
      };

      setQueue((prevQueue) => [...prevQueue, newRequest]);
    });
  }, []);

  const handleClose = useCallback(
    (result: boolean) => {
      if (isLoading || !currentRequest) return;

      // 1. Resolve current promise
      currentRequest.resolve(result);

      // 2. Reset sub-state
      setIsLoading(false);
      setErrorMessage(null);

      // 3. Dequeue head item
      setQueue((prevQueue) => prevQueue.slice(1));
    },
    [isLoading, currentRequest]
  );

  const cancelAll = useCallback(() => {
    // Resolve EVERY pending modal in line with false
    queueRef.current.forEach((req) => req.resolve(false));

    // Reset local modal state & dump the entire queue
    setIsLoading(false);
    setErrorMessage(null);
    setQueue([]);
  }, []);

  const handleConfirmClick = async () => {
    if (!currentRequest) return;

    if (currentOptions.onConfirm) {
      try {
        setIsLoading(true);
        setErrorMessage(null);
        await currentOptions.onConfirm();
        handleClose(true);
      } catch (err) {
        setIsLoading(false);
        setErrorMessage(
          err instanceof Error ? err.message : 'An error occurred. Please try again.'
        );
      }
    } else {
      handleClose(true);
    }
  };

  const isDanger = (currentOptions.variant ?? 'danger') === 'danger';

  return (
    <ConfirmContext.Provider
      value={{
        confirm,
        cancelAll,
        queueLength: queue.length,
      }}
    >
      {children}

      <Dialog.Root
        open={Boolean(currentRequest)}
        onOpenChange={(open) => {
          if (!open) handleClose(false);
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" />

          {currentRequest && (
            <Dialog.Content
              key={currentRequest.id}
              onEscapeKeyDown={(e) => isLoading && e.preventDefault()}
              onPointerDownOutside={(e) => isLoading && e.preventDefault()}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl border border-gray-100 transition-all focus:outline-none animate-in fade-in zoom-in-95 duration-200"
            >
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-lg font-semibold text-gray-900">
                  {currentOptions.title || 'Are you sure?'}
                </Dialog.Title>

                {/* Queue badge indicator */}
                {queue.length > 1 && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                    {queue.length} in queue
                  </span>
                )}
              </div>

              {currentOptions.description && (
                <Dialog.Description className="mt-2 text-sm text-gray-600">
                  {currentOptions.description}
                </Dialog.Description>
              )}

              {errorMessage && (
                <div className="mt-3 rounded-md bg-red-50 p-2.5 text-xs text-red-700 border border-red-200">
                  {errorMessage}
                </div>
              )}

              <div className="mt-6 flex justify-between items-center">
                {/* Optional: "Cancel All" button inside dialog when multiple items are queued */}
                {queue.length > 1 ? (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={cancelAll}
                    className="text-xs text-gray-400 hover:text-gray-700 underline focus:outline-none disabled:opacity-50"
                  >
                    Cancel all ({queue.length})
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={() => handleClose(false)}
                    className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {currentOptions.cancelText || 'Cancel'}
                  </button>

                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleConfirmClick}
                    className={`inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-75 disabled:cursor-wait ${
                      isDanger
                        ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                        : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                    }`}
                  >
                    {isLoading && (
                      <svg
                        className="h-4 w-4 animate-spin text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                    )}
                    {currentOptions.confirmText || 'Confirm'}
                  </button>
                </div>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </ConfirmContext.Provider>
  );
};

export const useConfirm = () => {
  const context = useContext(ConfirmContext);
  if (!context) {
    throw new Error('useConfirm must be used within a ConfirmProvider');
  }
  return context;
};

```

---

### Usage Patterns

#### 1. Calling `cancelAll()` Programmatically (e.g., on Route Change or Teardown)

When navigating away from a page or resetting a workflow, clear all unresolved modals so the UI returns to an empty baseline:

```tsx
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';
import { useConfirm } from './ConfirmContext';

export const RouteGuard = () => {
  const { cancelAll } = useConfirm();
  const location = useLocation();

  // Drop pending modals whenever the route changes
  useEffect(() => {
    cancelAll();
  }, [location.pathname, cancelAll]);

  return null;
};

```

#### 2. Handling Cancelled Sequences in Multi-Step Flows

Because `cancelAll()` iterates through the queue and resolves each item with `false`, chained or loop-based flows cleanly bail out:

```tsx
const { confirm, cancelAll } = useConfirm();

const runBatchProcess = async (selectedIds: string[]) => {
  for (const id of selectedIds) {
    const shouldProceed = await confirm({
      title: `Process entity ${id}?`,
      description: 'This will sync records with external services.',
    });

    // If the user clicked "Cancel all", every subsequent loop iteration receives false immediately
    if (!shouldProceed) {
      console.log(`Aborted at ${id}`);
      break;
    }

    await syncItem(id);
  }
};

```

How can I expand this queue-based confirmation provider to support prompt dialogs that return a user-entered string instead of just a boolean?

To support both confirmation prompts (returning `boolean`) and text prompts (returning `string | null`), you can generalize the queue item into a discriminated union.

This setup introduces a `prompt()` method alongside `confirm()`, supports input validation rules, handles cancellation by returning `null`, and keeps the FIFO queue intact.

---

### 1. Updated `DialogContext.tsx`

```tsx
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
  ReactNode,
} from 'react';
import * as Dialog from '@radix-ui/react-dialog';

// Base options shared across confirm and prompt
interface BaseDialogOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
}

export interface ConfirmOptions extends BaseDialogOptions {
  onConfirm?: () => Promise<void> | void;
}

export interface PromptOptions extends BaseDialogOptions {
  placeholder?: string;
  defaultValue?: string;
  /** Return an error message string to fail validation, or null/undefined to pass */
  validate?: (value: string) => string | null | undefined;
  onConfirm?: (value: string) => Promise<void> | void;
}

// Discriminated union for queued requests
type QueuedRequest =
  | {
      id: string;
      type: 'confirm';
      options: ConfirmOptions;
      resolve: (value: boolean) => void;
    }
  | {
      id: string;
      type: 'prompt';
      options: PromptOptions;
      resolve: (value: string | null) => void;
    };

export interface DialogContextValue {
  confirm: (options?: ConfirmOptions) => Promise<boolean>;
  prompt: (options?: PromptOptions) => Promise<string | null>;
  cancelAll: () => void;
  queueLength: number;
}

const DialogContext = createContext<DialogContextValue | null>(null);

export const DialogProvider = ({ children }: { children: ReactNode }) => {
  const [queue, setQueue] = useState<QueuedRequest[]>([]);
  const [inputValue, setInputValue] = useState('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement>(null);
  const queueRef = useRef<QueuedRequest[]>([]);
  queueRef.current = queue;

  const currentRequest = queue[0] ?? null;

  // Sync input value and clear state when a new request reaches the head of the queue
  useEffect(() => {
    if (currentRequest && currentRequest.type === 'prompt') {
      setInputValue(currentRequest.options.defaultValue ?? '');
      setValidationError(null);
      // Autofocus input after opening animation
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [currentRequest?.id]);

  const confirm = useCallback((options?: ConfirmOptions): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      const newRequest: QueuedRequest = {
        id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
        type: 'confirm',
        options: options || {},
        resolve,
      };
      setQueue((prev) => [...prev, newRequest]);
    });
  }, []);

  const prompt = useCallback((options?: PromptOptions): Promise<string | null> => {
    return new Promise<string | null>((resolve) => {
      const newRequest: QueuedRequest = {
        id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
        type: 'prompt',
        options: options || {},
        resolve,
      };
      setQueue((prev) => [...prev, newRequest]);
    });
  }, []);

  const handleDismiss = useCallback(() => {
    if (isLoading || !currentRequest) return;

    if (currentRequest.type === 'confirm') {
      currentRequest.resolve(false);
    } else {
      currentRequest.resolve(null);
    }

    setIsLoading(false);
    setErrorMessage(null);
    setValidationError(null);
    setQueue((prev) => prev.slice(1));
  }, [isLoading, currentRequest]);

  const cancelAll = useCallback(() => {
    queueRef.current.forEach((req) => {
      if (req.type === 'confirm') {
        req.resolve(false);
      } else {
        req.resolve(null);
      }
    });

    setIsLoading(false);
    setErrorMessage(null);
    setValidationError(null);
    setQueue([]);
  }, []);

  const handleConfirmClick = async () => {
    if (!currentRequest) return;

    if (currentRequest.type === 'prompt') {
      const { validate, onConfirm } = currentRequest.options;

      // Validate input if validator provided
      if (validate) {
        const validationResult = validate(inputValue);
        if (validationResult) {
          setValidationError(validationResult);
          inputRef.current?.focus();
          return;
        }
      }

      if (onConfirm) {
        try {
          setIsLoading(true);
          setErrorMessage(null);
          await onConfirm(inputValue);
          currentRequest.resolve(inputValue);
          setIsLoading(false);
          setQueue((prev) => prev.slice(1));
        } catch (err) {
          setIsLoading(false);
          setErrorMessage(err instanceof Error ? err.message : 'Action failed.');
        }
      } else {
        currentRequest.resolve(inputValue);
        setQueue((prev) => prev.slice(1));
      }
    } else {
      // Confirm branch
      const { onConfirm } = currentRequest.options;
      if (onConfirm) {
        try {
          setIsLoading(true);
          setErrorMessage(null);
          await onConfirm();
          currentRequest.resolve(true);
          setIsLoading(false);
          setQueue((prev) => prev.slice(1));
        } catch (err) {
          setIsLoading(false);
          setErrorMessage(err instanceof Error ? err.message : 'Action failed.');
        }
      } else {
        currentRequest.resolve(true);
        setQueue((prev) => prev.slice(1));
      }
    }
  };

  const isDanger = (currentRequest?.options.variant ?? 'danger') === 'danger';

  return (
    <DialogContext.Provider
      value={{
        confirm,
        prompt,
        cancelAll,
        queueLength: queue.length,
      }}
    >
      {children}

      <Dialog.Root
        open={Boolean(currentRequest)}
        onOpenChange={(open) => {
          if (!open) handleDismiss();
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" />

          {currentRequest && (
            <Dialog.Content
              key={currentRequest.id}
              onEscapeKeyDown={(e) => isLoading && e.preventDefault()}
              onPointerDownOutside={(e) => isLoading && e.preventDefault()}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl border border-gray-100 transition-all focus:outline-none animate-in fade-in zoom-in-95 duration-200"
            >
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-lg font-semibold text-gray-900">
                  {currentRequest.options.title ||
                    (currentRequest.type === 'prompt' ? 'Please enter a value' : 'Are you sure?')}
                </Dialog.Title>

                {queue.length > 1 && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                    {queue.length} in queue
                  </span>
                )}
              </div>

              {currentRequest.options.description && (
                <Dialog.Description className="mt-2 text-sm text-gray-600">
                  {currentRequest.options.description}
                </Dialog.Description>
              )}

              {/* Prompt Text Input Form */}
              {currentRequest.type === 'prompt' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!isLoading) handleConfirmClick();
                  }}
                  className="mt-4"
                >
                  <input
                    ref={inputRef}
                    type="text"
                    disabled={isLoading}
                    value={inputValue}
                    onChange={(e) => {
                      setInputValue(e.target.value);
                      if (validationError) setValidationError(null);
                    }}
                    placeholder={currentRequest.options.placeholder}
                    className={`w-full rounded-md border px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                      validationError
                        ? 'border-red-400 focus:ring-red-400'
                        : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
                    }`}
                  />
                  {validationError && (
                    <p className="mt-1.5 text-xs text-red-600">{validationError}</p>
                  )}
                </form>
              )}

              {/* Network/Async Error Alert */}
              {errorMessage && (
                <div className="mt-3 rounded-md bg-red-50 p-2.5 text-xs text-red-700 border border-red-200">
                  {errorMessage}
                </div>
              )}

              <div className="mt-6 flex justify-between items-center">
                {queue.length > 1 ? (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={cancelAll}
                    className="text-xs text-gray-400 hover:text-gray-700 underline focus:outline-none disabled:opacity-50"
                  >
                    Cancel all ({queue.length})
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleDismiss}
                    className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    {currentRequest.options.cancelText || 'Cancel'}
                  </button>

                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleConfirmClick}
                    className={`inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 disabled:opacity-75 disabled:cursor-wait ${
                      isDanger
                        ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                        : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                    }`}
                  >
                    {isLoading && (
                      <svg
                        className="h-4 w-4 animate-spin text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle
                          className="opacity-25"
                          cx="12"
                          cy="12"
                          r="10"
                          stroke="currentColor"
                          strokeWidth="4"
                        />
                        <path
                          className="opacity-75"
                          fill="currentColor"
                          d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z"
                        />
                      </svg>
                    )}
                    {currentRequest.options.confirmText || 'Confirm'}
                  </button>
                </div>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </DialogContext.Provider>
  );
};

export const useDialog = () => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error('useDialog must be used within a DialogProvider');
  }
  return context;
};

```

---

### 2. Usage Examples

#### Pattern 1: Rename Folder / Item (Returning string or null)

Pressing `Enter` or clicking confirm returns the typed string; pressing `Esc`, clicking outside, or clicking cancel returns `null`.

```tsx
import React from 'react';
import { useDialog } from './DialogContext';

export const RenameButton = ({ currentName }: { currentName: string }) => {
  const { prompt } = useDialog();

  const handleRename = async () => {
    const newName = await prompt({
      title: 'Rename Project',
      description: 'Choose a distinct name for this project folder.',
      defaultValue: currentName,
      placeholder: 'e.g. Acme Redesign',
      confirmText: 'Rename',
      variant: 'primary',
      validate: (val) => {
        if (!val.trim()) return 'Name cannot be empty.';
        if (val.length < 3) return 'Name must be at least 3 characters.';
        return null;
      },
    });

    if (newName !== null) {
      console.log('Renamed to:', newName);
    }
  };

  return <button onClick={handleRename}>Rename</button>;
};

```

---

#### Pattern 2: Destructive Action with Phrase Match (e.g., Type "DELETE")

```tsx
export const DeleteRepoButton = ({ repoName }: { repoName: string }) => {
  const { prompt } = useDialog();

  const handleDelete = async () => {
    const input = await prompt({
      title: 'Delete Repository',
      description: `This action cannot be undone. Please type "${repoName}" to confirm.`,
      confirmText: 'Delete Permanently',
      variant: 'danger',
      validate: (val) => (val !== repoName ? `Input must match "${repoName}" exactly.` : null),
      onConfirm: async (val) => {
        await fetch(`/api/repos/${val}`, { method: 'DELETE' });
      },
    });

    if (input !== null) {
      console.log('Repository deleted');
    }
  };

  return <button onClick={handleDelete}>Delete Repo</button>;
};

```

---

#### Pattern 3: Interleaving Confirmations and Prompts

Because both types share the unified FIFO queue, they can be chained seamlessly:

```tsx
const { confirm, prompt } = useDialog();

const handleDuplicateWorkflow = async () => {
  // 1. First queued dialog (confirm)
  const agreed = await confirm({
    title: 'Duplicate environment?',
    description: 'This will spawn cloned cloud resources.',
    confirmText: 'Proceed',
    variant: 'primary',
  });

  if (!agreed) return;

  // 2. Second queued dialog (prompt)
  const envName = await prompt({
    title: 'New Environment Suffix',
    placeholder: 'staging-2',
    validate: (v) => (!v ? 'Required' : null),
  });

  if (envName) {
    console.log('Creating env with suffix:', envName);
  }
};

```

How can I expand the PromptOptions interface to support password inputs, number pickers, or select options instead of just text?

To expand the prompt system to support multiple input types while keeping end-to-end type safety, you can model `PromptOptions` as a **discriminated union keyed by `inputType**`.

This allows TypeScript to enforce type-specific configurations (such as `min`/`max` for numbers, and `options` for dropdowns) while giving `prompt()` the ability to return the exact corresponding primitive (`string`, `number`, or `null`).

---

### 1. Updated Type Definitions

Add union variants for `text`, `password`, `number`, and `select`:

```tsx
import { ReactNode } from 'react';

interface BasePromptOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
}

export interface TextPromptOptions extends BasePromptOptions {
  inputType?: 'text' | 'password';
  placeholder?: string;
  defaultValue?: string;
  validate?: (value: string) => string | null | undefined;
  onConfirm?: (value: string) => Promise<void> | void;
}

export interface NumberPromptOptions extends BasePromptOptions {
  inputType: 'number';
  placeholder?: string;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  validate?: (value: number) => string | null | undefined;
  onConfirm?: (value: number) => Promise<void> | void;
}

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}

export interface SelectPromptOptions<T extends string = string> extends BasePromptOptions {
  inputType: 'select';
  options: SelectOption<T>[];
  defaultValue?: T;
  validate?: (value: T) => string | null | undefined;
  onConfirm?: (value: T) => Promise<void> | void;
}

export type PromptOptions =
  | TextPromptOptions
  | NumberPromptOptions
  | SelectPromptOptions;

```

---

### 2. Provider Implementation (`DialogContext.tsx`)

Here is how the provider handles rendering dynamic controls and resolving the matching value:

```tsx
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
  ReactNode,
} from 'react';
import * as Dialog from '@radix-ui/react-dialog';

// Overloaded prompt signature for precise return types
export interface DialogContextValue {
  confirm: (options?: BasePromptOptions & { onConfirm?: () => Promise<void> | void }) => Promise<boolean>;
  prompt(options: NumberPromptOptions): Promise<number | null>;
  prompt<T extends string>(options: SelectPromptOptions<T>): Promise<T | null>;
  prompt(options?: TextPromptOptions): Promise<string | null>;
  cancelAll: () => void;
  queueLength: number;
}

type QueuedRequest =
  | {
      id: string;
      type: 'confirm';
      options: BasePromptOptions & { onConfirm?: () => Promise<void> | void };
      resolve: (value: boolean) => void;
    }
  | {
      id: string;
      type: 'prompt';
      options: PromptOptions;
      resolve: (value: any) => void;
    };

const DialogContext = createContext<DialogContextValue | null>(null);

export const DialogProvider = ({ children }: { children: ReactNode }) => {
  const [queue, setQueue] = useState<QueuedRequest[]>([]);
  const [currentValue, setCurrentValue] = useState<any>('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null);
  const queueRef = useRef<QueuedRequest[]>([]);
  queueRef.current = queue;

  const currentRequest = queue[0] ?? null;

  // Initialize form value whenever a new request reaches the head of the queue
  useEffect(() => {
    if (currentRequest && currentRequest.type === 'prompt') {
      const opts = currentRequest.options;
      if (opts.inputType === 'select') {
        setCurrentValue(opts.defaultValue ?? opts.options[0]?.value ?? '');
      } else if (opts.inputType === 'number') {
        setCurrentValue(opts.defaultValue ?? '');
      } else {
        setCurrentValue(opts.defaultValue ?? '');
      }

      setValidationError(null);
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [currentRequest?.id]);

  const confirm = useCallback((opts?: any): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      setQueue((prev) => [
        ...prev,
        {
          id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
          type: 'confirm',
          options: opts || {},
          resolve,
        },
      ]);
    });
  }, []);

  const prompt = useCallback((opts?: PromptOptions): Promise<any> => {
    return new Promise<any>((resolve) => {
      setQueue((prev) => [
        ...prev,
        {
          id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
          type: 'prompt',
          options: opts || { inputType: 'text' },
          resolve,
        },
      ]);
    });
  }, []);

  const handleDismiss = useCallback(() => {
    if (isLoading || !currentRequest) return;

    if (currentRequest.type === 'confirm') {
      currentRequest.resolve(false);
    } else {
      currentRequest.resolve(null);
    }

    setIsLoading(false);
    setErrorMessage(null);
    setValidationError(null);
    setQueue((prev) => prev.slice(1));
  }, [isLoading, currentRequest]);

  const cancelAll = useCallback(() => {
    queueRef.current.forEach((req) => {
      req.resolve(req.type === 'confirm' ? false : null);
    });
    setIsLoading(false);
    setErrorMessage(null);
    setValidationError(null);
    setQueue([]);
  }, []);

  const handleConfirmClick = async () => {
    if (!currentRequest) return;

    if (currentRequest.type === 'prompt') {
      const opts = currentRequest.options;
      let finalVal: any = currentValue;

      // Type normalization for numbers
      if (opts.inputType === 'number') {
        if (currentValue === '' || isNaN(Number(currentValue))) {
          setValidationError('Please enter a valid number.');
          return;
        }
        finalVal = Number(currentValue);
      }

      // Execute custom validation
      if (opts.validate) {
        const err = (opts.validate as any)(finalVal);
        if (err) {
          setValidationError(err);
          inputRef.current?.focus();
          return;
        }
      }

      if (opts.onConfirm) {
        try {
          setIsLoading(true);
          setErrorMessage(null);
          await (opts.onConfirm as any)(finalVal);
          currentRequest.resolve(finalVal);
          setIsLoading(false);
          setQueue((prev) => prev.slice(1));
        } catch (err) {
          setIsLoading(false);
          setErrorMessage(err instanceof Error ? err.message : 'Action failed.');
        }
      } else {
        currentRequest.resolve(finalVal);
        setQueue((prev) => prev.slice(1));
      }
    } else {
      // Standard confirm logic
      if (currentRequest.options.onConfirm) {
        try {
          setIsLoading(true);
          setErrorMessage(null);
          await currentRequest.options.onConfirm();
          currentRequest.resolve(true);
          setIsLoading(false);
          setQueue((prev) => prev.slice(1));
        } catch (err) {
          setIsLoading(false);
          setErrorMessage(err instanceof Error ? err.message : 'Action failed.');
        }
      } else {
        currentRequest.resolve(true);
        setQueue((prev) => prev.slice(1));
      }
    }
  };

  const isDanger = (currentRequest?.options.variant ?? 'danger') === 'danger';

  return (
    <DialogContext.Provider
      value={{
        confirm,
        prompt: prompt as DialogContextValue['prompt'],
        cancelAll,
        queueLength: queue.length,
      }}
    >
      {children}

      <Dialog.Root
        open={Boolean(currentRequest)}
        onOpenChange={(open) => {
          if (!open) handleDismiss();
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" />

          {currentRequest && (
            <Dialog.Content
              key={currentRequest.id}
              onEscapeKeyDown={(e) => isLoading && e.preventDefault()}
              onPointerDownOutside={(e) => isLoading && e.preventDefault()}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 rounded-lg bg-white p-6 shadow-xl border border-gray-100 transition-all focus:outline-none animate-in fade-in zoom-in-95 duration-200"
            >
              <div className="flex items-center justify-between">
                <Dialog.Title className="text-lg font-semibold text-gray-900">
                  {currentRequest.options.title || 'Please input a value'}
                </Dialog.Title>
                {queue.length > 1 && (
                  <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                    {queue.length} in queue
                  </span>
                )}
              </div>

              {currentRequest.options.description && (
                <Dialog.Description className="mt-2 text-sm text-gray-600">
                  {currentRequest.options.description}
                </Dialog.Description>
              )}

              {/* Dynamic Input Control Form */}
              {currentRequest.type === 'prompt' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!isLoading) handleConfirmClick();
                  }}
                  className="mt-4"
                >
                  {currentRequest.options.inputType === 'select' ? (
                    <select
                      ref={inputRef as React.RefObject<HTMLSelectElement>}
                      disabled={isLoading}
                      value={currentValue}
                      onChange={(e) => {
                        setCurrentValue(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {currentRequest.options.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      ref={inputRef as React.RefObject<HTMLInputElement>}
                      type={currentRequest.options.inputType || 'text'}
                      min={currentRequest.options.inputType === 'number' ? currentRequest.options.min : undefined}
                      max={currentRequest.options.inputType === 'number' ? currentRequest.options.max : undefined}
                      step={currentRequest.options.inputType === 'number' ? currentRequest.options.step : undefined}
                      disabled={isLoading}
                      value={currentValue}
                      onChange={(e) => {
                        setCurrentValue(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      placeholder={currentRequest.options.placeholder}
                      className={`w-full rounded-md border px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                        validationError
                          ? 'border-red-400 focus:ring-red-400'
                          : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
                      }`}
                    />
                  )}

                  {validationError && (
                    <p className="mt-1.5 text-xs text-red-600">{validationError}</p>
                  )}
                </form>
              )}

              {errorMessage && (
                <div className="mt-3 rounded-md bg-red-50 p-2.5 text-xs text-red-700 border border-red-200">
                  {errorMessage}
                </div>
              )}

              <div className="mt-6 flex justify-between items-center">
                {queue.length > 1 ? (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={cancelAll}
                    className="text-xs text-gray-400 hover:text-gray-700 underline focus:outline-none disabled:opacity-50"
                  >
                    Cancel all ({queue.length})
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleDismiss}
                    className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50"
                  >
                    {currentRequest.options.cancelText || 'Cancel'}
                  </button>

                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleConfirmClick}
                    className={`inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                      isDanger
                        ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                        : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                    }`}
                  >
                    {isLoading && (
                      <svg
                        className="h-4 w-4 animate-spin text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                    )}
                    {currentRequest.options.confirmText || 'Confirm'}
                  </button>
                </div>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </DialogContext.Provider>
  );
};

export const useDialog = () => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error('useDialog must be used within a DialogProvider');
  }
  return context;
};

```

---

### 3. Usage Examples

Because of TypeScript function overloads, `prompt(...)` infers the return type directly from `inputType`.

#### Password Prompt (`string | null`)

```tsx
const password = await prompt({
  inputType: 'password',
  title: 'Confirm sudo password',
  placeholder: 'Enter account password',
  validate: (val) => (!val ? 'Password is required' : null),
});

if (password !== null) {
  // password is typed as string
  await authenticateAdmin(password);
}

```

#### Number Picker (`number | null`)

```tsx
const seatCount = await prompt({
  inputType: 'number',
  title: 'Allocate Additional Seats',
  defaultValue: 5,
  min: 1,
  max: 100,
  step: 1,
  validate: (val) => (val > 50 ? 'Maximum 50 seats allowed per batch.' : null),
});

if (seatCount !== null) {
  // seatCount is typed as number
  await updateSubscriptionSeats(seatCount);
}

```

#### Select Dropdown (`T | null`)

```tsx
type Role = 'viewer' | 'editor' | 'admin';

const role = await prompt({
  inputType: 'select',
  title: 'Select Role',
  defaultValue: 'viewer',
  options: [
    { label: 'Viewer (Read-only)', value: 'viewer' },
    { label: 'Editor (Read & Write)', value: 'editor' },
    { label: 'Admin (Full Access)', value: 'admin' },
  ],
});

if (role !== null) {
  // role is typed as 'viewer' | 'editor' | 'admin'
  await assignMemberRole(memberId, role);
}

```

How can I add an optional auto-dismiss countdown timer to each queued dialog in the DialogProvider?

To add an optional auto-dismiss timer, you can add an `autoDismissTimeout` (in seconds) property to the dialog options and run a countdown timer on the currently active dialog.

Key considerations for a smooth implementation:

1. **Pause on Interaction / Hover:** The user shouldn't have the dialog disappear while reading or typing. Pausing the countdown on hover or focus prevents frustrating dismissals.
2. **Visual Progress Indicator:** A shrinking progress bar and a visible seconds readout give clear feedback.
3. **Queue Awareness:** The timer must only start when the request reaches the **head** of the queue (`queue[0]`), not when it is originally scheduled.
4. **Clean Teardown:** Changing dialogs or dismissing manually must clear the active interval immediately to avoid stale closures.

---

### 1. Updated Type Definitions

Add `autoDismissTimeout` and `autoDismissAction` to `BaseDialogOptions`:

```tsx
interface BaseDialogOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
  /** Time in seconds before auto-dismissing (e.g., 10 for 10s) */
  autoDismissTimeout?: number;
  /** Whether timeout resolves with confirm or dismiss. Defaults to 'cancel'. */
  autoDismissAction?: 'confirm' | 'cancel';
}

```

---

### 2. Provider Implementation (`DialogContext.tsx`)

Here is the complete implementation with a pause-on-hover countdown, progress bar, and queue handling:

```tsx
import React, {
  createContext,
  useContext,
  useState,
  useCallback,
  useRef,
  useEffect,
  ReactNode,
} from 'react';
import * as Dialog from '@radix-ui/react-dialog';

interface BaseDialogOptions {
  title?: string;
  description?: string;
  confirmText?: string;
  cancelText?: string;
  variant?: 'danger' | 'primary';
  /** Timeout in seconds */
  autoDismissTimeout?: number;
  /** Action executed on timeout (defaults to 'cancel') */
  autoDismissAction?: 'confirm' | 'cancel';
}

export interface TextPromptOptions extends BaseDialogOptions {
  inputType?: 'text' | 'password';
  placeholder?: string;
  defaultValue?: string;
  validate?: (value: string) => string | null | undefined;
  onConfirm?: (value: string) => Promise<void> | void;
}

export interface NumberPromptOptions extends BaseDialogOptions {
  inputType: 'number';
  placeholder?: string;
  defaultValue?: number;
  min?: number;
  max?: number;
  step?: number;
  validate?: (value: number) => string | null | undefined;
  onConfirm?: (value: number) => Promise<void> | void;
}

export interface SelectOption<T extends string = string> {
  label: string;
  value: T;
}

export interface SelectPromptOptions<T extends string = string> extends BaseDialogOptions {
  inputType: 'select';
  options: SelectOption<T>[];
  defaultValue?: T;
  validate?: (value: T) => string | null | undefined;
  onConfirm?: (value: T) => Promise<void> | void;
}

export type PromptOptions =
  | TextPromptOptions
  | NumberPromptOptions
  | SelectPromptOptions;

export interface DialogContextValue {
  confirm: (options?: BaseDialogOptions & { onConfirm?: () => Promise<void> | void }) => Promise<boolean>;
  prompt(options: NumberPromptOptions): Promise<number | null>;
  prompt<T extends string>(options: SelectPromptOptions<T>): Promise<T | null>;
  prompt(options?: TextPromptOptions): Promise<string | null>;
  cancelAll: () => void;
  queueLength: number;
}

type QueuedRequest =
  | {
      id: string;
      type: 'confirm';
      options: BaseDialogOptions & { onConfirm?: () => Promise<void> | void };
      resolve: (value: boolean) => void;
    }
  | {
      id: string;
      type: 'prompt';
      options: PromptOptions;
      resolve: (value: any) => void;
    };

const DialogContext = createContext<DialogContextValue | null>(null);

export const DialogProvider = ({ children }: { children: ReactNode }) => {
  const [queue, setQueue] = useState<QueuedRequest[]>([]);
  const [currentValue, setCurrentValue] = useState<any>('');
  const [validationError, setValidationError] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);

  // Timer states
  const [secondsRemaining, setSecondsRemaining] = useState<number | null>(null);
  const [isTimerPaused, setIsTimerPaused] = useState(false);

  const inputRef = useRef<HTMLInputElement | HTMLSelectElement>(null);
  const queueRef = useRef<QueuedRequest[]>([]);
  queueRef.current = queue;

  const currentRequest = queue[0] ?? null;

  // Initialize input values per active request
  useEffect(() => {
    if (currentRequest && currentRequest.type === 'prompt') {
      const opts = currentRequest.options;
      if (opts.inputType === 'select') {
        setCurrentValue(opts.defaultValue ?? opts.options[0]?.value ?? '');
      } else {
        setCurrentValue(opts.defaultValue ?? '');
      }
      setValidationError(null);
      const timer = setTimeout(() => inputRef.current?.focus(), 50);
      return () => clearTimeout(timer);
    }
  }, [currentRequest?.id]);

  const confirm = useCallback((opts?: any): Promise<boolean> => {
    return new Promise<boolean>((resolve) => {
      setQueue((prev) => [
        ...prev,
        {
          id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
          type: 'confirm',
          options: opts || {},
          resolve,
        },
      ]);
    });
  }, []);

  const prompt = useCallback((opts?: PromptOptions): Promise<any> => {
    return new Promise<any>((resolve) => {
      setQueue((prev) => [
        ...prev,
        {
          id: crypto.randomUUID?.() ?? `${Date.now()}-${Math.random()}`,
          type: 'prompt',
          options: opts || { inputType: 'text' },
          resolve,
        },
      ]);
    });
  }, []);

  const handleDismiss = useCallback(() => {
    if (isLoading || !currentRequest) return;

    if (currentRequest.type === 'confirm') {
      currentRequest.resolve(false);
    } else {
      currentRequest.resolve(null);
    }

    setIsLoading(false);
    setErrorMessage(null);
    setValidationError(null);
    setSecondsRemaining(null);
    setIsTimerPaused(false);
    setQueue((prev) => prev.slice(1));
  }, [isLoading, currentRequest]);

  const cancelAll = useCallback(() => {
    queueRef.current.forEach((req) => {
      req.resolve(req.type === 'confirm' ? false : null);
    });
    setIsLoading(false);
    setErrorMessage(null);
    setValidationError(null);
    setSecondsRemaining(null);
    setIsTimerPaused(false);
    setQueue([]);
  }, []);

  const handleConfirmClick = useCallback(async () => {
    if (!currentRequest) return;

    if (currentRequest.type === 'prompt') {
      const opts = currentRequest.options;
      let finalVal: any = currentValue;

      if (opts.inputType === 'number') {
        if (currentValue === '' || isNaN(Number(currentValue))) {
          setValidationError('Please enter a valid number.');
          return;
        }
        finalVal = Number(currentValue);
      }

      if (opts.validate) {
        const err = (opts.validate as any)(finalVal);
        if (err) {
          setValidationError(err);
          inputRef.current?.focus();
          return;
        }
      }

      if (opts.onConfirm) {
        try {
          setIsLoading(true);
          setErrorMessage(null);
          await (opts.onConfirm as any)(finalVal);
          currentRequest.resolve(finalVal);
          setIsLoading(false);
          setSecondsRemaining(null);
          setQueue((prev) => prev.slice(1));
        } catch (err) {
          setIsLoading(false);
          setErrorMessage(err instanceof Error ? err.message : 'Action failed.');
        }
      } else {
        currentRequest.resolve(finalVal);
        setSecondsRemaining(null);
        setQueue((prev) => prev.slice(1));
      }
    } else {
      if (currentRequest.options.onConfirm) {
        try {
          setIsLoading(true);
          setErrorMessage(null);
          await currentRequest.options.onConfirm();
          currentRequest.resolve(true);
          setIsLoading(false);
          setSecondsRemaining(null);
          setQueue((prev) => prev.slice(1));
        } catch (err) {
          setIsLoading(false);
          setErrorMessage(err instanceof Error ? err.message : 'Action failed.');
        }
      } else {
        currentRequest.resolve(true);
        setSecondsRemaining(null);
        setQueue((prev) => prev.slice(1));
      }
    }
  }, [currentRequest, currentValue]);

  // Countdown timer effect
  useEffect(() => {
    const totalDuration = currentRequest?.options.autoDismissTimeout;

    if (!currentRequest || !totalDuration || totalDuration <= 0) {
      setSecondsRemaining(null);
      return;
    }

    setSecondsRemaining(totalDuration);
    setIsTimerPaused(false);

    const interval = setInterval(() => {
      setSecondsRemaining((prev) => {
        if (prev === null) return null;
        if (isTimerPaused || isLoading) return prev; // Freeze when paused or busy

        if (prev <= 1) {
          clearInterval(interval);
          const action = currentRequest.options.autoDismissAction ?? 'cancel';
          if (action === 'confirm') {
            handleConfirmClick();
          } else {
            handleDismiss();
          }
          return 0;
        }

        return prev - 1;
      });
    }, 1000);

    return () => clearInterval(interval);
  }, [currentRequest?.id, isTimerPaused, isLoading, handleDismiss, handleConfirmClick]);

  const isDanger = (currentRequest?.options.variant ?? 'danger') === 'danger';
  const totalTimeout = currentRequest?.options.autoDismissTimeout;
  const progressPercent =
    totalTimeout && secondsRemaining !== null
      ? (secondsRemaining / totalTimeout) * 100
      : 0;

  return (
    <DialogContext.Provider
      value={{
        confirm,
        prompt: prompt as DialogContextValue['prompt'],
        cancelAll,
        queueLength: queue.length,
      }}
    >
      {children}

      <Dialog.Root
        open={Boolean(currentRequest)}
        onOpenChange={(open) => {
          if (!open) handleDismiss();
        }}
      >
        <Dialog.Portal>
          <Dialog.Overlay className="fixed inset-0 z-50 bg-black/50 backdrop-blur-sm transition-opacity animate-in fade-in duration-200" />

          {currentRequest && (
            <Dialog.Content
              key={currentRequest.id}
              onEscapeKeyDown={(e) => isLoading && e.preventDefault()}
              onPointerDownOutside={(e) => isLoading && e.preventDefault()}
              // Pause timer while user hovers or focuses inside dialog
              onMouseEnter={() => setIsTimerPaused(true)}
              onMouseLeave={() => setIsTimerPaused(false)}
              onFocus={() => setIsTimerPaused(true)}
              onBlur={() => setIsTimerPaused(false)}
              className="fixed left-1/2 top-1/2 z-50 w-full max-w-md -translate-x-1/2 -translate-y-1/2 overflow-hidden rounded-lg bg-white p-6 shadow-xl border border-gray-100 transition-all focus:outline-none animate-in fade-in zoom-in-95 duration-200"
            >
              {/* Auto-dismiss progress bar */}
              {secondsRemaining !== null && (
                <div className="absolute top-0 left-0 right-0 h-1 bg-gray-100">
                  <div
                    className={`h-full transition-all duration-1000 linear ${
                      isDanger ? 'bg-red-500' : 'bg-indigo-600'
                    }`}
                    style={{ width: `${progressPercent}%` }}
                  />
                </div>
              )}

              <div className="flex items-center justify-between">
                <Dialog.Title className="text-lg font-semibold text-gray-900">
                  {currentRequest.options.title || 'Please review'}
                </Dialog.Title>

                <div className="flex items-center gap-2">
                  {/* Countdown display */}
                  {secondsRemaining !== null && (
                    <span
                      title={isTimerPaused ? 'Timer paused' : undefined}
                      className={`text-xs font-mono font-medium px-1.5 py-0.5 rounded ${
                        isTimerPaused
                          ? 'bg-amber-50 text-amber-700 border border-amber-200'
                          : 'bg-gray-100 text-gray-600'
                      }`}
                    >
                      {secondsRemaining}s {isTimerPaused ? '(paused)' : ''}
                    </span>
                  )}

                  {queue.length > 1 && (
                    <span className="rounded-full bg-gray-100 px-2 py-0.5 text-xs font-medium text-gray-600">
                      {queue.length} in queue
                    </span>
                  )}
                </div>
              </div>

              {currentRequest.options.description && (
                <Dialog.Description className="mt-2 text-sm text-gray-600">
                  {currentRequest.options.description}
                </Dialog.Description>
              )}

              {/* Input section for prompt types */}
              {currentRequest.type === 'prompt' && (
                <form
                  onSubmit={(e) => {
                    e.preventDefault();
                    if (!isLoading) handleConfirmClick();
                  }}
                  className="mt-4"
                >
                  {currentRequest.options.inputType === 'select' ? (
                    <select
                      ref={inputRef as React.RefObject<HTMLSelectElement>}
                      disabled={isLoading}
                      value={currentValue}
                      onChange={(e) => {
                        setCurrentValue(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      className="w-full rounded-md border border-gray-300 bg-white px-3 py-2 text-sm text-gray-900 focus:border-indigo-500 focus:outline-none focus:ring-2 focus:ring-indigo-500"
                    >
                      {currentRequest.options.options.map((opt) => (
                        <option key={opt.value} value={opt.value}>
                          {opt.label}
                        </option>
                      ))}
                    </select>
                  ) : (
                    <input
                      ref={inputRef as React.RefObject<HTMLInputElement>}
                      type={currentRequest.options.inputType || 'text'}
                      min={currentRequest.options.inputType === 'number' ? currentRequest.options.min : undefined}
                      max={currentRequest.options.inputType === 'number' ? currentRequest.options.max : undefined}
                      step={currentRequest.options.inputType === 'number' ? currentRequest.options.step : undefined}
                      disabled={isLoading}
                      value={currentValue}
                      onChange={(e) => {
                        setCurrentValue(e.target.value);
                        if (validationError) setValidationError(null);
                      }}
                      placeholder={currentRequest.options.placeholder}
                      className={`w-full rounded-md border px-3 py-2 text-sm text-gray-900 placeholder-gray-400 focus:outline-none focus:ring-2 ${
                        validationError
                          ? 'border-red-400 focus:ring-red-400'
                          : 'border-gray-300 focus:border-indigo-500 focus:ring-indigo-500'
                      }`}
                    />
                  )}

                  {validationError && (
                    <p className="mt-1.5 text-xs text-red-600">{validationError}</p>
                  )}
                </form>
              )}

              {errorMessage && (
                <div className="mt-3 rounded-md bg-red-50 p-2.5 text-xs text-red-700 border border-red-200">
                  {errorMessage}
                </div>
              )}

              <div className="mt-6 flex justify-between items-center">
                {queue.length > 1 ? (
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={cancelAll}
                    className="text-xs text-gray-400 hover:text-gray-700 underline focus:outline-none disabled:opacity-50"
                  >
                    Cancel all ({queue.length})
                  </button>
                ) : (
                  <div />
                )}

                <div className="flex gap-3">
                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleDismiss}
                    className="rounded-md border border-gray-300 bg-white px-3.5 py-2 text-sm font-medium text-gray-700 hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-gray-400 focus:ring-offset-2 disabled:opacity-50"
                  >
                    {currentRequest.options.cancelText || 'Cancel'}
                  </button>

                  <button
                    type="button"
                    disabled={isLoading}
                    onClick={handleConfirmClick}
                    className={`inline-flex items-center justify-center gap-2 rounded-md px-3.5 py-2 text-sm font-medium text-white focus:outline-none focus:ring-2 focus:ring-offset-2 ${
                      isDanger
                        ? 'bg-red-600 hover:bg-red-700 focus:ring-red-500'
                        : 'bg-indigo-600 hover:bg-indigo-700 focus:ring-indigo-500'
                    }`}
                  >
                    {isLoading && (
                      <svg
                        className="h-4 w-4 animate-spin text-white"
                        xmlns="http://www.w3.org/2000/svg"
                        fill="none"
                        viewBox="0 0 24 24"
                      >
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8v4a4 4 0 00-4 4H4z" />
                      </svg>
                    )}
                    {currentRequest.options.confirmText || 'Confirm'}
                  </button>
                </div>
              </div>
            </Dialog.Content>
          )}
        </Dialog.Portal>
      </Dialog.Root>
    </DialogContext.Provider>
  );
};

export const useDialog = () => {
  const context = useContext(DialogContext);
  if (!context) {
    throw new Error('useDialog must be used within a DialogProvider');
  }
  return context;
};

```

---

### 3. Usage Examples

#### Auto-Cancel on Timeout (Default Safe Behavior)

Useful for session warnings or security confirmations where inaction should cancel:

```tsx
const isConfirmed = await confirm({
  title: 'Session about to expire',
  description: 'You will be logged out unless you choose to stay.',
  confirmText: 'Stay signed in',
  cancelText: 'Log out now',
  autoDismissTimeout: 15, // Dismisses after 15s
  autoDismissAction: 'cancel', // Resolves false on timeout
});

if (!isConfirmed) {
  logout();
}

```

#### Auto-Confirm on Timeout (Opt-out Prompts)

Useful for non-destructive, default-approved system updates:

```tsx
const proceed = await confirm({
  title: 'Auto-saving changed files',
  description: 'Unsaved edits will automatically sync in 10 seconds.',
  confirmText: 'Save Now',
  cancelText: 'Pause Sync',
  autoDismissTimeout: 10,
  autoDismissAction: 'confirm', // Resolves true on timeout
});

if (proceed) {
  syncWorkspace();
}

```
