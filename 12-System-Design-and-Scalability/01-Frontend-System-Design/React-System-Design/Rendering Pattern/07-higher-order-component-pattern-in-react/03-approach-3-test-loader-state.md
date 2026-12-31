### Approach 3: Test Loader State

```jsx
render(<EnhancedProduct isLoading={true} />);

expect(screen.getByText(/Loading/)).toBeInTheDocument();
```

---

