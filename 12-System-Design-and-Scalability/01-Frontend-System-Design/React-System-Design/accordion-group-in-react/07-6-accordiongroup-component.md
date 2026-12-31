# 6. AccordionGroup Component

Supports both single and multiple modes.

```jsx
import { useState } from "react";
import Accordion from "./Accordion";

export default function AccordionGroup({ items, allowMultiple = false }) {
  const [openItems, setOpenItems] = useState([]);

  function handleToggle(id) {
    if (allowMultiple) {
      setOpenItems((prev) =>
        prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
      );
    } else {
      setOpenItems((prev) => (prev.includes(id) ? [] : [id]));
    }
  }

  return (
    <div className="accordion-group">
      {items.map((item) => (
        <Accordion
          key={item.id}
          item={item}
          isOpen={openItems.includes(item.id)}
          onToggle={handleToggle}
        />
      ))}
    </div>
  );
}
```

---

