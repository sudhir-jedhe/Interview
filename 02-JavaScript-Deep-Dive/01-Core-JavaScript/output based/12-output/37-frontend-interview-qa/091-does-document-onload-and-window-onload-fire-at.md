# Does document.onload and window.onload fire at the same time?

### 2. Does `document.onload` and `window.onload` fire at the same time?

* **`document.onload`** does not reliably exist as a standard event on the HTML `document` object across browsers (it typically fails silently or does not fire).
* The event meant for the document is **`DOMContentLoaded`** (attached via `document.addEventListener('DOMContentLoaded', fn)`), which fires as soon as the HTML parsing is complete and the DOM tree is built, **without** waiting for stylesheets, images, and subframes to finish loading.
* **`window.onload`** fires much later: only after the HTML document, all external stylesheets, scripts, images, and embedded iframes have **completely finished downloading**.

---

