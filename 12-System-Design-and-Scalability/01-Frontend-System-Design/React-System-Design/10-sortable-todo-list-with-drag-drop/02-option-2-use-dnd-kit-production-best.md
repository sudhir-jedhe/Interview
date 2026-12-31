## Option 2: Use dnd-kit (Production Best Practice)

For production, prefer:

```bash
npm install @dnd-kit/core
```

Because it supports:

```txt
✅ Touch
✅ Keyboard
✅ Accessibility
✅ Screen readers
✅ Auto-scroll
✅ Animations
✅ Nested lists
✅ Multi-select drag
```

---

# Comparison Table

| Feature       | HTML5 | Pointer Events | dnd-kit |
| ------------- | ----- | -------------- | ------- |
| Mouse         | ✅    | ✅             | ✅      |
| Touch         | ❌    | ✅             | ✅      |
| Keyboard      | ❌    | ❌             | ✅      |
| Screen Reader | ❌    | ❌             | ✅      |
| Animation     | ❌    | ❌             | ✅      |

---

# Interview Bonus: Combine All Features

Final architecture:

```txt
Todo List
   │
   ├── Add Todo
   ├── Delete Todo
   ├── Toggle Complete
   │
   ├── Drag & Drop
   │   ├── Mouse
   │   ├── Touch (Pointer Events)
   │   └── Keyboard Reorder
   │
   ├── LocalStorage Persistence
   │
   └── ARIA Accessibility
```

---

# Senior React Interview Answer

> To make the sortable todo list production-ready, I add three critical features. First, keyboard accessibility using Space to grab, Arrow keys to move, and Escape to cancel, along with ARIA attributes for screen readers. Second, persistence using `localStorage`, updated inside `useEffect` and hydrated during initial state creation, ensuring order is preserved across page refreshes. Third, touch support using `pointerdown`, `pointermove`, and `pointerup` events (or `dnd-kit` in production), which unifies mouse, touch, and stylus input. This design guarantees accessibility, reliability, and cross-device usability similar to production applications like Notion, Trello, and Jira.
