# 3. Centralised Live Region Announcer

Problem:

```text
Data Loaded
Toast Shown
Validation Error
Search Results Updated
```

Screen readers may not know about dynamic changes.

---

<details><summary>Show Solution</summary>


Create:

```html
<div aria-live="polite" id="announcer"></div>
```

Dynamic updates that occur without page reloads should be announced through ARIA live regions so assistive technologies can detect them. [5](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)[6](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live)[7](https://developer.mozilla.org.cach3.com/en-US/docs/Web/Accessibility/ARIA/ARIA_Live_Regions)

---


</details>

## React Service

```jsx
function announce(message) {
  const region = document.getElementById("announcer");

  region.textContent = "";

  requestAnimationFrame(() => {
    region.textContent = message;
  });
}
```

Usage:

```jsx
announce("Search results loaded");
```

---

