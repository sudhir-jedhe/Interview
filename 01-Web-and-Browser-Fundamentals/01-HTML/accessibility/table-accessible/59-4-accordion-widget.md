# 4. Accordion Widget

### ARIA Roles

```text
aria-expanded
aria-controls
```

```jsx
import { useState } from "react";

function Accordion() {
  const [expanded, setExpanded] =
    useState(false);

  return (
    <>
      <button
        aria-expanded={
          expanded
        }
        aria-controls="details"
        onClick={() =>
          setExpanded(
            !expanded
          )
        }
      >
        Show Details
      </button>

      <div
        id="details"
        hidden={!expanded}
      >
        React Accessibility
        Content
      </div>
    </>
  );
}
```

***

