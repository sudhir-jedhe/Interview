# Senior React Interview Answer

> In React, DOM traversal should be minimised and performed through `useRef` when necessary. Event delegation combined with `closest()` is an efficient way to handle interactions in large lists because a single parent listener can manage all child events. `useRef` is commonly used for focus management, scrolling, element measurement, drag-and-drop behaviour, and third-party integrations. Best practices include preferring React state over direct DOM manipulation, avoiding `querySelector`, using `closest()` for ancestor lookups, and ensuring refs are accessed only after components have mounted.
Yes. A **File Explorer** is one of the best real-world examples of **DOM navigation + keyboard accessibility + focus management** in React.

Think about Windows Explorer:

```text
Folder
 ├── Documents
 ├── Images
 └── Videos
```

Users should be able to:

✅ Navigate using Arrow Keys

✅ Focus folders/files

✅ Expand/collapse folders

✅ Tab correctly

✅ Screen readers announce selection

✅ Avoid mouse dependency (WCAG)

***

