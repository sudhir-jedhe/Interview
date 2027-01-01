# Implementation

`useDebugInformation` is a custom React hook used during development to log and track why a component re-renders, which props changed between renders, and how long renders take. It is not built into React itself (unlike `useDebugValue`), so developers typically implement it themselves or grab it from utility libraries like `usehooks`.

### Implementation

```javascript
import { useEffect, useRef } from "react";

export function useDebugInformation(componentName, props) {
  const count = useRef(0);
  const changedProps = useRef({});
  const previousProps = useRef(props);
  const lastRenderTimestamp = useRef(Date.now());

  const propKeys = Object.keys({ ...props, ...previousProps.current });
  changedProps.current = propKeys.reduce((obj, key) => {
    if (props[key] === previousProps.current[key]) return obj;
    return {
      ...obj,
      [key]: { previous: previousProps.current[key], current: props[key] },
    };
  }, {});

  const info = {
    count: count.current,
    changedProps: changedProps.current,
    timeSinceLastRender: Date.now() - lastRenderTimestamp.current,
    lastRenderTimestamp: lastRenderTimestamp.current,
  };

  useEffect(() => {
    previousProps.current = props;
    lastRenderTimestamp.current = Date.now();
    count.current += 1;
    console.log("[debug-info]", componentName, info);
  });

  return info;
}
```

### Usage Example

Drop it at the top of any component where you want to inspect render behavior:

```js
function UserProfile({ userId, theme, onUpdate }) {
  const info = useDebugInformation("UserProfile", { userId, theme, onUpdate });

  return (
    <div className={theme}>
      <p>Render count: {info.count}</p>
      {/* Component UI */}
    </div>
  );
}
```

### What It Tracks

| Property                  | Purpose                                                                                                     |
| ------------------------- | ----------------------------------------------------------------------------------------------------------- |
| **`count`**               | Total number of times the component has rendered.                                                           |
| **`changedProps`**        | Object showing the `previous` and `current` values of any prop that failed a strict equality (`===`) check. |
| **`timeSinceLastRender`** | Milliseconds elapsed since the previous render completed—useful for spotting rapid render loops.            |
| **`lastRenderTimestamp`** | Epoch timestamp of the most recent render.                                                                  |

### Key Gotchas

- **Strict equality checks:** Because it compares props using `===`, passing inline objects (`style={{ color: 'red' }}`) or unmemoized functions (`onClick={() => {}}`) will flag them as "changed" on every single render.
- **React Strict Mode:** In development with `<StrictMode>`, React double-invokes renders and effects, which will inflate `count` and log twice per actual update.
- **Production builds:** Remove the hook or wrap the `console.log` inside `if (process.env.NODE_ENV === 'development')` before shipping to production to avoid console noise and minor overhead.

Because React hooks cannot introspect a component's internal `useState` or `useContext` calls automatically without fiber hacks, the cleanest and safest way to track them is to accept `state` and `context` as explicit object arguments alongside `props` and run the same shallow diffing helper across all three buckets.

### Extended Implementation

```javascript
import { useEffect, useRef } from "react";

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
) {
  const count = useRef(0);
  const previousValues = useRef({ props, state, context });
  const lastRenderTimestamp = useRef(Date.now());

  const changedProps = diffObjects(previousValues.current.props, props);
  const changedState = diffObjects(previousValues.current.state, state);
  const changedContext = diffObjects(previousValues.current.context, context);

  // Determine the high-level trigger(s) for this render
  const reasons = [];
  if (count.current === 0) reasons.push("Initial mount");
  if (Object.keys(changedProps).length > 0) reasons.push("Props changed");
  if (Object.keys(changedState).length > 0) reasons.push("State changed");
  if (Object.keys(changedContext).length > 0) reasons.push("Context changed");
  if (reasons.length === 0)
    reasons.push("Parent re-render (no tracked changes)");

  const now = Date.now();
  const info = {
    count: count.current,
    reasons,
    changedProps,
    changedState,
    changedContext,
    timeSinceLastRender: now - lastRenderTimestamp.current,
    lastRenderTimestamp: lastRenderTimestamp.current,
  };

  useEffect(() => {
    previousValues.current = { props, state, context };
    lastRenderTimestamp.current = Date.now();
    count.current += 1;

    if (process.env.NODE_ENV === "development") {
      console.groupCollapsed(
        `[debug-info] ${componentName} (#${count.current}) — ${reasons.join(", ")}`,
      );
      console.log("Reasons:", reasons);
      if (Object.keys(changedProps).length) console.table(changedProps);
      if (Object.keys(changedState).length) console.table(changedState);
      if (Object.keys(changedContext).length) console.table(changedContext);
      console.log("Full snapshot:", info);
      console.groupEnd();
    }
  });

  return info;
}
```

### Usage Example

Pass the component's props, local state variables, and consumed context values as grouped objects:

```js
import { useState, useContext } from "react";
import { ThemeContext, AuthContext } from "./contexts";
import { useDebugInformation } from "./useDebugInformation";

function Dashboard({ workspaceId, isReadOnly }) {
  const [activeTab, setActiveTab] = useState("overview");
  const [filterText, setFilterText] = useState("");

  const { theme } = useContext(ThemeContext);
  const { user } = useContext(AuthContext);

  const debugInfo = useDebugInformation("Dashboard", {
    props: { workspaceId, isReadOnly },
    state: { activeTab, filterText },
    context: { theme, user },
  });

  return (
    <div>
      <small>Last render trigger: {debugInfo.reasons.join(", ")}</small>
      {/* Dashboard UI */}
    </div>
  );
}
```

### Key Improvements in This Version

- **`Object.is` instead of `===`:** Matches React's internal comparison algorithm (`Object.is`), which accurately handles `NaN === NaN` (treating it as unchanged) and `+0` vs `-0`.
- **Render Reason Classification:** Automatically labels whether the render was caused by **Props**, **State**, **Context**, or an **unnecessary parent re-render** where none of your tracked inputs changed.
- **`console.groupCollapsed` & `console.table`:** Keeps the browser console clean while letting you expand any render to view a tabular before/after diff of only the categories that actually changed.
