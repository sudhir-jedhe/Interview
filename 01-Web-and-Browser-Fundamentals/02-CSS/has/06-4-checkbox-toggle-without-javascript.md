# 4. Checkbox Toggle Without JavaScript

### HTML

&lt;div class="settings"&gt;&nbsp; &lt;input&nbsp;&nbsp;&nbsp; type="checkbox"&nbsp;&nbsp;&nbsp; id="dark"&nbsp; /&gt;&nbsp; &lt;label for="dark"&gt;&nbsp;&nbsp;&nbsp; Dark Mode&nbsp; &lt;/label&gt;&lt;/div&gt;![Visualization](../../../Assets/images/extracted/06-4-checkbox-toggle-without-javascript-63384986-01.png)

### CSS

```css
.settings:has(
  input:checked
) {
  background: black;
  color: white;
}
```

***

# React Example

```jsx
<div className="settings">
  <input
    type="checkbox"
    id="dark"
  />

  <label htmlFor="dark">
    Dark Mode
  </label>
</div>
```

***

