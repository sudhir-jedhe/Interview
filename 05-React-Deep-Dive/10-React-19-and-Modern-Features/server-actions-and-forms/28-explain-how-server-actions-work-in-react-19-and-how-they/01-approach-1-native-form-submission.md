# Approach 1: Native Form Submission

### Approach 1: Native Form Submission

Pass the Server Action directly to the `<form action={...}>` prop.

```js
// AddBookmarkForm.tsx (Client Component)
"use client";

import { addBookmark } from "@/app/actions";

export function AddBookmarkForm() {
  return (
    <form action={addBookmark}>
      <input type="text" name="title" placeholder="Title" required />
      <input type="url" name="url" placeholder="URL" required />
      <button type="submit">Add Bookmark</button>
    </form>
  );
}
```

---
