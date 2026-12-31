# Why does compositing improve animation performance?

## **33. Why does compositing improve animation performance?**

Compositing combines independently rendered layers into the final screen image.

Some animations can update a composited layer without requiring layout or repaint of the entire page.

For example:

```css
.card {
  transform: translateX(100px);
}
```

This can often be handled efficiently by the compositor.

Not every transform automatically creates a separate layer, and excessive layers can also consume memory.

