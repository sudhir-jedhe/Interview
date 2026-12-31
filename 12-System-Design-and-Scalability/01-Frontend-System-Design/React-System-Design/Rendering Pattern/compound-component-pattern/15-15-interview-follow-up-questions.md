# 15. Interview Follow-Up Questions

### Q1. Why use compound components?

To create declarative, flexible, and composable APIs.

### Q2. How is state shared?

Using React Context internally.

### Q3. Can compound components be controlled?

Yes — using `value` and `onChange` patterns.

### Q4. Why prefer compound over prop drilling?

Because children don’t need to know parent’s state.

### Q5. Where is compound pattern used in real world?

Tabs, Menus, Modals, Dropdowns, Accordions.

Used by Radix UI, Material UI, ChakraUI, Headless UI.

### Q6. Compound vs HOC?

Compound is declarative.

HOC is wrapper-based.

Compound is cleaner for UI composition.

### Q7. Can compound components be nested?

Yes — like `<Menu.Items>`, `<Menu.Item>`, `<Menu.Icon>`, `<Menu.Label>`.

### Q8. Any performance considerations?

Yes:

- Split contexts if needed
- Memoize context values
- Wrap consumers with React.memo

---

