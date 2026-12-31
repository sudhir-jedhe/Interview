# Preferred Animation Properties

```css
transform
opacity
```

Example:

```css
.card {
  transition:
    transform .3s ease;
}

.card:hover {
  transform:
    translateY(-10px);
}
```

Transform and opacity animations are generally preferred because they avoid triggering layout recalculations.

***

