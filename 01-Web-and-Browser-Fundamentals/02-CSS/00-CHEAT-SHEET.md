# CSS Layout, Cascade & Specificity — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Flexbox vs Grid Cheat Table
| Need | Use | Key Property |
| :--- | :--- | :--- |
| 1D alignment (navbar, button row) | **Flexbox** | `justify-content`, `align-items`, `gap` |
| 2D layout (page shell, bento grid) | **CSS Grid** | `grid-template-columns`, `grid-area` |
| Auto-responsive cards | **CSS Grid** | `repeat(auto-fit, minmax(260px, 1fr))` |

## 2. Box Model Reminder
Always set `*, *::before, *::after { box-sizing: border-box; }` so `padding` & `border` stay inside declared `width`/`height`.

## 3. Self-Check
### Q1. Why does `margin: auto` NOT vertically center in normal block flow, yet works in Flexbox/Grid?
<details><summary>Show Answer</summary>
Normal block flow only distributes horizontal free space with `auto`. Flex & Grid formatting contexts distribute free space along **both** axes, so `margin: auto` centers cleanly!
</details>
