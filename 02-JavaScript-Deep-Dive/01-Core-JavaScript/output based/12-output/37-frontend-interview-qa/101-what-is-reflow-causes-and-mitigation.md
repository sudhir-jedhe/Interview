# What is reflow? Causes and mitigation

### 12. What is reflow? Causes and mitigation

**Reflow (Layout):** The process where the browser calculates the geometric dimensions, positions, and shapes of all elements in the render tree.

* **Causes of Reflow:**
* Adding, removing, or reordering DOM nodes.
* Resizing the browser window or changing font family/size.
* Mutating styles that affect geometry: `width`, `height`, `margin`, `padding`, `display`, `top`, `left`, `border`.
* Reading layout metrics right after mutating styles (**Forced Synchronous Layout / Layout Thrashing**): e.g., reading `offsetWidth`, `clientHeight`, `scrollTop`, or calling `getBoundingClientRect()`.

* **How to Reduce Reflow:**
* Batch DOM writes using `DocumentFragment` or `requestAnimationFrame`.
* Avoid querying geometry immediately after setting layout properties.
* Animate using `transform` and `opacity` instead of `top`/`left`/`width` (compositor-only, zero reflow).
* Use `display: none` off-screen while performing batch modifications.

---

