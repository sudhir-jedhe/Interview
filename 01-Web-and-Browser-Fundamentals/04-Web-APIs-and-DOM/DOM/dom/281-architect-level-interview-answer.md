# Architect-Level Interview Answer

> For accessibility-first applications, I focus on three areas: semantic HTML, ARIA only where necessary, and robust focus management. Key ARIA roles include landmarks (`main`, `navigation`, `banner`), widgets (`dialog`, `tab`, `menu`, `tree`), and live-region roles (`status`, `alert`). For focus management, I ensure focus is moved appropriately when components open and close, trap focus inside modals, maintain logical tab order, preserve focus during DOM updates, provide visible focus indicators, and announce dynamic changes using `aria-live` regions. Accessibility is successful only when both the visual DOM and the accessibility tree remain synchronized.

