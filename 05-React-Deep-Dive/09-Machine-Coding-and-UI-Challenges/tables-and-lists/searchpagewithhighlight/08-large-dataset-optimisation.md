# Large Dataset Optimisation

Imagine:

```text
100,000 records
```

Do NOT render all rows.

Use:

```bash
npm install react-window
```

```tsx
import { FixedSizeList }
from "react-window";
```

Render only visible rows.

Complexity:

```text
Without virtualisation:
O(n)

With virtualisation:
O(visible rows)
```

***

