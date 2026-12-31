# Common ARIA Mistakes

❌ Adding ARIA where native HTML already works

```jsx
<button role="button">
```

(Unnecessary)

***

❌ Hiding focusable elements

```jsx
<div
  aria-hidden="true"
>
  <button>
    Click
  </button>
</div>
```

This issue is specifically called out in accessibility review materials found in your organisation's resources. [\[Addendum 6...framework \| PowerPoint\]](https://persistentsystems.sharepoint.com/sites/EIS-SE-UserExperience/_layouts/15/Doc.aspx?sourcedoc=%7B687A718E-18F6-4990-AA50-928DC8ED9989%7D&file=Addendum%206_Comprehensive%20accessibility%20framework.pptx&action=edit&mobileredirect=true&DefaultItemOpen=1)

***

❌ Using ARIA without keyboard support

```jsx
<div role="button">
```

Must also support:

```jsx
tabIndex
onKeyDown
```

***

