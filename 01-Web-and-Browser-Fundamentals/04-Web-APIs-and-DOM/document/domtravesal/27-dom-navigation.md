# DOM Navigation

Current Focused Item

```js
const active = document.activeElement;
```

Parent Navigation

```js
active.parentElement;
```

Sibling Navigation

```js
active.nextElementSibling;

active.previousElementSibling;
```

However in React:

✅ Prefer refs

❌ Avoid excessive DOM traversal

---
