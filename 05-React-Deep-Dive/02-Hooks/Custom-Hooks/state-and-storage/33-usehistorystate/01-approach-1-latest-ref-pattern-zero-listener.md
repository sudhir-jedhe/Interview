# Approach 1: Latest-Ref Pattern (Zero Listener Re-attachments)

### Approach 1: Latest-Ref Pattern (Zero Listener Re-attachments)

Storing `undo`, `redo`, `canUndo`, and `canRedo` inside a single `ref` updated on render allows `useEffect` to register the `keydown` listener **once** on mount while always invoking the latest callbacks:

```js
import { useEffect, useRef } from "react";
import { useHistoryState } from "@uidotdev/usehooks"; // or './useHistoryState'

export function useHistoryShortcuts({
  undo,
  redo,
  canUndo,
  canRedo,
  enabled = true,
  ignoreInputs = true,
}) {
  // Always points to the latest closures without re-subscribing the DOM listener
  const latestRef = useRef({ undo, redo, canUndo, canRedo, ignoreInputs });
  latestRef.current = { undo, redo, canUndo, canRedo, ignoreInputs };

  useEffect(() => {
    if (!enabled || typeof window === "undefined") return;

    const handleKeyDown = (event) => {
      const { undo, redo, canUndo, canRedo, ignoreInputs } = latestRef.current;

      // Let native browser undo/redo work inside text fields unless opted out
      if (ignoreInputs) {
        const target = event.target;
        const isEditable =
          target instanceof HTMLElement &&
          (target.tagName === "INPUT" ||
            target.tagName === "TEXTAREA" ||
            target.tagName === "SELECT" ||
            target.isContentEditable);

        if (isEditable) return;
      }

      const isMod = event.metaKey || event.ctrlKey;
      if (!isMod || event.altKey) return;

      const key = event.key.toLowerCase();

      // Undo: Ctrl+Z or Cmd+Z (without Shift)
      if (key === "z" && !event.shiftKey) {
        if (!canUndo) return;
        event.preventDefault();
        undo();
        return;
      }

      // Redo: Ctrl+Shift+Z, Cmd+Shift+Z, or Ctrl+Y (Windows/Linux convention)
      const isShiftZ = key === "z" && event.shiftKey;
      const isCtrlY = key === "y" && event.ctrlKey && !event.metaKey;

      if (isShiftZ || isCtrlY) {
        if (!canRedo) return;
        event.preventDefault();
        redo();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [enabled]);
}
```
