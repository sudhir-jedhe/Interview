# 1. Style Parent When Child Exists

### HTML

&lt;div class="card"&gt;&nbsp; &lt;button&gt;Save&lt;/button&gt;&lt;/div&gt;![Visualization](../../../Assets/images/extracted/02-1-style-parent-when-child-exists-2f0b8805-01.png)

### CSS

```css
.card:has(button) {
  border: 2px solid green;
}
```

Output:

```text
Card gets green border because it contains a button.
```

***

