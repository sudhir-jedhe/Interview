# Option 1: Pure CSS Transitions

## Option 1: Pure CSS Transitions

Add:

```css
.modal {
  opacity: 0;
  transform: scale(0.9);
  transition:
    opacity 0.2s ease,
    transform 0.2s ease;
}

.modal.open {
  opacity: 1;
  transform: scale(1);
}
```

---

Add `open` class dynamically:

```js
const [isOpen, setIsOpen] = useState(false);

useEffect(() => {
  setIsOpen(true);

  return () => {
    setIsOpen(false);
  };
}, []);
```

Then:

```js
<div className={`modal ${isOpen ? "open" : ""}`} />
```

---

## Add Backdrop Animation

```css
.backdrop {
  background: rgba(0, 0, 0, 0);

  transition: background 0.2s ease;
}

.backdrop.open {
  background: rgba(0, 0, 0, 0.6);
}
```

---
