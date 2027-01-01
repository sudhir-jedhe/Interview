# How to Use the React DevTools Profiler to Find Performance Bottlenecks

## 1. Step-by-Step Profiling Workflow

1. Open **Chrome DevTools → Profiler tab** (React DevTools extension).
2. Enable **"Record why each component rendered while profiling"** in Settings.
3. Click **Record**, perform ONE slow user interaction (typing in search, toggling filter, opening modal), then click **Stop**.
4. Switch between **Flamegraph** (who rendered & how long this commit took) and **Ranked** (slowest components sorted top-down!).
5. Read the **"Why did this render?"** tooltip:
   - *Props changed* → new object/array/callback reference passed every render
   - *State changed* → state lives too high in the tree
   - *Parent rendered* → missing state colocation, `children` pattern, or `React.memo`
   - *Hooks changed* → context or hook value changed

## 2. Production Profiling Tip
Always measure against a **production build** (dev mode adds strict-mode double-renders and dev warnings). For real user latency, pair DevTools with Chrome **Performance tab** (INP long animation frames) and RUM metrics (`web-vitals`).

## 3. Programmatic `<Profiler>` API

```jsx
import { Profiler } from "react";

function onRender(id, phase, actualDuration) {
  if (actualDuration > 16) {
    console.warn(`Slow render in ${id} (${phase}): ${actualDuration.toFixed(1)}ms`);
  }
}

export function App() {
  return (
    <Profiler id="SearchPage" onRender={onRender}>
      <SearchPage />
    </Profiler>
  );
}
```
