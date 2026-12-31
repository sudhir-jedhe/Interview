# 1.2 Provide Meaningful Labels

Every interactive element must have a label.

### Text Buttons

&lt;button&gt;Delete&lt;/button&gt;![Visualization](../../../../Assets/images/extracted/12-1-2-provide-meaningful-labels-0535cdf4-01.png)

Screen readers announce "Delete button".

### Icon-Only Buttons

Must include `aria-label`:

```jsx
<button aria-label="Close menu">
  <X />
</button>
```

Otherwise, screen readers say "button".

### Images

Company logo![Visualization](../../../../Assets/images/extracted/12-1-2-provide-meaningful-labels-0535cdf4-02.png)

Decorative images:

decoration.png![Visualization](../../../../Assets/images/extracted/12-1-2-provide-meaningful-labels-0535cdf4-03.png)

Empty alt hides them from screen readers.

---

