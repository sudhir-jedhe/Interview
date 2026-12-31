# 5. Accordion

Attributes:

```text
aria-expanded
aria-controls
```

```jsx
function Accordion() {
  const [open, setOpen] =
    React.useState(false);

  return (
    <>
      <button
        aria-expanded={open}
        aria-controls="panel1"
        onClick={() =>
          setOpen(!open)
        }
      >
        Show Details
      </button>

      <div
        id="panel1"
        hidden={!open}
      >
        React Accessibility
      </div>
    </>
  );
}
```

***

