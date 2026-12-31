# How to apply CSS rules specific to a media?

### 19. How to apply CSS rules specific to a media?

1. **In CSS using `@media`:**

```css
@media print {
  header, footer { display: none; }
}
@media screen and (max-width: 768px) {
  .sidebar { display: none; }
}

```

1. **In HTML `<link>` tag:**

```html
<link rel="stylesheet" href="print.css" media="print">

```

---

