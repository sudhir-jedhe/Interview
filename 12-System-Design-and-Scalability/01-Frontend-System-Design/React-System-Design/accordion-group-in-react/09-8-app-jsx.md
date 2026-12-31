# 8. App.jsx

```jsx
import AccordionGroup from "./accordion/AccordionGroup";
import "./styles.css";

const faqItems = [
  {
    id: "1",
    title: "What is React?",
    content: "React is a JavaScript library used to build UIs.",
  },
  {
    id: "2",
    title: "What are React Hooks?",
    content:
      "Hooks let you use state and lifecycle features in function components.",
  },
  {
    id: "3",
    title: "What is JSX?",
    content: "JSX is a syntax extension for JavaScript.",
  },
];

export default function App() {
  return (
    <div className="container">
      <h1>FAQ</h1>

      <AccordionGroup items={faqItems} allowMultiple={false} />
    </div>
  );
}
```

---

