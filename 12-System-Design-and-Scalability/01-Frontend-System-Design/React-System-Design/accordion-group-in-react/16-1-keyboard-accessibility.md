# 1. Keyboard Accessibility

## Why Important?

Users must interact with the accordion using:

```txt
Tab       → Move focus
Space     → Toggle
Enter     → Toggle
ArrowDown → Next Accordion
ArrowUp   → Previous Accordion
Home      → Jump to First
End       → Jump to Last
```

This aligns with:

```txt
WCAG 2.1
ARIA Authoring Practices
Screen Readers
```

---

## Approach

Add:

✅ `tabIndex`

✅ `role="button"`

✅ Focus management

✅ Keyboard handler

---

## Add Refs

Store all accordion header refs.

```jsx
const headerRefs = useRef([]);
```

---

## Update AccordionGroup

```jsx
function handleKeyNavigation(event, index) {
  switch (event.key) {
    case "ArrowDown":
      event.preventDefault();

      focusItem(index + 1);
      break;

    case "ArrowUp":
      event.preventDefault();

      focusItem(index - 1);
      break;

    case "Home":
      focusItem(0);
      break;

    case "End":
      focusItem(items.length - 1);
      break;

    default:
      break;
  }
}

function focusItem(index) {
  const total = items.length;

  const nextIndex = (index + total) % total;

  headerRefs.current[nextIndex]?.focus();
}
```

---

## Update Accordion Header

Add keyboard support:

```jsx
<button
  ref={(el) => (headerRefs.current[index] = el)}
  className="accordion-header"
  role="button"
  tabIndex={0}
  aria-expanded={isOpen}
  aria-controls={`content-${item.id}`}
  onClick={() => onToggle(item.id)}
  onKeyDown={(e) => {
    if (e.key === " " || e.key === "Enter") {
      e.preventDefault();
      onToggle(item.id);
    }

    handleKeyNavigation(e, index);
  }}
>
  {item.title}
</button>
```

---

## Behaviour Example

Focus on Item 1.

Press:

```txt
Enter
```

Result:

```txt
Item 1 expands
```

Press:

```txt
ArrowDown
```

Result:

```txt
Focus moves to Item 2
```

Press:

```txt
End
```

Result:

```txt
Focus jumps to Last item
```

---

## Add Focus Styling

```css
.accordion-header:focus {
  outline: 2px solid #2563eb;
  outline-offset: 2px;
}
```

Visible focus is critical for accessibility.

---

