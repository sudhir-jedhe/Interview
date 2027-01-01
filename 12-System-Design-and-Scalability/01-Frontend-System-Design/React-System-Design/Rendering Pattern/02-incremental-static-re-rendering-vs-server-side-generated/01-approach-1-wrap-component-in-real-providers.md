# Approach 1: Wrap Component in Real Providers

## Approach 1: Wrap Component in Real Providers

Most realistic approach.

```js
import { render, screen } from "@testing-library/react";
import UserSummary from "./UserSummary";
import { AuthProvider } from "./AuthProvider";
import { ThemeProvider } from "./ThemeProvider";

test("renders user info in dark theme", () => {
  render(
    <ThemeProvider initialTheme="dark">
      <AuthProvider
        initialUser={{
          id: 1,
          name: "Sudhir",
        }}
      >
        <UserSummary />
      </AuthProvider>
    </ThemeProvider>,
  );

  expect(screen.getByText(/Hi, Sudhir/)).toBeInTheDocument();
});
```

Realistic.

But requires providers to support `initialUser` and `initialTheme`.

---
