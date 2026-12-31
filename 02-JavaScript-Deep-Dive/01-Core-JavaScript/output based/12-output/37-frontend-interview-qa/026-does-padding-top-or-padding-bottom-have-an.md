# Does padding-top or padding-bottom have an effect on inline elements?

### 7. Does `padding-top` or `padding-bottom` have an effect on inline elements?

**Visually yes, structurally no.** The padding increases the background and border area vertically, but it does **not** push adjacent lines apart or affect line height. It simply bleeds into adjacent lines of text without altering the line box flow.

---

