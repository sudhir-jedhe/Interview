# Senior React Interview Answer

A file explorer is a classic example of **DOM navigation with accessibility**. In React, focus should be managed using `useRef` rather than direct DOM traversal. An accessible file tree uses:

```text
role="tree"
role="treeitem"
aria-expanded
aria-selected
```

combined with keyboard navigation:

```text
Arrow Keys
Enter
Space
```

A common implementation stores item references in an array of refs and uses a **roving tabindex** pattern so only the active item is focusable. Event delegation with `closest()` can be used to handle clicks efficiently while keeping the component WCAG-compliant and keyboard accessible.

