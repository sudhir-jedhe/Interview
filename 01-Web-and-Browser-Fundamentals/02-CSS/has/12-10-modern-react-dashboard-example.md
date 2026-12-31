# 10. Modern React Dashboard Example

### JSX

```jsx
<div className="widget">
  <input
    type="checkbox"
  />

  <div className="content">
    Dashboard Widget
  </div>
</div>
```

### CSS

```css
.widget {
  padding: 1rem;
  border: 1px solid #ddd;
}

.widget:has(
  input:checked
) {
  border-color: green;
  background: #f0fdf4;
}
```

***

