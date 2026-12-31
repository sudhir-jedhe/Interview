# 3. Highlight Card When Button is Hovered

### React

```jsx
<div className="card">
  <h3>React Course</h3>

  <button>
    Enrol
  </button>
</div>
```

### CSS

```css
.card:has(button:hover) {
  transform: scale(1.05);
  box-shadow:
    0 4px 12px rgba(0,0,0,.2);
}
```

When user hovers button:

```text
Whole card gets highlighted
```

***

