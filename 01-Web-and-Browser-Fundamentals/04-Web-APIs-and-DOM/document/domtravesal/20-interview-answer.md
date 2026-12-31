# Interview Answer

**When do you use DOM traversal in React?**

> DOM traversal should be used sparingly in React and typically through `useRef`. Common scenarios include focus management, scrolling, measuring element size, drag-and-drop interactions, and integrating third-party libraries. For traversing the DOM, methods such as `parentElement`, `children`, `nextElementSibling`, and `closest()` are useful. Avoid direct DOM manipulation (`querySelector`, `innerHTML`) when React state can achieve the same result more safely and predictably.

