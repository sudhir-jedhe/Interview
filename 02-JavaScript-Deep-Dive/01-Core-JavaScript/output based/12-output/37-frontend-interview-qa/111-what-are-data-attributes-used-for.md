# What are data- attributes used for?

### 2. What are `data-*` attributes used for?

`data-*` attributes store custom, non-visible metadata directly on standard HTML elements without violating validation rules.

* **JavaScript Integration:** Data is accessed via the element's `dataset` API (e.g., `data-user-id="101"` maps to `element.dataset.userId`).
* **CSS Hooking:** Target elements in CSS selectors (e.g., `[data-status="active"]`) or inject values into pseudo-elements using `content: attr(data-tooltip);`.
* **Caveat:** They are visible in page source and should not contain sensitive information. Assistive technologies do not announce them; use `aria-*` for accessibility state.

---

