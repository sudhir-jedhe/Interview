# Fuzzy Search (Interview Bonus)

Instead of:

```text
react
```

support:

```text
rct
```

matching:

```text
React
```

Use:

```bash
npm install fuse.js
```

```tsx
import Fuse from "fuse.js";
```

```tsx
const fuse = new Fuse(data, {
  keys: ["title"]
});
```

***

