# 13. Import on Interaction

Load feature when user interacts.

Example — Load Emoji Picker only when user opens it:

```jsx
async function openPicker() {
  const module = await import("./EmojiPicker.js");

  module.open();
}
```

Used in:

- Slack
- Twitter
- LinkedIn
- Notion

Great for reducing initial bundle.

---

