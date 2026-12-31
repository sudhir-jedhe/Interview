# 3. Event Capturing (Selective Usage)

Most handlers should use:

```text
Bubble Phase
```

(default)

But some global concerns are easier in:

```text
Capture Phase
```

Examples:

```text
Security Auditing
Global Analytics
Access Control
Modal Management
```

Enable capturing:

```javascript
document.addEventListener("click", handler, true);
```

Internal notes describe capturing as the phase where the event travels from parent down to target and can be enabled using `capture: true`. [3](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/Java_Interview_Notes.pdf?web=1)[1](https://persistentsystems-my.sharepoint.com/personal/bhagyashri_vikhe_persistent_com/Documents/Microsoft%20Teams%20Chat%20Files/JavaScript%20PPT-v2%202.pdf?web=1)

---

## Event Flow

```text
Capture
↓
Target
↓
Bubble
```

```text
Document
 ↓
Grid
 ↓
Row
 ↓
Button
 ↓
Row
 ↓
Grid
 ↓
Document
```

---

