# Example Architecture

```text
React Component
        ↓

State Update
        ↓

Accessibility Middleware
        ↓

Focus Decision
        ↓

ARIA Decision
        ↓

Announcement Decision
        ↓

DOM Update
        ↓

Accessibility Tree Update
```

Before any DOM mutation ask:

```text
Will focus move?
Will screen readers know?
Will keyboard flow remain intact?
```

---

