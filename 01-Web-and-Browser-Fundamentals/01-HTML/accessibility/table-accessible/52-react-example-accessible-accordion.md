# React Example (Accessible Accordion)

```js
function Accordion() {
  const [open, setOpen] = useState(false);

  return (
    <>
      <button
        aria-expanded={open}
        aria-controls="panel"
        onClick={() => setOpen(!open)}
      >
        Show Details
      </button>

      <div id="panel" hidden={!open}>
        Content Here
      </div>
    </>
  );
}
```

---
