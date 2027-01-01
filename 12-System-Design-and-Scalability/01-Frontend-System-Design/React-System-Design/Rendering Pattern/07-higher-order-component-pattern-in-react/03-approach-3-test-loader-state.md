# Approach 3: Test Loader State

### Approach 3: Test Loader State

```js
render(<EnhancedProduct isLoading={true} />);

expect(screen.getByText(/Loading/)).toBeInTheDocument();
```

---
