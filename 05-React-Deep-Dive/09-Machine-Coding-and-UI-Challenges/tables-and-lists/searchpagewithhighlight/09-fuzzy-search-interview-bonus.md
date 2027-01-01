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

```js
import Fuse from "fuse.js";
```

```js
const fuse = new Fuse(data, {
  keys: ["title"],
});
```

---
