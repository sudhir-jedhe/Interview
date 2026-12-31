# 2. Form Validation (Very Common Interview Question)

### HTML

&lt;div class="form-group"&gt;&nbsp; &lt;input&nbsp;&nbsp;&nbsp; type="email"&nbsp;&nbsp;&nbsp; required&nbsp; /&gt;&lt;/div&gt;![Visualization](../../../Assets/images/extracted/03-2-form-validation-very-common-interview-quest-18ab7913-01.png)

### CSS

```css
.form-group:has(input:invalid) {
  border: 2px solid red;
}

.form-group:has(input:valid) {
  border: 2px solid green;
}
```

No JavaScript needed ✅

***

