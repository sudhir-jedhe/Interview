# Why CSS Reset is useful vs. How Normalize.css works

### 8. Why CSS Reset is useful vs. How Normalize.css works

* **CSS Reset (e.g., Eric Meyer's Reset):**
* **Goal:** Strips away *all* default browser styles (margins, paddings, borders, list styles, heading font sizes) down to a uniform, unstyled baseline.
* **Drawback:** Requires re-declaring basic styles for elements like `<strong>`, `<ul>`, and `<h1>`.

* **Normalize.css:**
* **Goal:** Preserves useful browser default styling rather than erasing it.
* **How it works:** Normalizes inconsistencies between browser user-agent stylesheets (e.g., fixing form element alignment, default line-heights, standardizing font smoothing across OSs) and fixes common cross-browser rendering bugs without blanket-zeroing styles.

---

