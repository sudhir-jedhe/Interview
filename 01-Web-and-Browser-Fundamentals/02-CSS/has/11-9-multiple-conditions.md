# 9. Multiple Conditions

```css
.card:has(
  img
):has(
  button:hover
) {
  border:
    2px solid blue;
}
```

Meaning:

```text
Card contains image
AND
button is hovered
```

***

