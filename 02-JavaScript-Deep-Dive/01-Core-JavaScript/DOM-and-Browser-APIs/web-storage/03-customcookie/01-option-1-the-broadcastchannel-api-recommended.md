# Option 1: The BroadcastChannel API (Recommended)

### Option 1: The `BroadcastChannel` API (Recommended)

`BroadcastChannel` allows open tabs, windows, or iframes on the same origin to send and receive messages asynchronously via `postMessage()`.

#### Custom `useCrossTabState` Hook

```javascript
import { useState, useEffect, useCallback, useRef } from "react";

/**
 * Custom hook to share state across multiple browser tabs in real-time.
 *
 * @param {string} channelName - Unique name for the communication channel
 * @param {any} initialValue - Default state value
 * @returns {[any, Function]} [state, setState]
 */
export function useCrossTabState(channelName, initialValue) {
  const [state, setState] = useState(initialValue);
  const channelRef = useRef(null);

  useEffect(() => {
    // 1. Initialize BroadcastChannel
    const channel = new BroadcastChannel(channelName);
    channelRef.current = channel;

    // 2. Listen for state updates coming from OTHER tabs
    channel.onmessage = (event) => {
      if (event.data !== undefined) {
        setState(event.data);
      }
    };

    // 3. Cleanup connection on unmount
    return () => {
      channel.close();
    };
  }, [channelName]);

  // Setter function to update state locally AND broadcast to other tabs
  const setCrossTabState = useCallback((newValue) => {
    setState((prevValue) => {
      const computedValue =
        typeof newValue === "function" ? newValue(prevValue) : newValue;

      // Broadcast new value to all other tabs
      if (channelRef.current) {
        channelRef.current.postMessage(computedValue);
      }

      return computedValue;
    });
  }, []);

  return [state, setCrossTabState];
}
```

---

