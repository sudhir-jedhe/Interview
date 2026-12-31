# 3. Focus Trap for Dialogs

While a modal is open:

```text
Tab
Shift + Tab
```

should stay inside the dialog.

```text
❌ User Tabs Behind Modal
✅ User Stays Inside Modal
```

Typical implementation:

```text
First Element
↓
...
↓
Last Element
↓
Loops Back
```

---

