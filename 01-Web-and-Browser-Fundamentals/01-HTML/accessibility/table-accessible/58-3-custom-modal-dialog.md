# 3. Custom Modal Dialog

### ARIA Roles

```text
role="dialog"
aria-modal="true"
```

```jsx
function Modal({
  isOpen,
  onClose
}) {
  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="dialog-title"
      className="modal"
    >
      <h2 id="dialog-title">
        Delete User
      </h2>

      <p>
        Are you sure?
      </p>

      <button>
        Confirm
      </button>

      <button
        onClick={onClose}
      >
        Cancel
      </button>
    </div>
  );
}
```

***

