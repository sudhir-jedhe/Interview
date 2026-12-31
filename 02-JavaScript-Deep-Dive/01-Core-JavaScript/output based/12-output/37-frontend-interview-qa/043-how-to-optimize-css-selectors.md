# How to optimize CSS selectors?

### 24. How to optimize CSS selectors?

* **Keep selectors short:** Avoid deep nesting like `div.sidebar ul li a.active` (browsers parse selectors **right-to-left**).
* **Target classes directly:** Prefer `.nav-link-active` over descendant chains.
* **Avoid universal selectors (`*`) in compound rules:** e.g., `.container *`.
* **Favor flat specificity:** Use modern utility selectors like `:where()` to drop selector specificity to zero when building design system primitives.

---

