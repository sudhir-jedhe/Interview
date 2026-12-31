# DOM, BOM & Web APIs — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Modern DOM Observers
| API | Watches | Classic Use Case |
| :--- | :--- | :--- |
| `IntersectionObserver` | Element enters viewport | Lazy-loading images, infinite scroll |
| `ResizeObserver` | Element box dimensions change | Responsive charts, dynamic grids |
| `MutationObserver` | DOM tree mutations | Third-party script monitoring, editors |

## 2. Performance Rule
Batch DOM writes inside `requestAnimationFrame` or build off-DOM with `DocumentFragment` to avoid **layout thrashing** (interleaved read `offsetHeight` → write `style.height` in a loop).
