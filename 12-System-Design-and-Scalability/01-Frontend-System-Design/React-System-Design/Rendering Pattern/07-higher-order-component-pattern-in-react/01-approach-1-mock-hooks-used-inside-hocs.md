### Approach 1: Mock hooks used inside HOCs

If `withAuth` uses `useUser`:

```jsx
jest.mock("./useUser", () => ({
  useUser: () => ({
    id: 1,
    name: "Sudhir",
  }),
}));
```

Then:

```jsx
render(<EnhancedProduct isLoading={false} data={mockData} />);
```

Assert:

```jsx
expect(screen.getByText(/Sudhir/)).toBeInTheDocument();
```

---

