# DOM Navigation

Current Focused Item

```jsx
const active =
  document.activeElement;
```

Parent Navigation

```jsx
active.parentElement;
```

Sibling Navigation

```jsx
active.nextElementSibling;

active.previousElementSibling;
```

However in React:

✅ Prefer refs

❌ Avoid excessive DOM traversal

***

