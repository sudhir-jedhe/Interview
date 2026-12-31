# 1.8 Handle Motion Preferences

Some users get dizzy or nauseous with animations.

Respect the system preference:

```css
@media (prefers-reduced-motion: reduce) {
  * {
    animation: none;
    transition: none;
  }
}
```

Used by:

- Notion
- LinkedIn
- Apple

Required for WCAG 2.2 compliance.

---

# 1.9 Skip Links

For screen reader users:

```jsx
#main
```

Skip link hides on mouse, appears on Tab.

Used by:

- GitHub
- Amazon
- LinkedIn

---

