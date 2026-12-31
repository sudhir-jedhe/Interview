# Will  be responsive when the browser window is resized/dragged?

### 9. Will `<p style="font-size: 10rem">` be responsive when the browser window is resized/dragged?

**No.** `rem` units resolve against the root element's font size (`html { font-size }`). Resizing or dragging the browser window width does not alter the root font size unless an explicit `@media` query or fluid viewport calculation (`clamp()`, `vw`) adjusts the root element.

---

