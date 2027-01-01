# Method 2: Compound Component Slots (Vue-style JSX syntax)

### Method 2: Compound Component Slots (Vue-style JSX syntax)

If you want a syntax that feels closer to Vue's `<template #slotName>`, you can create sub-components and filter `children` by their component type.

#### Component: `CardSlots.jsx`

```js
import React from "react";

// 1. Define Slot sub-components
export function CardHeader({ children }) {
  return <>{children}</>;
}

export function CardBody({ children }) {
  return <>{children}</>;
}

export function CardFooter({ children }) {
  return <>{children}</>;
}

// 2. Main Parent Component that sorts children into slots
export function CardCompound({ children }) {
  const childrenArray = React.Children.toArray(children);

  // Find specific slot components by type
  const header = childrenArray.find((child) => child.type === CardHeader);
  const footer = childrenArray.find((child) => child.type === CardFooter);

  // Anything not in Header or Footer goes into the body slot
  const body = childrenArray.filter(
    (child) => child.type !== CardHeader && child.type !== CardFooter,
  );

  return (
    <div className="border rounded-lg shadow-md p-4 bg-white dark:bg-gray-800">
      {header && <div className="border-b pb-2 mb-3">{header}</div>}
      <div className="py-2">{body}</div>
      {footer && <div className="border-t pt-2 mt-3">{footer}</div>}
    </div>
  );
}

// Attach slots to main component
CardCompound.Header = CardHeader;
CardCompound.Body = CardBody;
CardCompound.Footer = CardFooter;
```

#### Usage

```js
<CardCompound>
  <CardCompound.Header>
    <h2 className="text-xl font-bold">Compound Slot Title</h2>
  </CardCompound.Header>

  <p>Main content inside the body slot.</p>

  <CardCompound.Footer>
    <button className="px-3 py-1 bg-blue-600 text-white rounded">Action</button>
  </CardCompound.Footer>
</CardCompound>
```

---
