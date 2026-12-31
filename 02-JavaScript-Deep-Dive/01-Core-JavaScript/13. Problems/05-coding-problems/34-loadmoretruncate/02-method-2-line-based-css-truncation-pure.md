# Method 2: Line-Based CSS Truncation (Pure CSS -webkit-line-clamp)

### Method 2: Line-Based CSS Truncation (Pure CSS `-webkit-line-clamp`)

If you want to truncate based on **number of visible lines** (e.g., clamp at 3 lines) rather than character length, CSS `-webkit-line-clamp` combined with React state is the cleanest approach.

```tsx
import React, { useState } from "react";

interface LineClampProps {
  children: React.ReactNode;
  lines?: number;
}

export const LineClampText: React.FC<LineClampProps> = ({
  children,
  lines = 3,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  const clampedStyle: React.CSSProperties = isExpanded
    ? {}
    : {
        display: "-webkit-box",
        WebkitLineClamp: lines,
        WebkitBoxOrient: "vertical",
        overflow: "hidden",
      };

  return (
    <div>
      <div style={clampedStyle}>{children}</div>
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        style={{
          marginTop: "8px",
          background: "none",
          border: "none",
          color: "#2563eb",
          fontWeight: 600,
          cursor: "pointer",
        }}
      >
        {isExpanded ? "Show less" : "Read more"}
      </button>
    </div>
  );
};
```

---

