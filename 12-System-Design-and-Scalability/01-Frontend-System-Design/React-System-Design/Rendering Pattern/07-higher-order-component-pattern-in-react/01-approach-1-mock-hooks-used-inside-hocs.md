# Approach 1: Mock hooks used inside HOCs

### Approach 1: Mock hooks used inside HOCs

If `withAuth` uses `useUser`:

```js
jest.mock("./useUser", () => ({
  useUser: () => ({
    id: 1,
    name: "Sudhir",
  }),
}));
```

Then:

```js
render(<EnhancedProduct isLoading={false} data={mockData} />);
```

Assert:

```js
expect(screen.getByText(/Sudhir/)).toBeInTheDocument();
```

---
