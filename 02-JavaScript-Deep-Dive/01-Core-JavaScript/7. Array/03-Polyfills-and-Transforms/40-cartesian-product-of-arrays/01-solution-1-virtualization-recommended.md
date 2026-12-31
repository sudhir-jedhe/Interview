# Solution 1 – Virtualization (recommended)

### **Solution 1 – Virtualization (recommended)**

Render only the visible items rather than all 100,000.

Libraries include:

- `react-window`
- `@tanstack/react-virtual`

Example using `@tanstack/react-virtual`:

```javascript
import React, { useRef } from 'react';
import { useVirtualizer } from '@tanstack/react-virtual';

function ProductList({ products }) {
    const parentRef = useRef(null);

    const virtualizer = useVirtualizer({
        count: products.length,
        getScrollElement: () => parentRef.current,
        estimateSize: () => 50,
        overscan: 5
    });

    return (
        <div
            ref={parentRef}
            style={{
                height: '500px',
                overflow: 'auto'
            }}
        >
            <div
                style={{
                    height: `${virtualizer.getTotalSize()}px`,
                    position: 'relative'
                }}
            >
                {virtualizer.getVirtualItems().map(item => (
                    <div
                        key={products[item.index].id}
                        style={{
                            position: 'absolute',
                            top: 0,
                            left: 0,
                            width: '100%',
                            height: `${item.size}px`,
                            transform: `translateY(${item.start}px)`
                        }}
                    >
                        {products[item.index].name}
                    </div>
                ))}
            </div>
        </div>
    );
}
```

This example assumes fixed-height rows of approximately 50 pixels.

**Virtualization concept**

Illustrative viewport showing a small visible section of a much larger list.

Items above viewport (not rendered)

**Product 101**

Visible

**Product 102**

Visible

**Product 103**

Visible

**Product 104**

Visible

**Product 105**

Visible

Remaining items (not rendered)

Only visible rows and a small overscan region need to be mounted.

