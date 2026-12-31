# Returning Focus After Modal Close

```jsx
const triggerRef = useRef();

function openModal() {
  setOpen(true);
}

function closeModal() {
  setOpen(false);

  triggerRef.current.focus();
}
```

This preserves keyboard context and prevents users from becoming "lost" after closing the modal.

---

