# 3. Nested Accordions

Real applications often need:

```txt
Section 1
   ├── Subsection A
   ├── Subsection B
   │      └── Subsub 1
   └── Subsection C
```

---

## Data Structure

```js
const items = [
  {
    id: "1",
    title: "React Basics",
    children: [
      {
        id: "1.1",
        title: "JSX",
        content: "JSX is HTML in JS",
      },
      {
        id: "1.2",
        title: "Components",
        children: [
          {
            id: "1.2.1",
            title: "Functional",
            content: "Uses hooks",
          },
          {
            id: "1.2.2",
            title: "Class",
            content: "Uses lifecycle methods",
          },
        ],
      },
    ],
  },
];
```

---

## Update Accordion Component

Recursion is key.

```jsx
export default function Accordion({ item, isOpen, onToggle }) {
  const hasChildren = Array.isArray(item.children);

  return (
    <div className={`accordion ${isOpen ? "open" : ""}`}>
      <button
        className="accordion-header"
        onClick={() => onToggle(item.id)}
        aria-expanded={isOpen}
      >
        {item.title}

        <span>{isOpen ? "−" : "+"}</span>
      </button>

      {isOpen && (
        <div className="accordion-content">
          {hasChildren ? (
            <AccordionGroup items={item.children} allowMultiple={true} />
          ) : (
            item.content
          )}
        </div>
      )}
    </div>
  );
}
```

---

## Nested Rendering

Result:

```txt
▼ React Basics
    ▼ JSX
        JSX is HTML in JS

    ▼ Components
        ▼ Functional
            Uses hooks

        ▼ Class
            Uses lifecycle methods
```

Any depth is supported.

---

## Optional: Indent Children

Add left margin per depth:

```jsx
<AccordionGroup
  items={item.children}
  style={{
    marginLeft: depth * 20,
  }}
/>
```

---

