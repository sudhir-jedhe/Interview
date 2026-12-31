# **2.21 – Enterprise React Testing**

Enterprise React testing is about verifying that an application behaves correctly, handles failures gracefully, and remains reliable when features change.

For a senior React developer, the goal is not simply to write tests for every component. It is to choose the **right testing level**, verify real user behavior, isolate external dependencies appropriately, and build confidence through automated testing in CI/CD.

We'll cover:

1. Testing strategy and testing pyramid
2. Unit, integration, and end-to-end testing
3. Jest vs Vitest
4. React Testing Library
5. API mocking with MSW
6. Async testing and timers
7. Playwright vs Cypress
8. Test-Driven Development (TDD)
9. Code coverage, CI/CD, and flaky tests
10. Real-world enterprise scenarios and senior interview questions

## **1. Enterprise testing strategy**

Imagine you are developing a financial planning application with these features:

- User login and authentication
- Investment portfolio dashboard
- Monthly expense management
- Investment calculations
- API-driven transactions
- Role-based access
- Multi-step financial planning wizard

A single type of test cannot adequately verify all these features.

For example:

- Does an investment calculation return the correct result? Test the function.
- Does the investment form validate input and submit correctly? Test the component and its integration with related logic.
- Can a user log in and complete an investment transaction? Test the complete journey in a browser.

This is why we use multiple testing levels.

## **2. Testing pyramid**

[The Testing Pyramid: The Key to Efficient Software Testing](https://images.openai.com/static-rsc-4/QCP87CIoX--yMAs8NyiZrMn6hZybOs64SBYZkq02_VGiFIx1FjO0kTMV2jsrlVSfSHV7BFDpxzU8SLr8K-A8rtaUGiBXC_Zxbhv3JxxFg06K2Dsbfhrr3I7tIDvw7WQPI_6mJrubCBaf_PqIqZIO1NcSsbcrChZV10af-5RCij4?purpose=inline)

[headspin.io](https://www.headspin.io/blog/the-testing-pyramid-simplified-for-one-and-all?utm_source=chatgpt.com)

| Testing level       | What it verifies                                      | Typical tools              |
| ------------------- | ----------------------------------------------------- | -------------------------- |
| Unit testing        | Individual functions or isolated logic                | Jest, Vitest               |
| Integration testing | Multiple components and dependencies working together | React Testing Library, MSW |
| E2E testing         | Complete user workflows in a browser                  | Playwright, Cypress        |

### **A. Unit testing**

Unit testing verifies a small, isolated piece of application logic.

Example: calculating annual investment returns.

```
export function calculateReturns(
  principal,
  annualRate,
  years
) {
  return principal *
    Math.pow(1 + annualRate / 100, years);
}
```

Test:

```
import { describe, it, expect } from "vitest";
import { calculateReturns } from "./investment";

describe("calculateReturns", () => {
  it("calculates compound investment returns", () => {
    const result = calculateReturns(10000, 10, 2);

    expect(result).toBeCloseTo(12100);
  });
});
```

Expected result:

```
PASS calculateReturns
```

**When should you use unit testing?**

- Financial calculations
- Utility functions
- Date formatting
- Validation logic
- Data transformations
- Custom business rules

Unit tests should be fast and independent of browser rendering or external services.

### **B. Integration testing**

Integration testing verifies that multiple application parts work together.

For example:

1. User opens the investment form.
2. User enters an investment amount.
3. React validates the input.
4. The component submits an API request.
5. The API responds successfully.
6. React displays the updated investment information.

Here, we test the behavior of the integrated UI rather than testing each internal function independently.

### **C. End-to-end testing**

E2E testing verifies a complete application workflow from the user's perspective.

Example:

```
Open application
      |
      v
Login
      |
      v
Open investment dashboard
      |
      v
Select investment
      |
      v
Enter investment amount
      |
      v
Submit transaction
      |
      v
Verify success confirmation
```

E2E testing usually runs in a real browser against a running application and an appropriately configured test environment.

**Senior-level point:** Most tests should generally be focused, fast unit and integration tests. Use E2E tests for critical user journeys rather than duplicating every small validation in a browser test.

## **3. Jest vs Vitest**

Both Jest and Vitest are JavaScript testing frameworks.

[How to Use Jest to Quickly Test Your JavaScript Applications - DEV Community](https://images.openai.com/static-rsc-4/3MhTgIu_uLZuBnjdcU8Aof3nDyVWrY7bssoPw-PcLy2RoBelaNUghDIe78pNXoBBUMRVaLaLdCOKm8B-hf3qmp4jCz9kSu58d3YYH1Uc6Jggeq1Jf4Ge1StEUGMBbrPKlMP_rWW1dMBbLp9rrJ3pRyb5x7BpUXBHnDljoGPVnbo?purpose=inline)

**Jest**

Widely used JavaScript testing framework.

[Vitest Logo PNG,  Vector (AI, EPS, CDR, PDF, SVG) - iconLogoVector](https://images.openai.com/static-rsc-4/9fODUnjZ7RBCzbxQyCCIM2GAKXQk3N2VIhfTFla03tODCHG6YASi_5_Rg9Sez4eb6w8boyBEItnwvC641Fwnlf7se_JajREveNF3aYnktq-cj385K4_7kGj4VDen8CNvPvDNm3iUbSWu85vRZgrIJWx-FXtqLrz1enU_8nKOhI4?purpose=inline)

**Vitest**

Testing framework designed to integrate with Vite.

| Feature       | Jest                                              | Vitest                               |
| ------------- | ------------------------------------------------- | ------------------------------------ |
| Ecosystem     | Mature and widely adopted                         | Modern Vite ecosystem                |
| Configuration | Independent configuration                         | Reuses Vite configuration            |
| Test syntax   | `describe`, `it`, `expect`                        | Similar Jest-compatible syntax       |
| Mocking       | `jest.fn()`, `jest.mock()`                        | `vi.fn()`, `vi.mock()`               |
| Watch mode    | Supported                                         | Supported                            |
| TypeScript    | Requires appropriate transformation/configuration | Strong integration with Vite tooling |
| Best fit      | Existing Jest projects and established ecosystems | Vite-based projects                  |

### **Example: Jest**

```
import { describe, test, expect } from "@jest/globals";

describe("sum", () => {
  test("adds two numbers", () => {
    expect(10 + 20).toBe(30);
  });
});
```

### **Example: Vitest**

```
import { describe, it, expect } from "vitest";

describe("sum", () => {
  it("adds two numbers", () => {
    expect(10 + 20).toBe(30);
  });
});
```

The testing concepts are similar, but their APIs and configuration are not always interchangeable.

**When would you choose Vitest?**

For a new React application built with Vite, Vitest is a natural choice because it integrates with the existing Vite configuration.

**When would you choose Jest?**

For an established application already using Jest, retaining Jest may be more practical than migrating without a clear benefit.

## **4. React Testing Library (RTL)**

[Migrating from enzyme to testing-library/react | geOps](https://images.openai.com/static-rsc-4/GCku5MREhao2874ZYlhArCCM7ObvYc28MqqETdBc_cDFh0DE1nkiRIWIminAqvwgHByWccg70jvD-76gwrkPC5hZMj-eag2riytMxuiLQ6W8RciGot-pAMDUe4DTjHdYnH1rH8UMW-NUt7za2ktldXSq52LbULu8KdDmmvyS4KE?purpose=inline)

**React Testing Library**

Tests React components through their user-visible behavior.

Commonly used with Jest or Vitest.

React Testing Library encourages developers to test components in the way users interact with them.

Its core philosophy:

> Test what the user sees and does, not the internal implementation details.

### **A. Example React component**

Suppose we have an investment form.

```
import { useState } from "react";

export function InvestmentForm({ onSubmit }) {
  const [amount, setAmount] = useState("");

  function handleSubmit(event) {
    event.preventDefault();

    if (Number(amount) <= 0) {
      return;
    }

    onSubmit(Number(amount));
  }

  return (
    <form onSubmit={handleSubmit}>
      <label htmlFor="amount">
        Investment Amount
      </label>

      <input
        id="amount"
        type="number"
        value={amount}
        onChange={(event) =>
          setAmount(event.target.value)
        }
      />

      <button type="submit">
        Invest
      </button>
    </form>
  );
}
```

### **B. Testing the component**

```
import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { describe, it, expect, vi } from "vitest";
import { InvestmentForm } from "./InvestmentForm";

describe("InvestmentForm", () => {
  it("submits the entered investment amount", async () => {
    const user = userEvent.setup();
    const handleSubmit = vi.fn();

    render(
      <InvestmentForm onSubmit={handleSubmit} />
    );

    const input = screen.getByRole("spinbutton", {
      name: /investment amount/i
    });

    await user.type(input, "5000");

    await user.click(
      screen.getByRole("button", {
        name: /invest/i
      })
    );

    expect(handleSubmit).toHaveBeenCalledWith(5000);
  });
});
```

What are we testing?

1. Component renders.
2. User can find the input using its accessible label.
3. User can enter an amount.
4. User can click the Invest button.
5. The expected callback receives the correct amount.

Notice that we are not testing whether `useState` works internally. We are testing the user's interaction.

### **C. Important RTL queries**

| Query                    | Purpose                                      |
| ------------------------ | -------------------------------------------- |
| `getByRole()`            | Find an element by accessible role           |
| `getByLabelText()`       | Find form inputs by label                    |
| `getByText()`            | Find visible text                            |
| `getByPlaceholderText()` | Find by placeholder                          |
| `queryByText()`          | Check whether an element is absent           |
| `findByText()`           | Wait for an element to appear asynchronously |
| `getAllByRole()`         | Find multiple matching elements              |

### **D. getBy vs queryBy vs findBy**

This is a frequently asked interview question.

| Query     | Behavior                                | Use case                       |
| --------- | --------------------------------------- | ------------------------------ |
| `getBy`   | Returns immediately or throws an error  | Element should already exist   |
| `queryBy` | Returns element or `null`               | Check that element is absent   |
| `findBy`  | Returns a Promise and waits for element | Element appears asynchronously |

Example:

```
// Element should already exist
expect(
  screen.getByText("Investment Dashboard")
).toBeInTheDocument();

// Element should not exist
expect(
  screen.queryByText("Loading...")
).not.toBeInTheDocument();

// Element appears asynchronously
expect(
  await screen.findByText("Investment saved")
).toBeInTheDocument();
```

**Interview tip:** Prefer `getByRole` when possible because it encourages accessible UI design and closely resembles how users and assistive technologies identify controls.

## **5. Mocking APIs in React tests**

In enterprise applications, components frequently depend on backend APIs.

For example:

```
InvestmentDashboard
       |
       v
useInvestments()
       |
       v
investmentService.js
       |
       v
GET /api/investments
       |
       v
Backend API
```

During testing, we generally don't want every component test to depend on a live backend.

We can mock API responses and verify how the application behaves.

### **A. Basic API mocking with **`vi.fn()`

Consider this component:

```
import { useEffect, useState } from "react";
import { getInvestments } from "./investmentService";

export function InvestmentList() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let active = true;

    async function loadInvestments() {
      try {
        const data = await getInvestments();

        if (active) {
          setInvestments(data);
        }
      } catch {
        if (active) {
          setError("Unable to load investments");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    loadInvestments();

    return () => {
      active = false;
    };
  }, []);

  if (loading) return <p>Loading investments...</p>;

  if (error) return <p>{error}</p>;

  if (investments.length === 0) {
    return <p>No investments found</p>;
  }

  return (
    <ul>
      {investments.map((investment) => (
        <li key={investment.id}>
          {investment.name}
        </li>
      ))}
    </ul>
  );
}
```

Test the successful API response:

```
import { render, screen } from "@testing-library/react";
import { describe, it, expect, vi } from "vitest";
import { getInvestments } from "./investmentService";
import { InvestmentList } from "./InvestmentList";

vi.mock("./investmentService", () => ({
  getInvestments: vi.fn()
}));

describe("InvestmentList", () => {
  it("displays investments returned by API", async () => {
    getInvestments.mockResolvedValue([
      { id: 1, name: "PPF" },
      { id: 2, name: "Mutual Fund" }
    ]);

    render(<InvestmentList />);

    expect(
      screen.getByText("Loading investments...")
    ).toBeInTheDocument();

    expect(
      await screen.findByText("PPF")
    ).toBeInTheDocument();

    expect(
      screen.getByText("Mutual Fund")
    ).toBeInTheDocument();
  });
});
```

We can also test empty and error responses:

```
it("displays an empty state", async () => {
  getInvestments.mockResolvedValue([]);

  render(<InvestmentList />);

  expect(
    await screen.findByText("No investments found")
  ).toBeInTheDocument();
});

it("displays an error message", async () => {
  getInvestments.mockRejectedValue(
    new Error("Network error")
  );

  render(<InvestmentList />);

  expect(
    await screen.findByText("Unable to load investments")
  ).toBeInTheDocument();
});
```

### **B. What is MSW?**

[Introduction - Mock Service Worker](https://images.openai.com/static-rsc-4/QPNQokS4CFEH6ClI4GCKkLgwg1ciFifKztZ6HZvme-YsHyrD0w9tWZzEQ5_iY0BY_d0CJu1OAksMYBsMu8rwqLiWXSBEGLXxfKeo0CnSjUrEdfBCKAtk72hTcdWFLhYmE37HQdna8nzn_5GR03ycqQC1GoI9gYRQpJPn9f3aunw?purpose=inline)

**Mock Service Worker (MSW)**

Mocks network requests at the network boundary.

MSW intercepts HTTP requests and returns mock responses without requiring a real backend.

Unlike mocking an imported service function, MSW lets us test more of the actual application flow:

```
React Component
      |
      v
Actual API service / fetch
      |
      v
HTTP request
      |
      v
MSW intercepts request
      |
      v
Returns mock HTTP response
      |
      v
React Component updates UI
```

This is useful for integration testing because the component and API service can work together as they do in production.

### **C. MSW setup with Vitest**

Install the packages:

```
npm install -D msw
```

Create a handler file:

```
// src/mocks/handlers.js

import { http, HttpResponse } from "msw";

export const handlers = [
  http.get("/api/investments", () => {
    return HttpResponse.json([
      {
        id: 1,
        name: "PPF",
        amount: 10000
      },
      {
        id: 2,
        name: "Mutual Fund",
        amount: 5000
      }
    ]);
  })
];
```

Create the mock server:

```
// src/mocks/server.js

import { setupServer } from "msw/node";
import { handlers } from "./handlers";

export const server = setupServer(...handlers);
```

Configure Vitest setup:

```
// src/test/setup.js

import "@testing-library/jest-dom/vitest";
import { beforeAll, afterAll, afterEach } from "vitest";
import { server } from "../mocks/server";

beforeAll(() => {
  server.listen({
    onUnhandledRequest: "error"
  });
});

afterEach(() => {
  server.resetHandlers();
});

afterAll(() => {
  server.close();
});
```

Configure the setup file in `vite.config.js`:

```
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  test: {
    environment: "jsdom",
    setupFiles: "./src/test/setup.js",
    globals: true
  }
});
```

Now write an integration test:

```
import { render, screen } from "@testing-library/react";
import { it, expect } from "vitest";
import { InvestmentList } from "./InvestmentList";

it("loads investment data from the mocked API", async () => {
  render(<InvestmentList />);

  expect(
    await screen.findByText("PPF")
  ).toBeInTheDocument();

  expect(
    screen.getByText("Mutual Fund")
  ).toBeInTheDocument();
});
```

### **D. Testing API failure with MSW**

We can override a handler for an individual test:

```
import { http, HttpResponse } from "msw";
import { server } from "../mocks/server";

it("handles a server error", async () => {
  server.use(
    http.get("/api/investments", () => {
      return HttpResponse.json(
        { message: "Internal server error" },
        { status: 500 }
      );
    })
  );

  render(<InvestmentList />);

  expect(
    await screen.findByText("Unable to load investments")
  ).toBeInTheDocument();
});
```

### **E. **`vi.fn()`** vs MSW**

| `vi.fn()` / `jest.fn()`        | MSW                                             |
| ------------------------------ | ----------------------------------------------- |
| Mocks a function               | Intercepts network requests                     |
| Useful for isolated unit tests | Useful for integration tests                    |
| Can verify function calls      | Can verify UI behavior after HTTP responses     |
| Can mock a service directly    | Can exercise the real service and request logic |

**Senior-level recommendation:** Use function mocks for isolated logic and callbacks. Prefer MSW when testing how components, hooks, and API services work together.

## **6. Testing asynchronous behavior**

React applications frequently deal with asynchronous operations:

- API requests
- Search suggestions
- Debounced input
- Form submission
- Loading indicators
- Delayed notifications
- Authentication checks

Testing asynchronous behavior requires waiting for the expected UI state.

### **Example: API loading state**

```
it("shows loading and then displays data", async () => {
  render(<InvestmentList />);

  expect(
    screen.getByText("Loading investments...")
  ).toBeInTheDocument();

  expect(
    await screen.findByText("PPF")
  ).toBeInTheDocument();

  expect(
    screen.queryByText("Loading investments...")
  ).not.toBeInTheDocument();
});
```

### **Common async testing tools**

| Method      | Purpose                                              |
| ----------- | ---------------------------------------------------- |
| `findBy*`   | Wait for an element to appear                        |
| `waitFor()` | Wait for an assertion to pass                        |
| `userEvent` | Simulate realistic user interactions                 |
| `act()`     | Ensure React updates are processed before assertions |

Example using `waitFor`:

```
import { waitFor } from "@testing-library/react";

await waitFor(() => {
  expect(getInvestments).toHaveBeenCalledTimes(1);
});
```

`findBy*` is usually the simplest choice when waiting for a specific element. Use `waitFor` for other asynchronous conditions.

### **Fake timers: testing debounce**

Suppose a search field calls the API only after the user stops typing for 500 milliseconds.

```
export function debounce(callback, delay) {
  let timer;

  return (...args) => {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}
```

Test:

```
import { describe, it, expect, vi, afterEach } from "vitest";

describe("debounce", () => {
  afterEach(() => {
    vi.useRealTimers();
  });

  it("executes after the specified delay", () => {
    vi.useFakeTimers();

    const callback = vi.fn();
    const debounced = debounce(callback, 500);

    debounced();

    expect(callback).not.toHaveBeenCalled();

    vi.advanceTimersByTime(500);

    expect(callback).toHaveBeenCalledTimes(1);
  });
});
```

**Interview point:** Fake timers help test debounce, throttle, countdowns, retry delays, and timeout behavior without making tests wait in real time.

## **7. Testing React Context, Router, and providers**

Enterprise React components often depend on providers such as:

- Context API
- Redux
- React Router
- React Query
- Theme providers
- Authentication providers

A component may fail when rendered in isolation because its required provider is missing.

A common solution is to create a reusable custom render function.

### **Example: custom render with providers**

```
import { render } from "@testing-library/react";
import { MemoryRouter } from "react-router-dom";

function AllProviders({ children }) {
  return (
    <MemoryRouter initialEntries={["/dashboard"]}>
      {children}
    </MemoryRouter>
  );
}

export function renderWithProviders(
  ui,
  options = {}
) {
  return render(ui, {
    wrapper: AllProviders,
    ...options
  });
}
```

Now use:

```
it("renders the dashboard", () => {
  renderWithProviders(<Dashboard />);

  expect(
    screen.getByText("Dashboard")
  ).toBeInTheDocument();
});
```

For a real application, add the necessary Redux, authentication, theme, and query-client providers to the wrapper.

**Important:** Avoid one oversized test wrapper that hides important configuration. Keep provider setup understandable and allow tests to override initial state where needed.

## **8. E2E testing: Playwright vs Cypress**

[Playwright Logo PNG Vector (SVG) Free Download](https://images.openai.com/static-rsc-4/LPhp5WGFs8AsPwkA7RmoAkYT6701vGdG47geLkGSQevIZhbryTBOdW8tXQjnI41K4_cWYD-C96onm7VCnjjtX5TT3xzeansU0mqC5KqXSxLIIOjWPs51DxGr3-6SBCNPQOmaVmw59V2ITdFfB8o2lqY65ner3viTnkZkZMPBWp0?purpose=inline)

**Playwright**

Cross-browser automation with strong support for parallel execution.

[Premiers pas avec Cypress](https://images.openai.com/static-rsc-4/oxOP4MEb1Vvn14l0cUfP8erDBe_EQJCkQ5EuCsmimtPFa3tBbIhl0NzUEk3BLIjnseA6AiOhYNGiwYA2z_5qi8Cv7eyWLpRuaYHzH4a0YPZiFzvJNAVo7daJsbD8N_BGtOZV_J7EPojhxkunqIc7K-F4D_NAGVZ32OzmqNX9YQc?purpose=inline)

**Cypress**

Developer-friendly browser testing with interactive debugging.

Both tools can test complete browser workflows.

| Feature              | Playwright                       | Cypress                                                                        |
| -------------------- | -------------------------------- | ------------------------------------------------------------------------------ |
| Browser support      | Chromium, Firefox, WebKit        | Primarily Chrome-family browsers, Firefox, and supported WebKit configurations |
| Parallel execution   | Built-in support                 | Supported through its execution ecosystem                                      |
| Auto-waiting         | Built-in                         | Built-in                                                                       |
| Network interception | `page.route()`                   | `cy.intercept()`                                                               |
| Debugging            | Inspector, trace viewer          | Interactive runner, time-travel debugging                                      |
| Language             | JavaScript, TypeScript           | JavaScript, TypeScript                                                         |
| Typical use          | Cross-browser E2E and automation | E2E and component testing                                                      |

### **A. Playwright example**

Scenario: A user logs in and verifies the investment dashboard.

```
import { test, expect } from "@playwright/test";

test("user can view investment dashboard", async ({ page }) => {
  await page.goto("/login");

  await page.getByLabel("Email").fill("test@example.com");

  await page.getByLabel("Password").fill("test-password");

  await page.getByRole("button", {
    name: "Login"
  }).click();

  await expect(
    page.getByRole("heading", {
      name: "Investment Dashboard"
    })
  ).toBeVisible();

  await expect(
    page.getByText("Total Investment")
  ).toBeVisible();
});
```

### **B. Cypress example**

The same user journey using Cypress:

```
describe("Investment Dashboard", () => {
  it("allows a user to log in", () => {
    cy.visit("/login");

    cy.get('[name="email"]')
      .type("test@example.com");

    cy.get('[name="password"]')
      .type("test-password");

    cy.contains("button", "Login")
      .click();

    cy.contains("Investment Dashboard")
      .should("be.visible");

    cy.contains("Total Investment")
      .should("be.visible");
  });
});
```

### **C. API interception in Playwright**

We can intercept an API request and provide a controlled response:

```
test("displays mocked investment data", async ({ page }) => {
  await page.route("**/api/investments", async (route) => {
    await route.fulfill({
      status: 200,
      contentType: "application/json",
      body: JSON.stringify([
        { id: 1, name: "PPF", amount: 10000 }
      ])
    });
  });

  await page.goto("/investments");

  await expect(
    page.getByText("PPF")
  ).toBeVisible();
});
```

### **D. When do you use E2E testing?**

Use it for critical user journeys such as:

- Login and logout
- Password reset
- Investment creation
- Money transfers
- Multi-step onboarding
- Checkout and payment
- Role-based access
- Important navigation flows

For a banking application, an E2E test might verify that an authorized user can initiate a transfer and see a confirmation. Use a controlled test environment and never perform real financial transactions.

**Senior-level point:** E2E tests are valuable but slower and more prone to environment-related failures. Keep the suite focused on high-value business workflows.

## **9. Test-Driven Development (TDD)**

TDD is a development approach in which we write a test before implementing the functionality.

It follows three steps:

1

**Red – Write a failing test**

Write a test describing the expected behavior. It fails because the feature is not implemented yet.

2

**Green – Make the test pass**

Write the minimum implementation needed to satisfy the test.

3

**Refactor – Improve the code**

Clean up the implementation while keeping all tests passing.

### **Example: investment validation using TDD**

**Step 1: Red – Write the test first**

```
import { describe, it, expect } from "vitest";
import { validateInvestment } from "./validation";

describe("validateInvestment", () => {
  it("rejects zero or negative amounts", () => {
    expect(validateInvestment(0)).toBe(false);
    expect(validateInvestment(-100)).toBe(false);
  });

  it("accepts positive amounts", () => {
    expect(validateInvestment(5000)).toBe(true);
  });
});
```

Initially, the test fails because `validateInvestment` does not exist.

**Step 2: Green – Implement the functionality**

```
export function validateInvestment(amount) {
  return (
    typeof amount === "number" &&
    Number.isFinite(amount) &&
    amount > 0
  );
}
```

Now the tests pass.

**Step 3: Refactor**

If business rules become more complex, separate the validation rules into clear, reusable functions while preserving the tests.

### **Benefits of TDD**

- Encourages testable architecture.
- Identifies edge cases early.
- Reduces regression risk.
- Improves confidence during refactoring.
- Encourages clear requirements.

### **When should you use TDD?**

It is particularly useful for:

- Financial calculations
- Complex business rules
- Data transformation
- Form validation
- Reusable utility libraries

TDD is not mandatory for every UI change. Use it where expected behavior can be defined clearly and tested meaningfully.

## **10. Code coverage and test quality**

Code coverage measures how much of your source code is executed by tests.

Common coverage metrics:

| Metric             | Meaning                                    |
| ------------------ | ------------------------------------------ |
| Statement coverage | Percentage of executable statements tested |
| Branch coverage    | Percentage of conditional branches tested  |
| Function coverage  | Percentage of functions called             |
| Line coverage      | Percentage of executable lines executed    |

Example:

```
export function calculateDiscount(amount, isPremium) {
  if (isPremium) {
    return amount * 0.20;
  }

  return amount * 0.10;
}
```

If your tests only cover `isPremium = true`, branch coverage is incomplete.

You should test both branches:

```
it("applies premium discount", () => {
  expect(calculateDiscount(1000, true)).toBe(800);
});

it("applies regular discount", () => {
  expect(calculateDiscount(1000, false)).toBe(900);
});
```

**Important:** 100% code coverage does not guarantee bug-free software.

A test can execute every line without checking whether the result is correct.

Focus on:

- Meaningful assertions.
- Business-critical scenarios.
- Boundary conditions.
- Error handling.
- User-visible behavior.

## **11. CI/CD testing strategy**

In an enterprise project, tests should execute automatically when developers push code or create pull requests.

[Manual Testing vs Automated Testing: What's the Difference? - Ravitly Blog](https://images.openai.com/static-rsc-4/LlOqVHmJz7_fLyo75VMyE6rRzqm9nKVQp-VylLEdFDQtF6PvXCekF5JI6vLo9j4kMOUZHQzja0U9VtPsiHgdgTSScTFqRFS1DDaqQJdvvXAAOx76irfgIzme8IRpuSpu28oQLh_zkzOa5h-LLWGKHWe73J3_Jus2fKWdBjk0Yz4?purpose=inline)

[ravitly.com](https://www.ravitly.com/blog/manual-testing-vs-automated-testing?utm_source=chatgpt.com)

A typical pipeline:

```
Developer commits code
         |
         v
Pull Request Created
         |
         v
Install Dependencies
         |
         v
Lint and Type Checking
         |
         v
Unit Tests
         |
         v
Integration Tests
         |
         v
Build Application
         |
         v
E2E Tests
         |
         v
Code Review / Quality Gate
         |
         v
Deploy
```

Example GitHub Actions workflow for a Vite + Vitest project:

```
name: React CI

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  test:
    runs-on: ubuntu-latest

    steps:
      - name: Checkout
        uses: actions/checkout@v4

      - name: Setup Node
        uses: actions/setup-node@v4
        with:
          node-version: 22
          cache: npm

      - name: Install dependencies
        run: npm ci

      - name: Run lint
        run: npm run lint

      - name: Run unit and integration tests
        run: npm run test -- --run

      - name: Build application
        run: npm run build
```

E2E tests can run in a separate job after the application is started in a test environment.

### **Handling flaky tests**

A flaky test sometimes passes and sometimes fails without any relevant code change.

Common causes:

- Arbitrary `setTimeout()` delays.
- Tests depending on execution order.
- Shared mutable test data.
- Uncontrolled API responses.
- Missing cleanup.
- Tests running against unstable environments.
- Incorrect asynchronous assertions.

Best practices:

1. Use `findBy*` and `waitFor` instead of arbitrary sleeps.
2. Reset mocks and network handlers after each test.
3. Use isolated test data.
4. Avoid dependence on other tests.
5. Use stable accessible selectors.
6. Capture browser traces and logs when E2E tests fail.

## **12. Real-world enterprise React testing scenario**

Consider an investment management portal.

A user can create an investment, view the portfolio, and update investment details.

How would you design its testing strategy?

| Feature                | Testing level         | What to verify                               |
| ---------------------- | --------------------- | -------------------------------------------- |
| Investment calculation | Unit                  | Correct calculation and boundary cases       |
| Investment form        | Component/integration | Input, validation, submission                |
| Investment API         | Integration with MSW  | Success, empty response, server error        |
| Dashboard              | Integration           | API data appears correctly                   |
| Login workflow         | E2E                   | Authentication and navigation                |
| Investment creation    | E2E                   | Complete user journey                        |
| Role-based UI          | Integration + E2E     | Correct UI for different roles               |
| Accessibility          | Component + E2E       | Labels, keyboard access, accessible controls |

### **Example: multi-step financial planning wizard**

Suppose your application has five steps:

```
Personal Details
      |
      v
Financial Goals
      |
      v
Risk Assessment
      |
      v
Investment Selection
      |
      v
Review and Submit
```

As a senior developer, I would test:

**Unit tests**

- Step validation functions.
- Investment calculations.
- Risk assessment scoring.
- Data transformation.

**Integration tests**

- Moving from one step to another.
- Required-field validation.
- Conditional fields.
- Retaining entered information.
- API submission and error handling.

**E2E tests**

- Completing the entire wizard.
- Going back and editing previous answers.
- Submitting successfully.
- Recovering from an API failure.

This approach gives confidence in both individual business rules and the complete user journey.

## **13. Common senior React testing interview questions**

### **Q1. What is the difference between unit, integration, and E2E testing?**

<details><summary>Show Answer</summary>


Unit testing validates isolated functions or logic. Integration testing validates how multiple components and dependencies work together. E2E testing validates complete user workflows through a real browser.


</details>

### **Q2. Why do we use React Testing Library instead of testing component state directly?**

<details><summary>Show Answer</summary>


React Testing Library encourages testing through user-visible behavior. This makes tests less dependent on implementation details and more resilient when internal component structure changes.


</details>

### **Q3. What is the difference between Jest and Vitest?**

<details><summary>Show Answer</summary>


Both provide test runners, assertions, and mocking capabilities. Jest is mature and widely adopted, while Vitest integrates closely with Vite and reuses its configuration and transformation pipeline.


</details>

### **Q4. What is MSW and why is it useful?**

<details><summary>Show Answer</summary>


MSW intercepts network requests and provides controlled responses. It allows us to test the actual API service and component integration without depending on a live backend.


</details>

### **Q5. What is the difference between **`getBy`**, **`queryBy`**, and **`findBy`**?**

<details><summary>Show Answer</summary>


`getBy` finds an existing element or throws, `queryBy` returns `null` if an element is missing, and `findBy` waits asynchronously for an element to appear.


</details>

### **Q6. How do you test API loading, success, empty, and error states?**

<details><summary>Show Answer</summary>


I use MSW to mock different HTTP responses and React Testing Library to verify the corresponding UI states, including loading indicators, successful data, empty messages, and error messages.


</details>

### **Q7. How do you test a custom React hook?**

<details><summary>Show Answer</summary>


I use `renderHook` from React Testing Library's hooks API. I can verify the hook's returned values and state transitions, and provide wrapper components when it depends on Context or other providers.

Example:

```
import { renderHook, act } from "@testing-library/react";
import { useState } from "react";
import { expect, it } from "vitest";

function useCounter() {
  const [count, setCount] = useState(0);

  return {
    count,
    increment: () => setCount((value) => value + 1)
  };
}

it("increments the counter", () => {
  const { result } = renderHook(() => useCounter());

  act(() => {
    result.current.increment();
  });

  expect(result.current.count).toBe(1);
});
```


</details>

### **Q8. What is TDD?**

<details><summary>Show Answer</summary>


TDD is a test-first development approach following Red, Green, and Refactor. We first write a failing test, implement the minimum code to pass it, and then improve the implementation without breaking the tests.


</details>

### **Q9. Is 100% code coverage necessary?**

<details><summary>Show Answer</summary>


Not necessarily. Coverage indicates which code has been executed, but it does not measure whether tests verify the correct behavior. I prioritize business-critical functionality, edge cases, and meaningful assertions over chasing a coverage percentage.


</details>

### **Q10. How do you prevent flaky E2E tests?**

<details><summary>Show Answer</summary>


I use stable selectors, automatic waiting, isolated test data, controlled API responses, proper cleanup, and browser traces to investigate failures. I avoid arbitrary timeouts and dependencies between tests.


</details>

### **Q11. How do you test components that depend on Redux or React Router?**

<details><summary>Show Answer</summary>


I create reusable test wrappers that provide the required store, router, and other providers. I configure the initial state and route for each test rather than mocking the entire application environment.


</details>

### **Q12. How do you decide what should be mocked?**

<details><summary>Show Answer</summary>


I mock external boundaries such as backend APIs, third-party services, and expensive infrastructure. I avoid mocking the internal implementation of the component being tested because that can make tests less representative of real behavior.


</details>

## **14. Two-minute senior interview answer**

A strong interview response could sound like this:

"In enterprise React applications, I follow a testing strategy that combines unit, integration, and end-to-end testing.

For unit testing, I use Jest or Vitest to validate isolated business logic, utility functions, calculations, and custom validation rules.

For component and integration testing, I use React Testing Library. My preference is to test components from the user's perspective, using accessible queries such as `getByRole` and `getByLabelText`, rather than checking internal state or implementation details.

For API integration, I prefer MSW because it intercepts network requests and allows me to test success responses, empty data, loading states, and server errors without depending on a real backend.

For critical business journeys such as authentication, investment creation, and multi-step forms, I use Playwright or Cypress for end-to-end testing.

I also follow TDD where appropriate, especially for complex business rules. The Red, Green, and Refactor cycle helps ensure that the expected behavior is defined before implementation.

Finally, I integrate automated tests into the CI/CD pipeline so that linting, unit tests, integration tests, and important E2E workflows run before deployment.

My focus is not just achieving high code coverage, but building reliable tests that catch regressions and provide confidence when changing enterprise application features."

## **15. Quick revision sheet**

| Topic               | Remember                                       |
| ------------------- | ---------------------------------------------- |
| Unit testing        | Test isolated logic                            |
| Integration testing | Test collaborating components and dependencies |
| E2E testing         | Test complete user journeys                    |
| Jest                | Established JavaScript testing framework       |
| Vitest              | Vite-integrated testing framework              |
| RTL                 | Test user-visible behavior                     |
| `getBy`             | Immediate query                                |
| `queryBy`           | Useful for absence checks                      |
| `findBy`            | Asynchronous query                             |
| MSW                 | Network-level API mocking                      |
| Playwright          | Cross-browser automation                       |
| Cypress             | Browser testing and interactive debugging      |
| TDD                 | Red → Green → Refactor                         |
| Coverage            | Measures code execution, not test quality      |
| CI/CD               | Automates testing before deployment            |

## **16. Senior developer practice quiz**

Try these five interview-style questions.

**React Testing knowledge check**

5/5 answered

**1. You want to verify that a component displays data returned by an API. Which approach is most appropriate?**

Mock React useState directly

Use React Testing Library with MSW

Test only the component snapshot

Use only an E2E test

**Correct**

RTL verifies the UI and MSW intercepts the HTTP request, exercising the component's real API integration.

**2. Which query should you use when an element appears after an asynchronous API response?**

getByText

queryByText

findByText

getAllByText

**Incorrect – findByText**

findByText returns a Promise and waits for the matching element to appear.

**3. What does 100% branch coverage guarantee?**

The application has no bugs

Every possible user journey works

Every conditional branch was exercised

Every API was tested against production

**Correct**

Branch coverage measures execution of conditional branches. It does not guarantee correctness or absence of bugs.

**4. What is the correct TDD sequence?**

Green → Red → Refactor

Red → Green → Refactor

Refactor → Green → Red

Test → Deploy → Refactor

**Incorrect – Red → Green → Refactor**

First write a failing test, implement enough to pass it, and then refactor safely.

**5. What is the best approach for testing a critical login-to-investment workflow?**

Only unit testing

Only snapshot testing

E2E testing with Playwright or Cypress

Only testing the login button callback

**Incorrect – E2E testing with Playwright or Cypress**

An E2E test verifies the complete browser workflow, including navigation and visible outcomes.

