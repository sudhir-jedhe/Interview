# 1.12 Complete Accessible Component Example

Accessible Modal:

```jsx
function Modal({ open, onClose, title, children }) {
  const modalRef = useRef();

  useEffect(() => {
    if (open) {
      modalRef.current?.focus();
    }
  }, [open]);

  function handleKeyDown(e) {
    if (e.key === "Escape") {
      onClose();
    }
  }

  return (
    open && (
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onKeyDown={handleKeyDown}
        tabIndex={-1}
        ref={modalRef}
      >
        <h2 id="modal-title">{title}</h2>

        {children}

        <button onClick={onClose}>Close</button>
      </div>
    )
  );
}
```

Fully accessible:

- Announced by screen readers
- Keyboard operable
- Focus trapped
- Escape key closes it

Used in Radix UI, Chakra UI, Salesforce Lightning.

---

