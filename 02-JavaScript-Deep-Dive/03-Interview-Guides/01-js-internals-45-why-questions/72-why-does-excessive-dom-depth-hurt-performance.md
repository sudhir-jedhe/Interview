# Why does excessive DOM depth hurt performance?

## **27. Why does excessive DOM depth hurt performance?**

Deep DOM trees can increase the work involved in:

- Style calculation.
- Layout.
- Accessibility-tree processing.
- DOM traversal.
- Browser memory management.

Example:

```html
<div>
  <div>
    <div>
      <div>
        <div>Restaurant</div>
      </div>
    </div>
  </div>
</div>
```

Prefer simpler markup with meaningful semantic elements.

However, depth alone isn't a reliable performance metric. DOM size, selector complexity, layout dependencies, and actual browser work matter more.

