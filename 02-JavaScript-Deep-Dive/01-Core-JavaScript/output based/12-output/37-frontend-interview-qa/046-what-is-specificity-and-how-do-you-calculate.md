# What is Specificity and how do you calculate it?

### 27. What is Specificity and how do you calculate it?

Specificity determines which CSS declaration applies when multiple rules match the same element. It is calculated as a 3-column tuple `(A, B, C)`:

1. **A (IDs):** Count of ID selectors (`#header`).
2. **B (Classes, Attributes, Pseudo-classes):** Count of `.class`, `[type="text"]`, and `:hover` (excluding `:not()`, `:is()`, `:where()`, but counting their arguments).
3. **C (Type selectors and Pseudo-elements):** Count of tag names (`div`, `p`) and pseudo-elements (`::before`, `::after`).

*Inline styles* override `(A, B, C)`. The `!important` flag overrides all standard cascading layers and specificity weights.

---

