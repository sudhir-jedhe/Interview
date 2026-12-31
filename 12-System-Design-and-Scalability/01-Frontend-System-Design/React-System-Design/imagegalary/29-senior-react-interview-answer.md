# Senior React Interview Answer

> For search, I use a debounced input to avoid firing API calls on every keystroke. For the lightbox, I add keyboard support using `Escape`, `ArrowLeft`, and `ArrowRight`, along with `role="dialog"` and `aria-modal` for accessibility. For large image collections, I implement infinite scrolling using the `IntersectionObserver` API instead of scroll listeners because it is more efficient and avoids unnecessary calculations. I also combine lazy loading (`loading="lazy"`), React.memo, and virtualization for galleries containing thousands of images.

