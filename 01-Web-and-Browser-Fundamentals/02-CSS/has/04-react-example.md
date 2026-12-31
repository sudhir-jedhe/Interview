# React Example

```jsx
function Form() {
  return (
    <div className="form-group">
      <input
        type="email"
        required
      />
    </div>
  );
}
```

```css
.form-group:has(input:invalid) {
  background: #fee2e2;
}

.form-group:has(input:valid) {
  background: #dcfce7;
}
```

***

