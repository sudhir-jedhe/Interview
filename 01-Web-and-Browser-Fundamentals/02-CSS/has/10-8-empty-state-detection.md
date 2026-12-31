# 8. Empty State Detection

### HTML

&lt;div class="results"&gt;&lt;/div&gt;![Visualization](../../../Assets/images/extracted/10-8-empty-state-detection-c23f8d97-01.png)

### CSS

```css
.results:not(:has(*)) {
  display: flex;
  justify-content: center;
}
```

Meaning:

```text
If results has no child elements
```

apply styles.

***

