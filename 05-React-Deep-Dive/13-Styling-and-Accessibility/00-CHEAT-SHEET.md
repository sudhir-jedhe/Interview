# React Styling & Accessibility — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Keyboard & Focus Management Rules
- Every interactive custom widget must work with **`Tab`**, **`Enter`/`Space`**, and **`Escape`** (modals/popovers).
- Modals must **trap focus** inside while open and **restore focus** to the trigger button on close.
- Use `aria-live="polite"` for toast notifications and async status updates (so screen readers announce them without stealing focus).
