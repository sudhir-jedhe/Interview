# Implement drag and drop functionality

## **45. Implement drag and drop functionality**

```javascript
import { useState } from "react";

function DragDrop() {
  const [items, setItems] = useState([
    { id: 1, name: "Pizza" },
    { id: 2, name: "Burger" },
  ]);

  const [dropped, setDropped] = useState([]);

  function handleDrop(event) {
    event.preventDefault();

    const id = Number(event.dataTransfer.getData("text/plain"));

    const item = items.find((item) => item.id === id);

    if (!item) return;

    setItems((previous) => previous.filter((item) => item.id !== id));

    setDropped((previous) => [...previous, item]);
  }

  return (
    <div>
      <div>
        {items.map((item) => (
          <div
            key={item.id}
            draggable
            onDragStart={(event) => {
              event.dataTransfer.setData("text/plain", String(item.id));
            }}
          >
            {item.name}
          </div>
        ))}
      </div>

      <div
        onDragOver={(event) => event.preventDefault()}
        onDrop={handleDrop}
        style={{
          border: "2px dashed gray",
          padding: 30,
        }}
      >
        Drop items here
        {dropped.map((item) => (
          <p key={item.id}>{item.name}</p>
        ))}
      </div>
    </div>
  );
}
```

**Production improvements:**

- Keyboard accessibility.
- Touch support.
- Drag preview.
- Drop validation.
- Duplicate prevention.
- Focus management.

