# Implementation (Using useSyncExternalStore)

`useNetworkState` is a client-side custom React hook that subscribes to the browser's `navigator.onLine` events (`online` / `offline`) and the **Network Information API** (`navigator.connection`), returning a reactive snapshot of connectivity status, estimated bandwidth, latency, data-saver mode, and connection type.

### Implementation (Using `useSyncExternalStore`)

Modern implementations (including `@uidotdev/usehooks`) use React's `useSyncExternalStore` rather than `useState` + `useEffect` to avoid tearing during concurrent renders and to provide a safe server snapshot for SSR frameworks like Next.js or Remix. Because `useSyncExternalStore` compares snapshots via `Object.is`, caching the previous snapshot object in a module-level variable prevents infinite re-render loops when properties haven't changed:

```javascript
import { useSyncExternalStore } from "react";

function getConnection() {
  if (typeof navigator === "undefined") return undefined;
  return (
    navigator.connection ||
    navigator.mozConnection ||
    navigator.webkitConnection
  );
}

let cachedSnapshot = {
  online: true,
  downlink: undefined,
  downlinkMax: undefined,
  effectiveType: undefined,
  rtt: undefined,
  saveData: undefined,
  type: undefined,
};

function getSnapshot() {
  const online = navigator.onLine;
  const connection = getConnection();

  const nextSnapshot = {
    online,
    downlink: connection?.downlink,
    downlinkMax: connection?.downlinkMax,
    effectiveType: connection?.effectiveType,
    rtt: connection?.rtt,
    saveData: connection?.saveData,
    type: connection?.type,
  };

  // Return the cached reference if every property is identical (required by useSyncExternalStore)
  const isSame = Object.keys(nextSnapshot).every((key) =>
    Object.is(cachedSnapshot[key], nextSnapshot[key]),
  );

  if (!isSame) {
    cachedSnapshot = nextSnapshot;
  }

  return cachedSnapshot;
}

const SERVER_SNAPSHOT = {
  online: true,
  downlink: undefined,
  downlinkMax: undefined,
  effectiveType: undefined,
  rtt: undefined,
  saveData: undefined,
  type: undefined,
};

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function subscribe(callback) {
  window.addEventListener("online", callback, { passive: true });
  window.addEventListener("offline", callback, { passive: true });

  const connection = getConnection();
  connection?.addEventListener("change", callback, { passive: true });

  return () => {
    window.removeEventListener("online", callback);
    window.removeEventListener("offline", callback);
    connection?.removeEventListener("change", callback);
  };
}

export function useNetworkState() {
  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
```

### Usage Example: Adaptive Media & Offline Banner

You can use `useNetworkState` to display an offline warning, downgrade video/image quality on slow connections (`2g` / `slow-2g`), or disable auto-preloading when the user has enabled `saveData`:

```js
import { useNetworkState } from "@uidotdev/usehooks"; // or './useNetworkState'

function AdaptiveMediaPlayer({ videoSrc, posterSrc }) {
  const { online, effectiveType, downlink, rtt, saveData, type } =
    useNetworkState();

  const isSlowConnection =
    effectiveType === "slow-2g" || effectiveType === "2g" || saveData;

  if (!online) {
    return (
      <div role="alert">
        <strong>You are offline.</strong> Reconnect to stream video content.
      </div>
    );
  }

  return (
    <div>
      {isSlowConnection ? (
        <div>
          <img src={posterSrc} alt="Low-bandwidth preview" />
          <p>
            Data Saver / slow network detected ({effectiveType}). Auto-play
            disabled to save bandwidth.
          </p>
        </div>
      ) : (
        <video src={videoSrc} poster={posterSrc} controls autoPlay muted />
      )}

      <small>
        Connection: {type ?? "unknown"} | Speed: ~{downlink ?? "?"} Mbps |
        Latency: {rtt ?? "?"} ms
      </small>
    </div>
  );
}
```

### Return Properties & Browser Support Caveats

| Property            | Type       | Browser Support & Notes                                                                                                                           |
| ------------------- | ---------- | ------------------------------------------------------------------------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------- | ---- | ---------- | ----------------------------------------------------------------------------------------------------------- |
| **`online`**        | `boolean`  | Supported across all browsers (`navigator.onLine`). Note: `true` means connected to a local network/router, not guaranteed internet reachability. |
| **`downlink`**      | `number    | undefined`                                                                                                                                        | Chromium-based browsers (Chrome, Edge, Opera, Android WebView). `undefined` in Safari and Firefox.                                                                   |
| **`downlinkMax`**   | `number    | undefined`                                                                                                                                        | Supported primarily on mobile Chromium/Android browsers; often `undefined` on desktop.                                                                               |
| **`effectiveType`** | `'slow-2g' | '2g'                                                                                                                                              | '3g'                                                                                                                                                                 | '4g' | undefined` | Chromium-based browsers; calculated from observed `rtt` and `downlink` rather than physical radio hardware. |
| **`rtt`**           | `number    | undefined`                                                                                                                                        | Chromium-based browsers; rounded to the nearest 25ms for fingerprinting privacy.                                                                                     |
| **`saveData`**      | `boolean   | undefined`                                                                                                                                        | Chromium-based browsers; reflects the user's OS/browser Data Saver preference.                                                                                       |
| **`type`**          | `string    | undefined`                                                                                                                                        | `'wifi'`, `'cellular'`, `'ethernet'`, `'none'`, `'unknown'`, etc. Mostly populated on mobile devices; desktop browsers frequently report `'unknown'` or `undefined`. |

### Key Implementation Takeaways

- **Always guard for `undefined` metrics:** Because the underlying `navigator.connection` API is non-standard and unimplemented in Safari and Firefox, always treat `downlink`, `effectiveType`, `rtt`, and `saveData` as optional hints rather than guaranteed values.
- **Why snapshot caching matters:** `useSyncExternalStore` calls `getSnapshot()` multiple times per render to verify consistency. Returning a brand-new `{ ... }` object on every call without comparing keys would immediately trigger an infinite re-render error (`The result of getSnapshot should be cached`).

Show how to build a custom useOnlineReachability hook that verifies actual internet access with periodic lightweight fetch checks alongside navigator.onLine.

`navigator.onLine` only tells you whether the device is connected to a local router or virtual network interface—not whether packets can actually reach your server or the open internet (such as captive portals, DNS failures, or dead upstream ISP links). Combining browser `online`/`offline` events with periodic lightweight `HEAD` or `GET` probes gives you true end-to-end reachability detection.

### Implementation (`useOnlineReachability.js`)

This hook pairs instant browser event listeners with a cancellable `fetch` heartbeat (`AbortController`), exponential backoff when offline, and visibility checks so background tabs don't waste battery or bandwidth:

```javascript
import { useState, useEffect, useCallback, useRef } from "react";

export function useOnlineReachability({
  pingUrl = "/api/health", // Lightweight endpoint (or favicon/204 endpoint)
  intervalMs = 15000, // Normal polling cadence when online
  offlineRetryMs = 5000, // Faster retry cadence when offline
  timeoutMs = 4000, // Abort hung requests after 4s
  pauseWhenHidden = true, // Skip background polling when tab is hidden
} = {}) {
  const [state, setState] = useState(() => ({
    isReachable: typeof navigator !== "undefined" ? navigator.onLine : true,
    isBrowserOnline: typeof navigator !== "undefined" ? navigator.onLine : true,
    isChecking: false,
    lastCheckedAt: null,
    latencyMs: null,
  }));

  const abortControllerRef = useRef(null);
  const timerRef = useRef(null);

  const checkNow = useCallback(async () => {
    if (typeof window === "undefined") return false;

    // Short-circuit immediately if the OS/browser already knows there is no link
    if (!navigator.onLine) {
      setState({
        isReachable: false,
        isBrowserOnline: false,
        isChecking: false,
        lastCheckedAt: Date.now(),
        latencyMs: null,
      });
      return false;
    }

    // Cancel any overlapping in-flight probe
    abortControllerRef.current?.abort();
    const controller = new AbortController();
    abortControllerRef.current = controller;

    const timeoutId = setTimeout(() => controller.abort(), timeoutMs);
    const start = performance.now();

    setState((prev) => ({
      ...prev,
      isBrowserOnline: true,
      isChecking: true,
    }));

    try {
      // Cache-bust query param + no-store prevents Service Workers or HTTP caches
      // from returning a stale cached 200 OK while offline
      const separator = pingUrl.includes("?") ? "&" : "?";
      const url = `${pingUrl}${separator}_ping=${Date.now()}`;

      const response = await fetch(url, {
        method: "HEAD",
        cache: "no-store",
        signal: controller.signal,
      });

      clearTimeout(timeoutId);
      const latencyMs = Math.round(performance.now() - start);
      const reachable = response.ok || response.type === "opaque";

      setState({
        isReachable: reachable,
        isBrowserOnline: true,
        isChecking: false,
        lastCheckedAt: Date.now(),
        latencyMs: reachable ? latencyMs : null,
      });

      return reachable;
    } catch (error) {
      clearTimeout(timeoutId);

      // Ignore aborts triggered by component unmount or a newer manual check
      if (
        error.name === "AbortError" &&
        abortControllerRef.current !== controller
      ) {
        return false;
      }

      setState({
        isReachable: false,
        isBrowserOnline: navigator.onLine,
        isChecking: false,
        lastCheckedAt: Date.now(),
        latencyMs: null,
      });

      return false;
    }
  }, [pingUrl, timeoutMs]);

  useEffect(() => {
    let isMounted = true;

    const scheduleNext = (reachable) => {
      clearTimeout(timerRef.current);
      if (!isMounted) return;

      const delay = reachable ? intervalMs : offlineRetryMs;
      timerRef.current = setTimeout(runProbeCycle, delay);
    };

    const runProbeCycle = async () => {
      if (pauseWhenHidden && document.visibilityState === "hidden") {
        scheduleNext(true);
        return;
      }
      const reachable = await checkNow();
      scheduleNext(reachable);
    };

    const handleOnline = () => {
      runProbeCycle();
    };

    const handleOffline = () => {
      clearTimeout(timerRef.current);
      abortControllerRef.current?.abort();
      setState({
        isReachable: false,
        isBrowserOnline: false,
        isChecking: false,
        lastCheckedAt: Date.now(),
        latencyMs: null,
      });
    };

    const handleVisibilityChange = () => {
      if (document.visibilityState === "visible") {
        runProbeCycle();
      }
    };

    // Initial check on mount
    runProbeCycle();

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    document.addEventListener("visibilitychange", handleVisibilityChange);

    return () => {
      isMounted = false;
      clearTimeout(timerRef.current);
      abortControllerRef.current?.abort();
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
      document.removeEventListener("visibilitychange", handleVisibilityChange);
    };
  }, [checkNow, intervalMs, offlineRetryMs, pauseWhenHidden]);

  return {
    ...state,
    checkNow,
  };
}
```

### Usage Example: Smart Connectivity Banner

By comparing `isBrowserOnline` against `isReachable`, your UI can distinguish between "Wi-Fi is turned off" and "Connected to Wi-Fi, but no internet access (e.g., hotel captive portal or server outage)":

```js
import { useOnlineReachability } from "./useOnlineReachability";

function ConnectivityStatusBar() {
  const {
    isReachable,
    isBrowserOnline,
    isChecking,
    latencyMs,
    lastCheckedAt,
    checkNow,
  } = useOnlineReachability({
    pingUrl: "/api/health",
    intervalMs: 20000,
    offlineRetryMs: 5000,
  });

  if (!isBrowserOnline) {
    return (
      <div role="alert" style={{ background: "#fee2e2", padding: 10 }}>
        No network connection detected. Check your Wi-Fi or cellular data.
      </div>
    );
  }

  if (!isReachable) {
    return (
      <div role="alert" style={{ background: "#fef3c7", padding: 10 }}>
        Connected to network, but the internet/server is unreachable.{" "}
        <button type="button" onClick={checkNow} disabled={isChecking}>
          {isChecking ? "Checking..." : "Retry Now"}
        </button>
      </div>
    );
  }

  return (
    <div style={{ fontSize: 13, color: "#15803d" }}>
      Online ({latencyMs}ms) • Last verified:{" "}
      {lastCheckedAt ? new Date(lastCheckedAt).toLocaleTimeString() : "—"}
    </div>
  );
}
```

### Critical Real-World Details

- **Cache-busting & `cache: 'no-store'`:** Without `?_ping=${Date.now()}` and `cache: 'no-store'`, browser HTTP caches or PWA Service Workers will happily serve a cached `200 OK` response for `/favicon.ico` or `/api/health` even when the device is completely offline.
- **Captive portal trap (`no-cors` / opaque responses):** If you ping a third-party URL without CORS headers using `mode: 'no-cors'`, note that captive portals (like airport Wi-Fi login pages) often intercept DNS and return a `200 OK` HTML redirect—which `no-cors` treats as an `opaque` success. Pinging a lightweight **same-origin** endpoint (like `/api/health` returning `204 No Content`) avoids both CORS issues and captive portal false positives.
- **Recursive `setTimeout` instead of `setInterval`:** Scheduling the next check only _after_ `await checkNow()` resolves guarantees slow connections never stack multiple overlapping network probes.
