# Tree Structure Example

```text
Root
 ├── Documents
 │     ├── Resume.pdf
 │     └── Notes.docx
 │
 └── Images
       ├── Cat.jpg
       └── Dog.jpg
```

Accessibility Roles:

```js
role = "tree";

role = "treeitem";

aria - expanded;

aria - selected;
```

Example

```js
<div role="treeitem" aria-expanded="true">
  Documents
</div>
```

Screen Reader:

```text
Documents Expanded
```

---
