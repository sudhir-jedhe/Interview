# Does overflow: hidden create a new Block Formatting Context (BFC)?

### 18. Does `overflow: hidden` create a new Block Formatting Context (BFC)?

**Yes.** Any value of `overflow` other than `visible` (including `hidden`, `auto`, `scroll`, and `clip`) establishes a new Block Formatting Context. This contains internal floats and prevents vertical margin collapsing with child elements.

---

