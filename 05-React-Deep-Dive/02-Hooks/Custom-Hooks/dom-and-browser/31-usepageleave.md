# Implementation (Modern useEffectEvent — React 19.2+)

`usePageLeave` is a custom React hook that invokes a callback function whenever the user's cursor exits the browser viewport (exit intent)—commonly used to trigger exit-intent modals, save draft progress, or pause active media/timers. It listens to `mouseout` (and optionally `mouseleave`) on `document` and verifies that `event.relatedTarget` is `null` (or outside `document.documentElement`) so internal hover transitions between child DOM elements do not trigger false positives.

### Implementation (Modern `useEffectEvent` — React 19.2+)

Using `useEffectEvent` keeps the `document` event listener subscribed once on mount while ensuring `cb` always reads fresh props and state without re-attaching listeners on every render:

```javascript
import { useEffect, useEffectEvent } from "react";

export function usePageLeave(cb) {
  const onPageLeave = useEffectEvent(cb);

  useEffect(() => {
    if (typeof document === "undefined") return;

    const handleMouseOut = (event) => {
      // `relatedTarget` (or `toElement` in legacy browsers) is null when the pointer
      // exits the browser window entirely rather than moving onto another DOM element
      const to = event.relatedTarget || event.toElement;
      if (!to || to.nodeName === "HTML") {
        onPageLeave(event);
      }
    };

    document.addEventListener("mouseout", handleMouseOut);
    return () => {
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);
}
```

### Standard React 18+ Alternative (Using `useRef`)

For React 18 codebases where `useEffectEvent` is unavailable, storing `cb` in a `useRef` achieves identical listener stability and fresh closure access:

```javascript
import { useEffect, useRef } from "react";

export function usePageLeave(cb) {
  const cbRef = useRef(cb);
  cbRef.current = cb;

  useEffect(() => {
    if (typeof document === "undefined") return;

    const handleMouseOut = (event) => {
      const to = event.relatedTarget || event.toElement;
      if (!to || to.nodeName === "HTML") {
        cbRef.current?.(event);
      }
    };

    document.addEventListener("mouseout", handleMouseOut);
    return () => {
      document.removeEventListener("mouseout", handleMouseOut);
    };
  }, []);
}
```

### Usage Example: One-Time Exit-Intent Offer Modal

Combining `usePageLeave` with a dismissal guard ensures an exit-intent prompt appears at most once per session without annoying returning visitors:

```js
import { useState } from "react";
import { usePageLeave } from "./usePageLeave";

function ExitIntentOffer() {
  const [showOffer, setShowOffer] = useState(false);
  const [hasTriggered, setHasTriggered] = useState(false);

  usePageLeave((event) => {
    // Only trigger when cursor exits through the top edge (toward address bar / tabs)
    // and only once per page visit
    if (!hasTriggered && event.clientY <= 0) {
      setShowOffer(true);
      setHasTriggered(true);
    }
  });

  if (!showOffer) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          maxWidth: 400,
        }}
      >
        <h3>Before you go!</h3>
        <p>
          Save your progress or claim 15% off your order before closing the tab.
        </p>
        <button type="button" onClick={() => setShowOffer(false)}>
          Continue Reading
        </button>
      </div>
    </div>
  );
}
```

### Key Caveats & Browser Realities

- **Desktop cursor only:** `mouseout` / `mouseleave` only fire on pointer devices (mouse/trackpad). Mobile and tablet browsers do not emit cursor-exit events—for cross-device tab switching, backgrounding, or page unload, combine `usePageLeave` with the **Page Visibility API** (`visibilitychange`) and `pagehide`.
- **`<iframe>` boundaries:** Moving the cursor into an embedded `<iframe>` (such as a Stripe payment element or YouTube embed) sets `relatedTarget` to `null` in some browsers, which can trigger `usePageLeave` even though the user is still interacting with your page.
- **Filtering top-edge exits (`event.clientY <= 0`):** Checking `event.clientY <= 0` inside your callback distinguishes moving toward the browser's back button, address bar, or close tab (`clientY <= 0`) from casually moving the cursor onto a secondary monitor on the left or right (`clientX <= 0` or `clientX >= window.innerWidth`).

| Event / API                               | Fires When                                            | Best Use Case                                                          |
| ----------------------------------------- | ----------------------------------------------------- | ---------------------------------------------------------------------- |
| **`mouseout` (`relatedTarget === null`)** | Mouse cursor exits the browser viewport               | Exit-intent popups and cursor-leave detection on desktop               |
| **`document.visibilitychange`**           | User switches tabs, minimizes browser, or locks phone | Pausing videos/polling and flushing analytics (`navigator.sendBeacon`) |
| **`pagehide` / `beforeunload**`           | Tab is closed, reloaded, or navigated away            | Emergency state persistence or unsaved-changes confirmation            |

Extend usePageLeave with options for topEdgeOnly, sensitivity delay (debounce before firing), and triggerOnce.

You can make `usePageLeave` production-ready for exit-intent UX by adding three practical guards inside a single managed effect:

1. **`topEdgeOnly`:** Filters out accidental cursor exits to a secondary monitor (`clientX` edges) and only reacts when the pointer crosses the top edge (`event.clientY <= topThreshold`, typically `0`–`10px`) toward the address bar or browser tabs.
2. **`delayMs` (sensitivity delay):** Starts a timer when the cursor leaves and cancels it if the cursor re-enters the document (`mouseover`) within that window—preventing brief, accidental flicks across the top border from triggering modals.
3. **`triggerOnce`:** Automatically disables further triggers once the callback has fired, with an optional `reset()` handle in case your UI needs to re-arm it.

### Extended Implementation (`usePageLeave.js`)

```javascript
import { useEffect, useRef, useCallback } from "react";

export function usePageLeave(
  callback,
  {
    topEdgeOnly = false,
    topThreshold = 0,
    delayMs = 0,
    triggerOnce = false,
    enabled = true,
  } = {},
) {
  const callbackRef = useRef(callback);
  callbackRef.current = callback;

  const hasTriggeredRef = useRef(false);
  const timerRef = useRef(null);

  // Allows manual re-arming when `triggerOnce: true` is used
  const reset = useCallback(() => {
    hasTriggeredRef.current = false;
    clearTimeout(timerRef.current);
  }, []);

  useEffect(() => {
    if (!enabled || typeof document === "undefined") return;

    const clearPendingTimer = () => {
      if (timerRef.current !== null) {
        clearTimeout(timerRef.current);
        timerRef.current = null;
      }
    };

    const fireCallback = (event) => {
      if (triggerOnce && hasTriggeredRef.current) return;
      hasTriggeredRef.current = true;
      callbackRef.current?.(event);
    };

    const handleMouseOut = (event) => {
      if (triggerOnce && hasTriggeredRef.current) return;

      const to = event.relatedTarget || event.toElement;
      const isViewportExit = !to || to.nodeName === "HTML";
      if (!isViewportExit) return;

      // Optional top-edge filter to ignore multi-monitor horizontal exits
      if (topEdgeOnly && event.clientY > topThreshold) return;

      clearPendingTimer();

      if (delayMs > 0) {
        timerRef.current = setTimeout(() => {
          timerRef.current = null;
          fireCallback(event);
        }, delayMs);
      } else {
        fireCallback(event);
      }
    };

    // Cancel pending exit-intent timer if the cursor returns before `delayMs` elapses
    const handleMouseOver = () => {
      clearPendingTimer();
    };

    document.addEventListener("mouseout", handleMouseOut);
    document.addEventListener("mouseover", handleMouseOver);

    return () => {
      clearPendingTimer();
      document.removeEventListener("mouseout", handleMouseOut);
      document.removeEventListener("mouseover", handleMouseOver);
    };
  }, [enabled, topEdgeOnly, topThreshold, delayMs, triggerOnce]);

  return { reset };
}
```

### Usage Example: Tuned Exit-Intent Checkout Modal

Configuring `topEdgeOnly: true`, `delayMs: 250`, and `triggerOnce: true` eliminates false triggers from multi-monitor setups and fast cursor movements while ensuring the prompt appears at most once per checkout session:

```js
import { useState } from "react";
import { usePageLeave } from "./usePageLeave";

function CheckoutExitPrompt({ cartHasItems }) {
  const [isOpen, setIsOpen] = useState(false);

  const { reset } = usePageLeave(
    () => {
      setIsOpen(true);
    },
    {
      enabled: cartHasItems, // Only listen when the user actually has items in cart
      topEdgeOnly: true, // Ignore exits toward left/right secondary monitors
      topThreshold: 5, // Trigger within 5px of the top browser chrome
      delayMs: 250, // Require cursor to stay outside for 250ms
      triggerOnce: true, // Fire at most once unless manually reset
    },
  );

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      style={{
        position: "fixed",
        inset: 0,
        backgroundColor: "rgba(0, 0, 0, 0.5)",
        display: "grid",
        placeItems: "center",
      }}
    >
      <div
        style={{
          background: "#fff",
          padding: 24,
          borderRadius: 8,
          maxWidth: 420,
        }}
      >
        <h3>Wait — your cart is still saved!</h3>
        <p>Complete your order in the next 10 minutes for free shipping.</p>
        <div style={{ display: "flex", gap: 8 }}>
          <button type="button" onClick={() => setIsOpen(false)}>
            Return to Checkout
          </button>
          <button
            type="button"
            onClick={() => {
              setIsOpen(false);
              reset(); // Re-arm exit detection if user explicitly requests it
            }}
          >
            Remind Me Later
          </button>
        </div>
      </div>
    </div>
  );
}
```

### Configuration Options Reference

| Option             | Type      | Default | Behavior                                                                                                                                                                                |
| ------------------ | --------- | ------- | --------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| **`topEdgeOnly`**  | `boolean` | `false` | When `true`, ignores exits through the left, right, or bottom edges of the viewport.                                                                                                    |
| **`topThreshold`** | `number`  | `0`     | Maximum `clientY` value (in pixels) considered a top-edge exit when `topEdgeOnly` is `true` (helpful on high-DPI screens where fast mouse sweeps report `clientY` between `1` and `8`). |
| **`delayMs`**      | `number`  | `0`     | Milliseconds the cursor must remain outside the viewport before `callback` executes; re-entering cancels the timer.                                                                     |
| **`triggerOnce`**  | `boolean` | `false` | Fires `callback` at most once until the component remounts or `reset()` is called.                                                                                                      |
| **`enabled`**      | `boolean` | `true`  | Dynamically attaches or detaches the DOM listeners without unmounting the component.                                                                                                    |

### Key Implementation Details

- **Why `topThreshold` matters on high-refresh-rate displays:** When a user flicks their mouse rapidly toward the top tab bar, the browser may sample the final `mouseout` coordinate at `clientY: 2` or `4` rather than `<= 0`. Allowing a small `topThreshold` (like `5` or `10` px) catches fast exit gestures reliably without triggering on normal navigation near the header.
- **Clean cancellation via `mouseover`:** Because `mouseover` bubbles from any element inside the document, any re-entry across the viewport boundary immediately clears `timerRef.current`—preventing delayed popups after the user has already returned to reading the page.
