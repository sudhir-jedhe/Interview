# Senior React Interview Answer

Event Flow consists of:

```text
Capturing Phase
      ↓
Target Phase
      ↓
Bubbling Phase
```

Browsers execute event handlers during bubbling by default. React implements a synthetic event system and uses delegated event handling so that events can be managed efficiently across components. In React, `onClick` participates in bubbling, `onClickCapture` participates in capturing, and `stopPropagation()` prevents the event from continuing through the event flow. This mechanism is the foundation of event delegation patterns used in large React applications. [\[persistent...epoint.com\]](https://persistentsystems.sharepoint.com/sites/PersistentLearningandDevelopment/Propeller%20Program/Batch%2024/Propeller%20Group%201/codebase/corporate-learning-system-main/frontend/node_modules/react-dom/umd/react-dom.development.js?web=1)

