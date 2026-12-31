# Text Shadows vs. Box Shadows

### 9. Text Shadows vs. Box Shadows

#### `text-shadow`

Applies shadow effects strictly to text glyphs:

* **Syntax:** `text-shadow: <offset-x> <offset-y> <blur-radius> <color>;`
* *Note:* Does not accept a `spread-radius` or an `inset` keyword.

#### `box-shadow`

Applies shadow effects to an element's structural bounding box (following its `border-radius`):

* **Syntax:** `box-shadow: [inset] <offset-x> <offset-y> <blur-radius> <spread-radius> <color>;`
* **`inset`:** Renders the shadow inside the frame rather than casting outward.
* **`spread-radius`:** Expands or contracts the shadow footprint before blur is applied.
* **Stacking:** Both properties support comma-separated lists to build realistic, layered elevation effects (e.g., Material elevation scales).

## [JavaScript: Algorithm Beginners Level](http://www.thatjsdude.com/interview/js1.html)

20 questions and answers (for beginners)
__________________

