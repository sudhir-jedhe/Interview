# 7. Tree View (Nested Tree)

Attributes:

```text
role="tree"
role="treeitem"
aria-expanded
```

```jsx
function TreeView() {
  const [open, setOpen] =
    React.useState(false);

  return (
    <ul role="tree">
      <li
        role="treeitem"
        aria-expanded={open}
      >
        <button
          onClick={() =>
            setOpen(!open)
          }
        >
          Frontend
        </button>

        {open && (
          <ul role="group">
            <li role="treeitem">
              React
            </li>

            <li role="treeitem">
              Angular
            </li>
          </ul>
        )}
      </li>
    </ul>
  );
}
```

***

