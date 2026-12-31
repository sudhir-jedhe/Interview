# React Listening to Web Component Events

The recommended approach is for the Web Component to emit a `CustomEvent`, and for React to subscribe using `addEventListener`. This keeps the Web Component framework-agnostic and allows the same component to work with React, Angular, Vue, or plain JavaScript.

---

