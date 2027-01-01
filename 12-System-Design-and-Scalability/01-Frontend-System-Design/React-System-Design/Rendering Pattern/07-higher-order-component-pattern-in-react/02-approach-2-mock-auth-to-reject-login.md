### Approach 2: Mock Auth to reject login

```js
jest.mock("./useUser", () => ({
  useUser: () => null,
}));

render(<EnhancedProduct />);

expect(screen.getByText(/Please login/)).toBeInTheDocument();
```

---
