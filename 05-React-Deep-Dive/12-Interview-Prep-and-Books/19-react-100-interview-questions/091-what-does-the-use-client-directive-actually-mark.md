# Question 91: What does the 'use client' directive actually mark?

### Question 91: What does the `'use client'` directive actually mark?

- **Category:** Concept | **Level:** Advanced
- **Direct Answer:** `'use client'` marks the **entry-point boundary** between server-only code and client-side code; any module imported into a `'use client'` file automatically becomes part of the client bundle without needing its own `'use client'` header.
- **Detailed Explanation:**
- Think of `'use client'` as a doorway into the client module graph rather than a per-file tag.
- Server Components can still be passed _into_ a Client Component as `children` props without becoming Client Components themselves.

- **Example:**

```js
"use client";
import { useState } from "react";
import { helper } from "./utils"; // Automatically bundled for client too

export default function Counter() {
  const [n, setN] = useState(0);
  return <button onClick={() => setN(helper(n))}>{n}</button>;
}
```

- **Common Trap:** `'use client'` does not mean _"skip SSR"_—frameworks still pre-render Client Components to HTML during initial SSR.

---
