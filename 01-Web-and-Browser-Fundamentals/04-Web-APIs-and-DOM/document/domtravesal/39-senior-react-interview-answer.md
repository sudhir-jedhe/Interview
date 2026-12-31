# Senior React Interview Answer

A fully accessible file explorer should use:

```text
role="tree"
role="treeitem"
aria-expanded
aria-selected
```

along with keyboard navigation:

```text
Arrow Up
Arrow Down
Arrow Left
Arrow Right
Enter
Space
```

Focus should be managed using an array of `useRef` references and a **roving tabindex** pattern so that only one tree item is tabbable at a time. This approach is commonly used in enterprise React applications that require WCAG-compliant navigation such as file explorers, folder trees, navigation menus, and document management systems.
