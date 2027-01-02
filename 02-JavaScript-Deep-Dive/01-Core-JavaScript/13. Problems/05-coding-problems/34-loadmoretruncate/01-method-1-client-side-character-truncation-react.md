# Method 1: Client-Side Character Truncation (React Component)

### Method 1: Client-Side Character Truncation (React Component)

This component truncates long strings at a specific character limit (e.g., 150 characters) and toggles between expanded and collapsed states.

```js
import React, { useState } from "react";

interface ReadMoreProps {
  text: string;
  maxLength?: number;
}

export const ReadMoreText: React.FC<ReadMoreProps> = ({
  text,
  maxLength = 150,
}) => {
  const [isExpanded, setIsExpanded] = useState(false);

  // If text is within limits, render it as-is
  if (text.length <= maxLength) {
    return <p>{text}</p>;
  }

  const toggleReadMore = () => setIsExpanded((wasExpanded) => !wasExpanded);

  return (
    <div className="read-more-container">
      <p>
        {isExpanded ? text : `${text.slice(0, maxLength)}...`}
        <button
          onClick={toggleReadMore}
          style={{
            background: "none",
            border: "none",
            color: "#2563eb",
            fontWeight: 600,
            cursor: "pointer",
            marginLeft: "6px",
            padding: 0,
          }}
        >
          {isExpanded ? "Show less" : "Read more"}
        </button>
      </p>
    </div>
  );
};
```

#### Usage

```js
<ReadMoreText
  text="Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua. Ut enim ad minim veniam, quis nostrud exercitation ullamco laboris nisi ut aliquip ex ea commodo consequat."
  maxLength={100}
/>
```

---
