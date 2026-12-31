# Redux useDispatch Reference Stability (9.02.33 PM.jpg)

### 3. Redux `useDispatch` Reference Stability (`9.02.33 PM.jpg`)

* **Core Concept:** The `dispatch` function returned by Redux's `useDispatch()` is **guaranteed to maintain a stable identity/reference** across all re-renders of the component.
* **Result:** `dispatch === prevDispatch` will always evaluate to `true`, and adding `dispatch` to `useEffect`'s dependency array will **never** cause unwanted re-runs.

---

