## Approach 2: Custom `renderWithProviders`

Preferred production pattern.

Create a utility:

```jsx
export function renderWithProviders(ui, { user = null, theme = "light" } = {}) {
  return render(
    <ThemeProvider initialTheme={theme}>
      <AuthProvider initialUser={user}>{ui}</AuthProvider>
    </ThemeProvider>,
  );
}
```

Then any test becomes:

```jsx
renderWithProviders(<UserSummary />, {
  user: {
    id: 1,
    name: "Sudhir",
  },
  theme: "dark",
});
```

Cleaner, faster tests.

Used at Amazon, Airbnb, LinkedIn.

---

