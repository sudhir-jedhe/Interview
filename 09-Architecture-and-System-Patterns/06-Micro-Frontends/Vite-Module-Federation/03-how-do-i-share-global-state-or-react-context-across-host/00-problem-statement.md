# Problem Statement

To share React Context or global state between a Host and Remote application in Vite Module Federation, you must ensure two foundational requirements:

1. **Singleton React Instance:** Both Host and Remote must share the exact same runtime instance of `react` and `react-dom`. If both bundle their own React, React will treat `Context.Provider` and `useContext` as belonging to two different symbol trees, causing `useContext` to return `undefined` (or the default value).
2. **Centralized Store / Context Definition:** The Context object or state atom must either be:

* Exported by a dedicated shared package/npm workspace, OR
* Defined in the Host and shared with Remotes, OR
* Defined in a Remote and imported by the Host.

Here are the two primary ways to implement this using `@originjs/vite-plugin-federation`.

---

