## Approach 3: Directly Mock Context

For very unit-level tests.

```jsx
render(
  <AuthContext.Provider
    value={{
      user: {
        name: "Test User",
      },
    }}
  >
    <ThemeContext.Provider
      value={{
        theme: "light",
      }}
    >
      <UserSummary />
    </ThemeContext.Provider>
  </AuthContext.Provider>,
);
```

Fast.

But bypasses provider logic.

Great for pure UI tests.

---

