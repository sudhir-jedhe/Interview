# What is repaint and when does it happen?

### 13. What is repaint and when does it happen?

**Repaint:** The browser paints pixels onto layers on the screen to reflect visual appearance without altering geometry or layout boundaries.

* **When it happens:** Whenever visual attributes that do not alter layout geometry are updated.
* *Examples:* Modifying `color`, `background-color`, `visibility`, `box-shadow`, `outline`, or `border-style`.
* *Note:* Every reflow triggers a repaint, but a repaint can happen without triggering a reflow.

---

