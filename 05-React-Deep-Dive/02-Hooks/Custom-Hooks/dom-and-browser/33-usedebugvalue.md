# Syntax & Basic Example

`useDebugValue` is a built-in React hook that lets you display a custom label next to a **custom hook** inside **React DevTools**. Unlike `useDebugInformation` (which logs render diffs to the browser console), `useDebugValue` is strictly for inspecting the internal state of reusable custom hooks in the DevTools component tree without cluttering the console.

### Syntax & Basic Example

```javascript
import { useState, useEffect, useDebugValue } from "react";

export function useOnlineStatus() {
  const [isOnline, setIsOnline] = useState(navigator.onLine);

  useEffect(() => {
    const handleOnline = () => setIsOnline(true);
    const handleOffline = () => setIsOnline(false);

    window.addEventListener("online", handleOnline);
    window.addEventListener("offline", handleOffline);
    return () => {
      window.removeEventListener("online", handleOnline);
      window.removeEventListener("offline", handleOffline);
    };
  }, []);

  // Displays "OnlineStatus: Online" or "OnlineStatus: Offline" in React DevTools
  useDebugValue(isOnline ? "Online" : "Offline");

  return isOnline;
}
```

When a component calls `useOnlineStatus()`, opening the **Components** tab in React DevTools shows `OnlineStatus: "Online"` right beside the hook name instead of forcing you to expand nested `State` hooks.

### Lazy Formatting (Second Argument)

If formatting the debug label is computationally expensive (such as formatting dates or serializing large objects), pass a formatting function as the second argument. React will **only** invoke that function when the component is actively inspected in React DevTools:

```javascript
useDebugValue(date, (d) => d.toDateString());
```

- **`value`:** The raw value you want to inspect.
- **`format` (optional):** A function `(value) => formattedValue` that runs lazily only when DevTools is open and the node is selected.

### `useDebugValue` vs. `useDebugInformation`

| Feature                  | `useDebugValue` (Built-in)                      | `useDebugInformation` (Custom)                                    |
| ------------------------ | ----------------------------------------------- | ----------------------------------------------------------------- |
| **Where output appears** | React DevTools **Components** panel             | Browser Console (`console.log`)                                   |
| **Primary purpose**      | Label the current state of a **custom hook**    | Track **why a component re-rendered** (props/state/context diffs) |
| **Runs in production**   | No-op (ignored unless DevTools inspects it)     | Runs unless manually gated with `NODE_ENV`                        |
| **Lazy evaluation**      | Built-in via the optional 2nd `format` argument | Diffs run on every render                                         |

### When to Use It

- **Do use it** when building shared custom hooks (e.g., `useAuth`, `useFetch`, `useMediaQuery`) that hold non-obvious internal state or multiple nested hooks, making them readable at a glance for teammates using React DevTools.
- **Don't add it** to every simple custom hook—if a hook just wraps a single `useState`, React DevTools already displays that state cleanly on its own.

You can embed `useDebugValue` directly inside `useDebugInformation` so that alongside console logging, inspecting any component in **React DevTools** immediately reveals its render count, the reason for the latest render, and the exact changed keys.

### Integrated Implementation

```javascript
import { useEffect, useRef, useDebugValue } from "react";

function diffObjects(prev = {}, curr = {}) {
  const allKeys = Object.keys({ ...prev, ...curr });
  return allKeys.reduce((changes, key) => {
    if (Object.is(prev[key], curr[key])) return changes;
    return {
      ...changes,
      [key]: { previous: prev[key], current: curr[key] },
    };
  }, {});
}

export function useDebugInformation(
  componentName,
  { props = {}, state = {}, context = {} } = {},
  { logToConsole = true } = {},
) {
  const count = useRef(0);
  const previousValues = useRef({ props, state, context });
  const lastRenderTimestamp = useRef(Date.now());

  const changedProps = diffObjects(previousValues.current.props, props);
  const changedState = diffObjects(previousValues.current.state, state);
  const changedContext = diffObjects(previousValues.current.context, context);

  const reasons = [];
  if (count.current === 0) reasons.push("Initial mount");
  if (Object.keys(changedProps).length > 0) reasons.push("Props changed");
  if (Object.keys(changedState).length > 0) reasons.push("State changed");
  if (Object.keys(changedContext).length > 0) reasons.push("Context changed");
  if (reasons.length === 0) reasons.push("Parent re-render");

  const now = Date.now();
  const info = {
    count: count.current + 1, // 1-indexed for human readability
    reasons,
    changedProps,
    changedState,
    changedContext,
    timeSinceLastRender: now - lastRenderTimestamp.current,
    lastRenderTimestamp: lastRenderTimestamp.current,
  };

  // Lazy formatter: only builds the DevTools label/object when inspected
  useDebugValue(info, (debugInfo) => {
    const changedKeys = [
      ...Object.keys(debugInfo.changedProps),
      ...Object.keys(debugInfo.changedState),
      ...Object.keys(debugInfo.changedContext),
    ];

    const summary = `#${debugInfo.count} (${debugInfo.reasons.join(", ")})${
      changedKeys.length ? ` → [${changedKeys.join(", ")}]` : ""
    }`;

    return {
      summary,
      timeSinceLastRenderMs: debugInfo.timeSinceLastRender,
      diffs: {
        props: debugInfo.changedProps,
        state: debugInfo.changedState,
        context: debugInfo.changedContext,
      },
    };
  });

  useEffect(() => {
    previousValues.current = { props, state, context };
    lastRenderTimestamp.current = Date.now();
    count.current += 1;

    if (logToConsole && process.env.NODE_ENV === "development") {
      console.groupCollapsed(
        `[debug-info] ${componentName} (#${count.current}) — ${reasons.join(", ")}`,
      );
      if (Object.keys(changedProps).length) console.table(changedProps);
      if (Object.keys(changedState).length) console.table(changedState);
      if (Object.keys(changedContext).length) console.table(changedContext);
      console.groupEnd();
    }
  });

  return info;
}
```

### What Appears in React DevTools

When you select the component in the **Components** tab of React DevTools, you will see `DebugInformation` listed under **hooks**:

- **Collapsed view:** Displays the top-level summary string, such as:
  `DebugInformation: { summary: "#4 (Props changed) → [workspaceId]", timeSinceLastRenderMs: 312, diffs: {...} }`
- **Expanded view:** Lets you drill directly into `diffs.props`, `diffs.state`, and `diffs.context` to inspect the exact `previous` and `current` values without hunting through console logs.
- **Console toggle:** Passing `{ logToConsole: false }` as the third argument lets you use the hook purely as a silent React DevTools inspector.

### Usage Example

```js
function UserCard({ user, role }) {
  useDebugInformation(
    "UserCard",
    { props: { user, role } },
    { logToConsole: false }, // Inspect strictly in React DevTools
  );

  return (
    <div>
      {user.name} ({role})
    </div>
  );
}
```

### Why the Formatter Function Matters Here

Because we pass `(debugInfo) => ({ ... })` as the second argument to `useDebugValue`, React skips building the `changedKeys` string and nested `diffs` summary object during normal renders. That formatting work runs **only** when React DevTools is open and you click on that specific component.

Explain how React DevTools parses and displays nested custom hooks and how useDebugValue changes that tree.

React DevTools reconstructs a component's hook tree by parsing stack traces generated during a silent inspection render of your component, grouping primitive hooks (`useState`, `useEffect`, `useRef`) under the custom hook functions that called them. Adding `useDebugValue` attaches a readable summary label directly to a custom hook node in that tree so you do not have to expand its internal primitives to see what it is doing.

### How React DevTools Parses the Hook Tree

React itself does not store custom hook names at runtime—it only stores a flat linked list of primitive hook nodes (`memoizedState`) on the component's Fiber. To turn that flat list back into a nested hierarchy, React DevTools uses a library called `react-debug-tools`:

1. **Simulated Render with Dispatcher Override:** When you select a component in the **Components** tab, DevTools temporarily swaps React's internal `ReactCurrentDispatcher` with a custom inspection dispatcher and executes your component function.
2. **Error Stack Capture:** Each time a primitive hook (`useState`, `useRef`, `useDebugValue`, etc.) runs during this inspection render, the dispatcher throws and catches an internal `new Error()` to read its call stack.
3. **Call-Stack Tree Reconstruction:** By comparing stack frames across consecutive primitive calls, DevTools infers which functions called which hooks. Any function prefixed with `use` in the stack frame becomes a collapsible parent group in the DevTools **hooks** panel.
4. **Name Stripping:** DevTools automatically strips the `use` prefix when displaying custom hook names in the UI (e.g., `useOnlineStatus` renders as `OnlineStatus`, and `useDebugInformation` renders as `DebugInformation`).

### How `useDebugValue` Changes the Tree

Without `useDebugValue`, a custom hook appears strictly as an unlabeled folder containing its underlying React primitives:

```text
▼ hooks
  ▼ AuthStatus
      State: { user: { id: 42 }, loading: false }
      Context: { theme: "dark" }
      Effect: ƒ ()

```

When you call `useDebugValue` inside `useAuthStatus`, React DevTools intercepts that call during the stack-trace pass and promotes its output to become the **header value** of that custom hook node:

```text
▼ hooks
  ▶ AuthStatus: "Logged in (ID: 42)"

```

#### Key Structural Rules in DevTools

- **Placement determines attachment:** `useDebugValue` attaches to the **immediate custom hook** whose stack frame directly invoked it. If `useFeatureFlag` calls `useAuthStatus` (which calls `useDebugValue`), the label attaches to `AuthStatus` inside `FeatureFlag`—not to `FeatureFlag` itself.
- **Multiple `useDebugValue` calls in one hook:** If a single custom hook calls `useDebugValue` more than once, DevTools aggregates all of them into an **array** next to the hook name (e.g., `DebugInformation: ["Render #4", "Props changed"]`).
- **Lazy formatting on selection:** If you pass a second formatter argument (`useDebugValue(val, formatFn)`), DevTools only invokes `formatFn` during that simulated inspection render when the node is actively selected—zero formatting overhead occurs during normal app execution.
- **Primitive vs. Object values:** Returning a string or number displays inline next to the collapsed hook name (`HookName: "value"`). Returning an object or array displays `{…}` inline and adds expandable key-value rows inside the hook's tree node alongside its internal `State` and `Effect` entries.

When a single custom hook invokes `useDebugValue` multiple times, React DevTools collects every call within that hook's stack frame and merges them into an **array** assigned to that hook's label. Similarly, when any `useDebugValue` call returns a nested object, DevTools renders a collapsible `{…}` summary inline and lets you expand individual keys—automatically truncating deep nesting to keep the panel responsive.

### Example: Multiple `useDebugValue` Calls in One Hook

Consider a `useFetchResource` hook that tracks request lifecycle state, response metadata, and cache diagnostics using three separate `useDebugValue` calls:

```javascript
import { useState, useEffect, useDebugValue } from "react";

export function useFetchResource(url, options = {}) {
  const [status, setStatus] = useState("idle"); // 'idle' | 'loading' | 'success' | 'error'
  const [data, setData] = useState(null);
  const [error, setError] = useState(null);
  const [metrics, setMetrics] = useState({ durationMs: 0, attempts: 0 });

  useEffect(() => {
    let cancelled = false;
    const start = performance.now();
    setStatus("loading");

    fetch(url, options)
      .then((res) => {
        if (!res.ok) throw new Error(`HTTP ${res.status}`);
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        setData(json);
        setStatus("success");
        setMetrics((m) => ({
          durationMs: Math.round(performance.now() - start),
          attempts: m.attempts + 1,
        }));
      })
      .catch((err) => {
        if (cancelled) return;
        setError(err.message);
        setStatus("error");
      });

    return () => {
      cancelled = true;
    };
  }, [url]);

  // 1st debug value: Primitive status string
  useDebugValue(`Status: ${status.toUpperCase()}`);

  // 2nd debug value: Lazy-formatted endpoint summary
  useDebugValue(
    url,
    (targetUrl) => new URL(targetUrl, window.location.origin).pathname,
  );

  // 3rd debug value: Complex nested object
  useDebugValue({ data, error, metrics }, (snapshot) => ({
    hasData: snapshot.data !== null,
    error: snapshot.error,
    performance: {
      latency: `${snapshot.metrics.durationMs}ms`,
      retries: snapshot.metrics.attempts,
    },
    payloadPreview: snapshot.data,
  }));

  return { status, data, error, metrics };
}
```

### How React DevTools Renders This Tree

Because `useFetchResource` called `useDebugValue` three times, DevTools groups all three outputs into a 3-element array next to `FetchResource`:

```text
▼ hooks
  ▼ FetchResource: ["Status: SUCCESS", "/api/v1/projects", {…}]
    ▼ DebugValue: Array(3)
        0: "Status: SUCCESS"
        1: "/api/v1/projects"
      ▼ 2: {…}
          hasData: true
          error: null
        ▼ performance: {…}
            latency: "142ms"
            retries: 1
        ▶ payloadPreview: { items: Array(12), meta: {…} }
      State: "success"
      State: { items: Array(12), meta: {…} }
      State: null
      State: { durationMs: 142, attempts: 1 }
      Effect: ƒ ()

```

### How DevTools Handles Complex Nested Objects

When passing objects into `useDebugValue`, React DevTools applies specific serialization rules through its bridge protocol (`react-devtools-shared`):

- **Collapsed inline preview:** Top-level objects render as `{…}` (and arrays as `Array(N)`) next to the index or hook name so long payloads never blow out the horizontal layout of the sidebar.
- **Lazy inspection on expand:** Nested properties inside `payloadPreview` are **dehydrated** initially—DevTools only sends a shallow skeleton over the bridge and fetches deeper nested keys on demand when you click the `▶` arrow to expand them.
- **Special JS types:** `Map`, `Set`, `Date`, `RegExp`, and `Error` instances are serialized with type badges (e.g., `Map(3)`, `Date Wed Nov 12 2026...`), while functions render as `ƒ ()` and circular references are safely caught and labeled `[Circular]` rather than crashing the inspector.
- **Single object vs. multiple calls:** While multiple `useDebugValue` calls work cleanly, combining them into a single `useDebugValue(state, formatFn)` returning a structured object often gives cleaner named keys (`{ status, endpoint, performance }`) in DevTools than positional array indices (`0`, `1`, `2`).

Explain whether useDebugValue affects production bundle size or runtime performance, and how bundlers handle it.

In production builds, `useDebugValue` has virtually zero runtime overhead because React's production bundle replaces its implementation with a complete no-op function, though the call site and any inline argument expressions still remain in your application bundle unless explicitly stripped.

### Runtime Performance in Production

Inside React's source (`ReactFiberHooks.js`), `useDebugValue` is split between development and production dispatchers:

- **Production (`react-dom.production.min.js`):** The dispatcher binds `useDebugValue` to an empty function (`function noop() {}`). It does not allocate a hook node on the Fiber linked list, does not store the value, and never invokes the optional second `format` function.
- **Caveat with eager first arguments:** Even though `useDebugValue` itself is a no-op in production, **JavaScript still evaluates the first argument before calling the function**.

```javascript
// ❌ Bad: JSON.stringify runs on EVERY render in production, even though useDebugValue ignores the result
useDebugValue(JSON.stringify(largeState));

// ✅ Good: Raw reference passed cheaply; formatter function is completely skipped in production
useDebugValue(largeState, (state) => JSON.stringify(state));
```

### Bundle Size Impact

Standard JavaScript bundlers (Vite, Rollup, Webpack, esbuild) **do not automatically remove** `useDebugValue(...)` calls from your own source code during production minification:

- **Why it stays:** Bundlers cannot safely delete a function call imported from an external package (`react`) unless that function call is annotated as pure (`/*#__PURE__*/`), because minifiers assume imported functions might produce side effects.
- **Actual footprint:** Each call typically adds **~25–60 bytes** (minified + gzipped) for the function call and property accesses in its first argument. For almost all applications, this is negligible.

### How to Strip `useDebugValue` Completely (If Needed)

If you are building a size-critical library or want zero trace of debug calls in production bundles, you can strip them at build time:

1. **Babel (`babel-plugin-transform-remove-console` or custom AST visitor / `babel-plugin-dev-expression`):** A lightweight Babel plugin can remove `CallExpression` nodes matching `useDebugValue` when `NODE_ENV === 'production'`.
2. **SWC / Vite (`esbuild` / Rollup):** `esbuild` supports `pure: ['useDebugValue']` in build options, which marks `useDebugValue` calls as side-effect-free so the minifier drops any call whose return value is unused (which is always true for `useDebugValue`):

```javascript
// vite.config.js
export default {
  esbuild: {
    pure: ["useDebugValue"],
  },
};
```

| Aspect                        | Behavior in Production                                                             |
| ----------------------------- | ---------------------------------------------------------------------------------- |
| **React internals**           | Replaced with an empty `noop()` function; no Fiber memory allocated.               |
| **2nd argument (`formatFn`)** | Never called in production (nor in dev unless DevTools inspects the node).         |
| **1st argument (`value`)**    | Evaluated on every render unless the call is stripped by a bundler.                |
| **Default bundler behavior**  | Kept in bundle (~30–60 bytes per call) unless configured via `pure` or AST plugin. |
