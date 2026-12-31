# 4. Design DOM Updates Around WCAG Announcements

---

## Example: Search Results

Bad:

```text
Results Change
Visually Updated
No Announcement
```

Screen reader:

```text
Nothing Happens
```

---

## Better

```jsx
announce(`${count} results found`);
```

`aria-live="polite"` is recommended for most non-urgent updates such as search results or status information. [5](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Guides/Live_regions)[6](https://developer.mozilla.org/en-US/docs/Web/Accessibility/ARIA/Reference/Attributes/aria-live)

---

