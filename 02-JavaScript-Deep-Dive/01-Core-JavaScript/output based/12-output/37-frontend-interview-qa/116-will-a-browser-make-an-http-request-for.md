# Will a browser make an HTTP request for the following cases?

### 7. Will a browser make an HTTP request for the following cases?

* **Case A: `<img src="image.png" style="display: none;">**`
**Yes.** Even if hidden, the HTML parser encounters the `src` attribute and initiates the fetch immediately unless native `loading="lazy"` is used and the element is outside the viewport.
* **Case B: `<div style="display: none;"><img src="image.png"></div>**`
**Yes.** Sibling/descendant tags inside `display: none` elements still fire network requests during DOM construction.
* **Case C: CSS `background-image: url('bg.png');` on an element with `display: none;**`
**No.** Browsers build the render tree before downloading CSS background images. Elements with `display: none` are excluded from the render tree, so the image is not fetched.
* **Case D: `<link rel="prefetch" href="next-page.js">**`
**Yes.** It initiates a low-priority background request during browser idle time to populate the HTTP cache.
* **Case E: Empty `src` attribute (`<img src="">`)**
**Yes (in older browsers) / No (in modern engines).** Historically, an empty `src` caused the browser to reload the current page document itself. Modern HTML specifications forbid this behavior, treating empty strings as non-requests.

---

