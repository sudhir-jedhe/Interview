# 4. Associating Related Controls with WAI-ARIA

Sometimes visual design prevents use of `<fieldset>`.

Use:

role="group"![Visualization](../../../../Assets/images/extracted/33-4-associating-related-controls-with-wai-aria-96da3897-01.png)

with:

aria-labelledby![Visualization](../../../../Assets/images/extracted/33-4-associating-related-controls-with-wai-aria-96da3897-02.png)

***

## Example

&lt;div&nbsp; role="group"&nbsp; aria-labelledby="contact-label"&gt;&nbsp; &lt;h3 id="contact-label"&gt;&nbsp;&nbsp;&nbsp; Preferred Contact Method&nbsp; &lt;/h3&gt;&nbsp; &lt;input&nbsp;&nbsp;&nbsp; type="radio"&nbsp;&nbsp;&nbsp; name="contact"&nbsp; /&gt;&nbsp; &lt;input&nbsp;&nbsp;&nbsp; type="radio"&nbsp;&nbsp;&nbsp; name="contact"&nbsp; /&gt;&lt;/div&gt;![Visualization](../../../../Assets/images/extracted/33-4-associating-related-controls-with-wai-aria-96da3897-03.png)

***

## React Example

```jsx
<div
  role="group"
  aria-labelledby="skills-title"
>
  <h3 id="skills-title">
    Skills
  </h3>

  <label>
    <input type="checkbox" />
    React
  </label>

  <label>
    <input type="checkbox" />
    Node
  </label>
</div>
```

***

