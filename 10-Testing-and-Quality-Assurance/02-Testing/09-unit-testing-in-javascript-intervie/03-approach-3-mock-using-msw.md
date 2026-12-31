### **Approach 3: Mock using MSW**

MSW intercepts HTTP requests and returns mocked responses.

```javascript
import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/transactions", () => {
    return HttpResponse.json([
      {
        id: 1,
        description: "Salary",
        amount: 50000
      }
    ]);
  })
];
```

### **When should you use which?**

| Approach     | Best use                                       |
| ------------ | ---------------------------------------------- |
| `vi.mock()`  | Isolated component/service tests               |
| Mock `fetch` | Testing fetch-based service logic              |
| MSW          | Integration tests with realistic HTTP behavior |

**Senior-level recommendation:** MSW is particularly useful when you want components to make normal HTTP requests while controlling backend responses.

## **5. How do you test custom hooks?**

Suppose you have a custom hook called `useCounter`.

```javascript
import { useState } from "react";

export function useCounter() {
  const [count, setCount] = useState(0);

  const increment = () => {
    setCount((prev) => prev + 1);
  };

  return { count, increment };
}
```

### **Test custom hook**

Use `renderHook` and `act` from React Testing Library.

```javascript
import { renderHook, act } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { useCounter } from "./useCounter";

describe("useCounter", () => {
  it("should increment the counter", () => {
    const { result } = renderHook(() => useCounter());

    expect(result.current.count).toBe(0);

    act(() => {
      result.current.increment();
    });

    expect(result.current.count).toBe(1);
  });
});
```

### **Important methods**

- `renderHook()` – Executes the custom hook in a React test environment.
- `result.current` – Accesses the current hook return value.
- `act()` – Applies updates and flushes React state changes before assertions.

**Interview answer:**

"I use renderHook from React Testing Library to test custom hooks independently. I verify their initial state, state updates, returned values, side effects and cleanup behavior."

## **6. How do you test asynchronous operations?**

Asynchronous operations include:

- API requests.
- Promise resolution.
- Search suggestions.
- Debounced input.
- Timer-based functionality.
- Delayed UI updates.

React Testing Library provides asynchronous queries and utilities.

### **Important methods**

| Method                        | Purpose                           |
| ----------------------------- | --------------------------------- |
| `findBy...`                   | Waits for an element to appear    |
| `waitFor()`                   | Waits for an assertion to pass    |
| `waitForElementToBeRemoved()` | Waits until an element disappears |
| `act()`                       | Flushes React updates             |

### **Example**

```javascript
import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";

function UserProfile() {
  const [name, setName] = React.useState("");

  React.useEffect(() => {
    setTimeout(() => {
      setName("Sudhir");
    }, 1000);
  }, []);

  return <div>{name || "Loading..."}</div>;
}

it("should display user name asynchronously", async () => {
  render(<UserProfile />);

  expect(screen.getByText("Loading...")).toBeInTheDocument();

  expect(
    await screen.findByText("Sudhir")
  ).toBeInTheDocument();
});
```

For deterministic tests, use fake timers rather than waiting for real delays.

**Senior-level point:** Avoid arbitrary `setTimeout` delays in tests. Prefer `findBy`, `waitFor`, and controlled fake timers.

## **7. How do you test loading, success and error states?**

This is an important real-world interview scenario.

For a banking transaction API, test three conditions.

**Loading state**

Pending

Expected: Show loading indicator.

Loading transactions...

**Success state**

Success

Expected: Display transaction data.

Salary Credit: ₹50,000

**Error state**

Failed

Expected: Display error message.

Unable to load transactions.

### **Test loading and success**

```javascript
it("should show loading and then transactions", async () => {
  getTransactions.mockResolvedValue([
    {
      id: 1,
      description: "Salary Credit",
      amount: 50000
    }
  ]);

  render(<TransactionList />);

  expect(
    screen.getByText("Loading...")
  ).toBeInTheDocument();

  expect(
    await screen.findByText("Salary Credit: 50000")
  ).toBeInTheDocument();
});
```

### **Test error state**

```javascript
it("should show error when API fails", async () => {
  getTransactions.mockRejectedValue(
    new Error("Network error")
  );

  render(<TransactionList />);

  expect(
    await screen.findByText("Unable to load transactions")
  ).toBeInTheDocument();
});
```

### **Test empty state**

```javascript
it("should show empty message", async () => {
  getTransactions.mockResolvedValue([]);

  render(<TransactionList />);

  expect(
    await screen.findByText("No transactions found")
  ).toBeInTheDocument();
});
```

**Senior-level point:** Don't test only the successful API response. Always cover loading, empty, error and success scenarios.

## **8. How do you test components that use Redux or Context API?**

Components that depend on global state need their providers during testing.

### **A. Testing Context API**

Context:

```javascript
import { createContext, useContext } from "react";

export const AuthContext = createContext(null);

export function UserProfile() {
  const user = useContext(AuthContext);

  return <h1>Welcome {user.name}</h1>;
}
```

Test:

```javascript
import { render, screen } from "@testing-library/react";
import { AuthContext, UserProfile } from "./Auth";
import { it, expect } from "vitest";

it("should display logged-in user", () => {
  render(
    <AuthContext.Provider value={{ name: "Sudhir" }}>
      <UserProfile />
    </AuthContext.Provider>
  );

  expect(
    screen.getByText("Welcome Sudhir")
  ).toBeInTheDocument();
});
```

### **B. Testing Redux**

For Redux components, create a test store and wrap the component with `<Provider>`.

```javascript
import { configureStore } from "@reduxjs/toolkit";
import { Provider } from "react-redux";
import { render, screen } from "@testing-library/react";

const store = configureStore({
  reducer: {
    transactions: transactionReducer
  },
  preloadedState: {
    transactions: {
      items: [
        { id: 1, description: "Salary" }
      ]
    }
  }
});

render(
  <Provider store={store}>
    <TransactionComponent />
  </Provider>
);
```

Then verify the rendered output:

```javascript
expect(
  screen.getByText("Salary")
).toBeInTheDocument();
```

**Senior-level point:** Prefer testing Redux components with a real test store and controlled initial state rather than mocking every `useSelector` and `useDispatch` call.

## **9. What is code coverage? Is 100% coverage necessary?**

Code coverage measures how much of your source code is executed when tests run.

### **Four important coverage metrics**

| Metric             | Meaning                                |
| ------------------ | -------------------------------------- |
| Statement coverage | How many executable statements ran?    |
| Branch coverage    | Were both true and false paths tested? |
| Function coverage  | How many functions were called?        |
| Line coverage      | How many lines were executed?          |

### **Example**

```javascript
function calculateDiscount(amount) {
  if (amount > 10000) {
    return amount * 0.1;
  }

  return 0;
}
```

To achieve branch coverage, test both conditions:

```javascript
expect(calculateDiscount(20000)).toBe(2000);

expect(calculateDiscount(5000)).toBe(0);
```

### **Is 100% coverage necessary?**

No. High coverage does not guarantee high-quality tests.

For example, a test might execute a function without checking whether the result is correct.

A good test should verify:

- Expected output.
- Business rules.
- Edge cases.
- Error handling.
- Security-related behavior where applicable.

### **Generate coverage report with Vitest**

```bash
npm install -D @vitest/coverage-v8
```

```javascript
// vite.config.js
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  test: {
    coverage: {
      provider: "v8",
      reporter: ["text", "html"]
    }
  }
});
```

Run:

```bash
npx vitest run --coverage
```

Note: This configuration assumes Vitest is already installed and configured.

**Interview answer:**

"Code coverage tells us how much of our application code is exercised by automated tests. I focus on meaningful test coverage, especially critical business logic, error handling and edge cases. I don't consider 100% coverage mandatory because coverage alone doesn't guarantee correctness."

## **10. How do you test a component that has multiple child components?**

Suppose your banking dashboard has this structure:

**TransactionPage**

**TransactionFilter**

**TransactionSummary**

**TransactionTable**

### **Recommended testing approach**

1. Test each child component independently.
2. Test the parent component with all children integrated.
3. Verify props passed from parent to children.
4. Test communication between components.
5. Test user interactions across the complete component.

### **Example**

```javascript
function TransactionSummary({ total }) {
  return <h2>Total: ₹{total}</h2>;
}

function TransactionTable({ transactions }) {
  return (
    <ul>
      {transactions.map((item) => (
        <li key={item.id}>{item.description}</li>
      ))}
    </ul>
  );
}

function TransactionPage() {
  const transactions = [
    { id: 1, description: "Salary Credit" },
    { id: 2, description: "Electricity Bill" }
  ];

  return (
    <>
      <TransactionSummary total={2} />
      <TransactionTable transactions={transactions} />
    </>
  );
}
```

Test the parent and its children together:

```javascript
import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";

it("should render summary and transaction list", () => {
  render(<TransactionPage />);

  expect(
    screen.getByText("Total: ₹2")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Salary Credit")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Electricity Bill")
  ).toBeInTheDocument();
});
```

**Senior-level point:** Avoid mocking every child component. Test the parent-child integration with real children when practical, and mock only expensive or external dependencies when necessary.

# **11. Senior React Developer – Practical interview exercise**

Let's check your understanding with a real-world scenario.

**Scenario:** You are developing a fund transfer page for a banking application.

The page contains:

- From Account dropdown.
- To Account dropdown.
- Transfer Amount input.
- Transfer button.
- API integration.
- Transaction confirmation message.

**Test your knowledge**

0/5 answered

**1. Which testing tool would you use to test the React component?**

React Testing Library

Postman only

Jira

Webpack

**2. How would you mock the fund transfer API?**

Use MSW or vi.mock()

Use CSS

Use React.memo

Use localStorage only

**3. How would you test that the Transfer button is disabled for an invalid amount?**

Check the disabled state using RTL

Check bundle size

Use console.log only

Test only the backend

**4. How would you test a failed transfer API response?**

Mock a rejected promise and verify the error message

Skip the test

Verify only the button color

Reload the browser

**5. Which test is most appropriate for the complete login-to-transfer workflow?**

Unit test

End-to-end test

Snapshot test

Lint test

Submit answers

**My recommendation for senior-level preparation:** Don't just memorize testing definitions. Be ready to write tests for API failures, duplicate fund-transfer submissions, invalid amounts, loading states, permissions and transaction confirmation. These demonstrate practical testing skills in a banking application.
