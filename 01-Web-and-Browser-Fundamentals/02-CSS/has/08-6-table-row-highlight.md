# 6. Table Row Highlight

### HTML

&lt;tr&gt;&nbsp; &lt;td&gt;&nbsp;&nbsp;&nbsp; &lt;input&nbsp;&nbsp;&nbsp;&nbsp;&nbsp; type="checkbox"&nbsp;&nbsp;&nbsp; /&gt;&nbsp; &lt;/td&gt;&nbsp; &lt;td&gt;Sudhir&lt;/td&gt;&lt;/tr&gt;![Visualization](../../../Assets/images/extracted/08-6-table-row-highlight-995327b9-01.png)

### CSS

```css
tr:has(
  input:checked
) {
  background-color:
    lightblue;
}
```

Perfect for:

```text
Data Tables
Grids
Admin Panels
```

***

