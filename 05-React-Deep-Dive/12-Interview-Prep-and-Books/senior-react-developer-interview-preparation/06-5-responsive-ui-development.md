# **5. Responsive UI Development**

## **5.1 How do you maintain consistent layouts across browsers and devices?**

I focus on standards-based CSS, responsive layouts and cross-browser testing.

My approach:

1. Use semantic HTML.
2. Use Flexbox and CSS Grid.
3. Prefer relative units such as `%`, `rem`, `vw` and `fr`.
4. Avoid fixed widths where content needs to adapt.
5. Use consistent spacing and typography tokens.
6. Test different viewport sizes.
7. Test browser-specific behavior.
8. Check keyboard and touch interactions.
9. Optimize images for different devices.

### **Example**

```css
.dashboard {
  display: grid;
  grid-template-columns: repeat(3, minmax(0, 1fr));
  gap: 1rem;
}

@media (max-width: 900px) {
  .dashboard {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }
}

@media (max-width: 600px) {
  .dashboard {
    grid-template-columns: 1fr;
  }
}
```

Use browser testing tools such as Chrome DevTools device emulation, and test important flows on actual devices when possible.

## **5.2 What is your approach to mobile-first development?**

Mobile-first means designing the base experience for smaller screens and progressively enhancing it for larger screens.

```css
/* Mobile first */
.container {
  width: 100%;
  padding: 1rem;
}

/* Tablet and above */
@media (min-width: 768px) {
  .container {
    max-width: 720px;
    margin: auto;
  }
}

/* Desktop */
@media (min-width: 1200px) {
  .container {
    max-width: 1140px;
  }
}
```

### **Why mobile-first?**

- Encourages prioritization of essential content.
- Reduces unnecessary layout complexity.
- Makes responsive behavior easier to reason about.
- Helps avoid designing around desktop-only assumptions.

## **5.3 How do you handle different screen sizes and responsive breakpoints?**

I choose breakpoints based on when the content or layout stops working well—not simply based on device names.

Common starting points:

| Breakpoint | Typical use                      |
| ---------- | -------------------------------- |
| 480px      | Small mobile                     |
| 768px      | Tablet                           |
| 1024px     | Small desktop / tablet landscape |
| 1280px     | Desktop                          |

These are starting points, not universal standards.

### **Example: Responsive sidebar**

```css
.layout {
  display: grid;
  grid-template-columns: 250px minmax(0, 1fr);
}

.sidebar {
  display: block;
}

@media (max-width: 768px) {
  .layout {
    grid-template-columns: 1fr;
  }

  .sidebar {
    display: none;
  }
}
```

For more advanced layouts, CSS Grid, container queries and responsive component behavior can be more useful than adding many media queries.

