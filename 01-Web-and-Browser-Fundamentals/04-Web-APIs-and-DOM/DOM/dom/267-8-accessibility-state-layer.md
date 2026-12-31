# 8. Accessibility State Layer

Store more than UI state.

Example:

```typescript
{
  modalOpen: true,

  focusedElement:
    "edit-button",

  announcement:
    "Profile Updated",

  keyboardMode: true
}
```

Architecture becomes:

```text
Application State
+
Accessibility State
```

This prevents accessibility regressions during updates.

---

