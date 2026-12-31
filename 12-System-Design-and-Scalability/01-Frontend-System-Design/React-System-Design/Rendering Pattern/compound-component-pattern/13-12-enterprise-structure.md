# 12. Enterprise Structure

```txt
components/
  ├── Tabs/
  │   ├── index.js
  │   ├── Tabs.jsx
  │   ├── TabsList.jsx
  │   ├── TabsTab.jsx
  │   ├── TabsPanel.jsx
  │   ├── TabsPanels.jsx
  │   ├── context.js
  │   └── styles.css
  │
  ├── Menu/
  ├── Modal/
  ├── Dropdown/
```

Widely used in design systems like:

- Nike
- Vercel
- Airbnb
- Uber
- Amazon

---

# 13. Complexity Analysis

## Rendering

```txt
O(children)
```

Same as normal React.

## State updates

```txt
O(1)
```

Because state lives in parent.

Very efficient.

---

