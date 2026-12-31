# 2.3 Component API Standards

Every component must have:

✅ Consistent naming

✅ Predictable prop patterns

✅ Composability

✅ Accessibility built-in

✅ TypeScript typings

Example — Button API:

```tsx
type ButtonProps = {
  variant?: "primary" | "secondary" | "danger";
  size?: "sm" | "md" | "lg";
  icon?: React.ReactNode;
  loading?: boolean;
  disabled?: boolean;
  onClick?: () => void;
};
```

Consistent APIs help:

- Onboarding
- Reusability
- Predictability
- Refactoring

---

