# Option 1: Flush on Unmount Inside useUndoDelete (Recommended Default)

### Option 1: Flush on Unmount Inside `useUndoDelete` (Recommended Default)

In `useUndoDelete.js`, add a `flushOnUnmount` option (defaulting to `true`). When the list page unmounts because the user clicked a `<Link>` to `/settings` or `/profile`, `flushAll()` fires `onFlush` immediately before clearing timers.

```javascript
export function useUndoDelete({
  delayMs = 4000,
  onCommit,
  onUndo,
  onError,
  onFlush,
  flushOnUnmount = true,
  maxToasts = 5,
}) {
  // ...existing state & refs...

  useEffect(() => {
    const handleVisibilityChange = () => {
      if (document.visibilityState === "hidden") {
        flushAll();
      }
    };

    const handlePageHide = () => {
      flushAll();
    };

    document.addEventListener("visibilitychange", handleVisibilityChange);
    window.addEventListener("pagehide", handlePageHide);

    const pendingMap = pendingDeletesRef.current;
    return () => {
      document.removeEventListener("visibilitychange", handleVisibilityChange);
      window.removeEventListener("pagehide", handlePageHide);

      if (flushOnUnmount) {
        // Fires onFlush once per pending item and clears the Map + timers
        flushAll();
      } else {
        pendingMap.forEach(({ timeoutId }) => {
          if (timeoutId) clearTimeout(timeoutId);
        });
        pendingMap.clear();
      }
    };
  }, [flushAll, flushOnUnmount]);

  // ...rest of hook...
}

```

**StrictMode note:** In React 18/19 development StrictMode, React intentionally runs `mount → unmount → remount` to surface impure effects. In dev, `flushOnUnmount` will only trigger if there is *already* a pending delete in `pendingDeletesRef` during that double-invoke (unlikely on initial mount, since the Map starts empty). In production builds, effects don't double-invoke.

---

