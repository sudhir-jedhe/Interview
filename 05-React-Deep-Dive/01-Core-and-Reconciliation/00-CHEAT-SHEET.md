# React Core, Virtual DOM & Fiber — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Reconciliation Rules (Diffing Algorithm)
1. **Different element type** (`<div>` → `<section>`): unmount old subtree & remount fresh state.
2. **Same element type**: update changed props/attributes in place & preserve state.
3. **List siblings**: matched strictly by **`key`** (never use array index on reorderable lists!).

## 2. Why Fiber Was Created
Old stack reconciler was recursive & uninterruptible (dropped frames on huge trees). **Fiber** turns updates into a linked-list unit-of-work graph that React can pause, prioritize, abort, or resume between frames.

## 3. Self-Check
### Q1. What causes a component's internal `useState` to reset WITHOUT unmounting the parent?
<details><summary>Show Answer</summary>
Changing the component's **`key`** prop (a clean pattern for resetting forms/wizards when switching entity IDs!).
</details>
