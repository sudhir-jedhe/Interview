# React Hooks & Custom Hooks — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Effect Dependency Checklist
- Put **every reactive value** read inside `useEffect` in its dependency array.
- If a function/object causes loops: define it **inside** the effect, move pure helpers **outside** the component, or wrap with `useCallback`/`useMemo`.
- Always return a **cleanup function** for timers, event listeners, WebSockets & `AbortController`.

## 2. `useEffect` vs Event Handler
- Triggered by a specific user click/submit? Put logic in the **event handler**, NOT `useEffect`.
- Syncing with an external system while mounted? Use **`useEffect`**.

## 3. Self-Check
### Q1. Why do stale closures happen inside `setInterval` with `useEffect(..., [])`?
<details><summary>Show Answer</summary>
The effect runs once and captures the initial render's `count` (`0`). Fix with the functional updater **`setCount(c => c + 1)`** (or a ref holding the latest callback).
</details>
