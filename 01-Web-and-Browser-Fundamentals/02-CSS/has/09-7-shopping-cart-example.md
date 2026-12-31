# 7. Shopping Cart Example

### React

```jsx
<div className="product">
  <input
    type="checkbox"
  />

  <h3>MacBook Pro</h3>
</div>
```

### CSS

```css
.product:has(
  input:checked
) {
  border:
    3px solid green;
}
```

***

