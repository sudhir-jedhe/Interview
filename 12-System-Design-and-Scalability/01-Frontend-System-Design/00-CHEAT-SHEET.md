# Frontend System Design Deep Dive — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. 5 Classic Interview Problems Cheat Sheet
| Problem | Core Architecture Keys |
| :--- | :--- |
| **Autocomplete / Typeahead** | Debounce (250ms) + `AbortController` + prefix LRU cache + ARIA combobox |
| **Infinite News Feed** | Cursor pagination + DOM virtualization + normalized store + optimistic likes |
| **Real-time Chat** | WebSocket + reconnect backoff + optimistic msg IDs + read receipts |
| **Rich Data Table** | Server-side filter/sort + column virtualization + URL-synced query state |
| **Image Carousel / Gallery** | `srcset`/`sizes` + `loading="lazy"` + preload next/prev + fixed aspect ratio (0 CLS!) |
