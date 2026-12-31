# Multiple &nbsp; vs. CSS Best Practice (10.48.38 PM.jpg)

### 3. Multiple `&nbsp;` vs. CSS Best Practice (`10.48.38 PM.jpg`)

```html
<span>JS &nbsp;&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; is Great.</span>

```

* **The Problem:** Using multiple `&nbsp;` (non-breaking spaces) for layout, margins, or indentation creates rigid, non-responsive HTML that breaks screen-reader readability.
* **CSS Solutions:**
* Use **`margin`** / **`padding`** or CSS Grid/Flexbox `gap`.
* Use CSS property **`white-space: pre-wrap;`** to preserve natural spaces.
* Use **`word-spacing`** or **`text-indent`**.

---

