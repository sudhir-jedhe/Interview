# Why does unnecessary Context usage hurt performance?

## **8. Why does unnecessary Context usage hurt performance?**

When a Context provider's value changes, components consuming that Context are updated.

Example:

```javascript
<AuthContext.Provider
  value={{
    user,
    theme,
    cart,
    notifications,
  }}
>
  {children}
</AuthContext.Provider>
```

A cart update creates a new provider value and can cause all consumers of that Context to update, even consumers only interested in the theme.

Better:

```javascript
<AuthContext.Provider value={authValue}>
  <ThemeContext.Provider value={themeValue}>
    <CartContext.Provider value={cartValue}>{children}</CartContext.Provider>
  </ThemeContext.Provider>
</AuthContext.Provider>
```

Split Context by responsibility and update frequency.

For more complex shared state, consider Redux Toolkit or a selector-based external store.

