# 7. Accordion Component

```jsx
export default function Accordion({ item, isOpen, onToggle }) {
  return (
    <div className={`accordion ${isOpen ? "open" : ""}`}>
      <button
        className="accordion-header"
        onClick={() => onToggle(item.id)}
        aria-expanded={isOpen}
        aria-controls={`content-${item.id}`}
      >
        <span>{item.title}</span>

        <span className="icon">{isOpen ? "−" : "+"}</span>
      </button>

      <div
        id={`content-${item.id}`}
        role="region"
        className="accordion-content"
        style={{
          maxHeight: isOpen ? "400px" : "0px",
        }}
      >
        <div className="content-inner">{item.content}</div>
      </div>
    </div>
  );
}
```

---

