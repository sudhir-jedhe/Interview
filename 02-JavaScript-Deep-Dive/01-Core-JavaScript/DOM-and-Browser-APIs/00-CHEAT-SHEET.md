# DOM, BOM, Events, Storage & Web Workers — Quick Cheat Sheet

> **Back to Chapter:** [README.md](README.md) · **Core-JS Hub:** [01-Core-JavaScript/README.md](../README.md) · **Track Cheat Sheet:** [02-JavaScript-Deep-Dive](../../00-CHEAT-SHEET.md)

---

## 1. Event Flow (3 Phases)
```text
window ──▶ Capture Phase (top-down) ──▶ Target Phase ──▶ Bubble Phase (bottom-up) ──▶ window
```

- **Event Delegation:** Attach ONE listener on a parent container and inspect `e.target.closest(...)` instead of 1,000 child listeners.
- `e.stopPropagation()` stops bubbling; `e.preventDefault()` cancels default browser action (form submit, link nav).

## 2. Web Storage Compared
| Storage | Capacity | Persistence | Sent with HTTP? |
| :--- | :---: | :--- | :---: |
| `localStorage` | ~5 MB | Forever until cleared | ❌ |
| `sessionStorage` | ~5 MB | Current tab only | ❌ |
| `Cookie` | ~4 KB | Configurable `Expires`/`Max-Age` | ✅ Yes |
| `IndexedDB` | Large (GBs) | Persistent, async, structured | ❌ |
