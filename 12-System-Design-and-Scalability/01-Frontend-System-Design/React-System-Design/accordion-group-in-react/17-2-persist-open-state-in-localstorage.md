# 2. Persist Open State in LocalStorage

Similar to Notion, VS Code, or Google Drive.

---

## Load State on Mount

```jsx
const [openItems, setOpenItems] = useState(() => {
  const saved = localStorage.getItem("accordion-state");

  return saved ? JSON.parse(saved) : [];
});
```

---

## Save State on Change

```jsx
useEffect(() => {
  localStorage.setItem("accordion-state", JSON.stringify(openItems));
}, [openItems]);
```

---

## Behaviour

```txt
User opens Section 2
     ↓
openItems = ["2"]
     ↓
LocalStorage saves it
     ↓
Page refreshes
     ↓
Section 2 remains open
```

---

## Optional: Use Group-Scoped Key

If multiple accordion groups exist:

```txt
faq-accordion
settings-accordion
sidebar-accordion
```

Store separately:

```js
localStorage.setItem(`accordion-${groupId}`, JSON.stringify(openItems));
```

---

## Handle Errors

Best practice:

```jsx
try {
  localStorage.setItem("accordion-state", JSON.stringify(openItems));
} catch (error) {
  console.warn("Storage full");
}
```

---

