# 2. `fieldset` vs ARIA Grouping

## Preferred Option: `fieldset` + `legend`

```jsx
<fieldset>
  <legend>
    Preferred Contact Method
  </legend>

  <label>
    <input type="radio" />
    Email
  </label>

  <label>
    <input type="radio" />
    Phone
  </label>
</fieldset>
```

### Advantages

✅ Native HTML semantics

✅ Better browser support

✅ Better screen reader support

✅ No additional ARIA required

✅ Recommended by WCAG

***

## ARIA Grouping

```jsx
<div
  role="group"
  aria-labelledby="contact-heading"
>
```

### Advantages

✅ Works when HTML structure prevents fieldset usage

✅ Flexible layout options

✅ Can group custom controls

***

### Limitations

❌ Requires extra ARIA attributes

❌ More developer responsibility

❌ Easier to implement incorrectly

❌ Native semantics are generally stronger

***

## Interview Answer

### Use `fieldset`

When controls belong to:

- Radio groups
- Checkbox groups
- Address forms
- Payment forms
- Survey questions

### Use ARIA Grouping

Only when:

- Custom widgets exist
- UI library restricts markup
- Native fieldset cannot be used

***

