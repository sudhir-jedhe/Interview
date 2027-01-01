# Method 1: Named Prop Slots (Simple & Standard)

### Method 1: Named Prop Slots (Simple & Standard)

The simplest way to implement slots in React is by defining props that accept `React.ReactNode`.

#### Component: `Card.jsx`

```js
import React from "react";

export function Card({ header, footer, children }) {
  return (
    <div className="border rounded-lg shadow-md p-4 bg-white dark:bg-gray-800">
      {/* Header Slot */}
      {header && <div className="border-b pb-2 mb-3">{header}</div>}

      {/* Main Default Slot */}
      <div className="py-2">{children}</div>

      {/* Footer Slot */}
      {footer && <div className="border-t pt-2 mt-3">{footer}</div>}
    </div>
  );
}
```

#### Usage

```js
<Card
  header={<h2 className="text-xl font-bold">Card Title</h2>}
  footer={
    <div className="flex justify-end gap-2">
      <button className="px-3 py-1 bg-gray-200 rounded">Cancel</button>
      <button className="px-3 py-1 bg-blue-600 text-white rounded">
        Submit
      </button>
    </div>
  }
>
  <p>This is the main body content passed via the default children slot.</p>
</Card>
```

---
