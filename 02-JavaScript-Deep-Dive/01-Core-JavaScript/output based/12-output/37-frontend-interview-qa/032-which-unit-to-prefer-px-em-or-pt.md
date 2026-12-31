# Which unit to prefer: px, em, %, or pt?

### 13. Which unit to prefer: `px`, `em`, `%`, or `pt`?

* **`rem`:** Best for typography and spacing hierarchies. Respects user browser zoom and OS-level accessibility font settings while remaining globally consistent.
* **`px`:** Best for fine-grained borders (`1px solid`), box shadows, and fixed UI icons.
* **`%`:** Best for responsive layout widths and fluid multi-column containers.
* **`em`:** Best for spacing (e.g., padding/margins on buttons) that needs to scale dynamically with the element's own `font-size`.
* **`pt`:** Strictly intended for print stylesheets (`@media print`); should not be used for screen displays.

---

