# Interview Answer

### When should you use Event Delegation?

```text
Large Lists
Tables
Dynamic Content
Menus
File Explorers
Tree Views
```

### When should you use stopPropagation?

```text
Nested Buttons
Cards with Actions
Modals
Dropdown Menus
Context Menus
Prevent Parent Click Events
```

### One-line Senior React Answer

> Event delegation improves performance by handling events through a common parent instead of attaching listeners to every child. `stopPropagation()` prevents an event from continuing through the bubbling phase, which is useful when child components should handle an interaction without triggering parent handlers. React supports bubbling by default and provides a synthetic event system to manage events efficiently.

These three are frequently asked together in JavaScript and React interviews.

