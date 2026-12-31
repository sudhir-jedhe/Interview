# React Example (Accessible Accordion)

```jsx
function Accordion() {
  const [open, setOpen] =
    useState(false);

  return (
    <>
      <button
        aria-expanded={open}
        aria-controls="panel"
        onClick={() =>
          setOpen(!open)
        }
      >
        Show Details
      </button>

      <div
        id="panel"
        hidden={!open}
      >
        Content Here
      </div>
    </>
  );
}
```

***

