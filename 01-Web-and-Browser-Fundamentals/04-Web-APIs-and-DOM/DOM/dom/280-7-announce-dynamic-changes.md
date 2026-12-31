# 7. Announce Dynamic Changes

If DOM changes without moving focus:

```text
Search Results Updated
Toast Appears
Validation Message Added
```

use a live region.

```html
<div aria-live="polite"></div>
```

Dynamic updates should be communicated via ARIA live regions so assistive technologies can announce changes.

---

# 8. Avoid Focusing Hidden Elements

Bad:

```html
<button aria-hidden="true"></button>
```

Accessibility guidance explicitly warns against hidden focusable elements.

---

