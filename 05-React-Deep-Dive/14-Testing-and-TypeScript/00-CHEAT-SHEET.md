# React Testing & TypeScript — Quick Cheat Sheet

> **Back to Module:** [README.md](README.md) · **Parent Track:** [../README.md](../README.md) · **Track Cheat Sheet:** [../00-CHEAT-SHEET.md](../00-CHEAT-SHEET.md)

---

## 1. Essential React + TypeScript Types
- `children`: `React.ReactNode`
- Event handler: `React.ChangeEvent<HTMLInputElement>`, `React.FormEvent<HTMLFormElement>`
- Extending native button props: `React.ComponentPropsWithoutRef<"button">`
- Generic list prop: `interface ListProps<T> { items: T[]; renderItem: (item: T) => React.ReactNode }`

## 2. Testing Focus
Test **what the user sees & clicks** (React Testing Library + `userEvent`), NOT internal hook implementation details or state variable names.
