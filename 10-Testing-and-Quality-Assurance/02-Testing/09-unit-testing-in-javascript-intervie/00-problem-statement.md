Here are comprehensive, interview-ready answers for **Q1 through Q23** from your JavaScript Unit Testing screenshots, designed to highlight practical developer experience, modern testing frameworks (Jest/Vitest), and core software architecture principles.

---

### **Q1 & Q19: How to unit test an object with database queries / Strategy for database-driven apps?**

Unit tests must run in isolation without connecting to a real database:

1. **Mock the Database Client/ORM:** Mock the database layer (e.g., Prisma, Knex, Mongoose, or `pg`) to return canned data structures.
2. **Repository Pattern:** Abstract database operations into repository methods so business logic functions accept an injected or mocked repository dependency.
3. **In-Memory Databases:** For integration tests, use lightweight in-memory databases (like SQLite in-memory or Dockerized test instances), but keep unit tests purely mocked for speed.

```javascript
// Example using Jest mocking a database service
import { getUserProfile } from "./userService";
import db from "./db";

jest.mock("./db"); // Mocks the database instance

test("returns user profile correctly", async () => {
  db.query.mockResolvedValue([{ id: 1, name: "Alice" }]); // Mock DB response
  const user = await getUserProfile(1);
  expect(user.name).toBe("Alice");
});
```

---

### **Q2 & Q9: Difference between Unit Tests, Integration Tests, and Functional Tests?**

| Test Type               | Scope                                          | Execution Speed                | Focus                                                                         |
| ----------------------- | ---------------------------------------------- | ------------------------------ | ----------------------------------------------------------------------------- |
| **Unit Test**           | Isolated function, module, or component.       | Extremely fast (milliseconds). | Logic correctness of single code units in isolation.                          |
| **Integration Test**    | Interaction between multiple modules/services. | Moderate speed.                | Verifies APIs, DB connections, or multi-component flows work together.        |
| **Functional/E2E Test** | Full system flow from end-user perspective.    | Slow (seconds to minutes).     | Validates business requirements and user journeys (e.g., Cypress/Playwright). |

---

### **Q3 & Q11: What is Mocking, and when/where should I use it?**

**Mocking** is the practice of replacing a real dependency (API, file system, database, timer, external module) with a fake implementation that simulates its behavior under controlled conditions.

**When to use Mocking:**

- Network calls (`fetch`, `axios`).
- Database or file system operations.
- Non-deterministic functions (`Date.now()`, `Math.random()`).
- Heavy dependencies that slow down test suites.

---

### **Q4: Should unit tests be written for Getters and Setters?**

- **No (generally):** Simple pass-through getters/setters (`get name() { return this._name; }`) do not contain business logic and add unnecessary maintenance overhead.
- **Yes:** Only if the getter/setter contains validation, transformations, calculations, or side effects.

---

### **Q5: What's the difference between Mocking an object or Spying on it?**

- **Mock:** Completely replaces the target object/function with a fake implementation, ignoring the original logic.
- **Spy:** Wraps an **existing real method**, allowing you to record execution metadata (call count, parameters, return values) while keeping the real implementation intact (or optionally overriding it).

```javascript
// Spy Example
const calculator = { add: (a, b) => a + b };
const spy = jest.spyOn(calculator, "add");

calculator.add(2, 3);
expect(spy).toHaveBeenCalledWith(2, 3); // Checks invocation without breaking functionality
```

---

### **Q6: What do I lose by adopting TDD? What are the disadvantages of Test Driven Development?**

- **Higher Initial Setup Time:** Writing tests before implementation slows down early prototyping phases.
- **Maintenance Overhead:** Poorly written tests coupled to implementation details require constant rewriting when refactoring code.
- **False Security:** Passing unit tests doesn't guarantee system integration or UX quality.
- **Learning Curve:** Requires discipline and training across the development team.

---

### **Q7, Q12 & Q22: Should I unit test private methods? How do I test a private method/class?**

- **Rule:** **Do not test private methods directly.**
- **Why:** Private methods are internal implementation details. Unit tests should test public contracts (inputs and outputs).
- **How to test them:** Test private methods **indirectly through public methods** that invoke them. If a private method becomes so complex that it needs its own dedicated unit tests, extract it into its own separate utility module with a public interface.

---

### **Q8: Fundamental value of Unit Tests vs Integration Tests?**

- **Unit Tests:** Provide fast feedback during development, precise error localization, and serve as executable documentation for individual functions.
- **Integration Tests:** Provide high confidence that distinct modules, services, and external interfaces work together correctly in real-world environments.

---

### **Q10: Name some Unit Testing benefits for devs that you personally experienced**

1. **Refactoring Confidence:** Safely upgrade dependencies or rewrite internal code without breaking existing features.
2. **Built-in Documentation:** Tests explicitly demonstrate how functions are supposed to be invoked and handled.
3. **Better Software Design:** Writing unit tests forces modular, loosely-coupled code structures (Dependency Injection).

---

### **Q13: How can I unit test a GUI?**

Use component testing frameworks like **React Testing Library** or **Vue Testing Library**:

1. Focus on testing **user interactions and DOM state** (e.g., clicking buttons, firing input events).
2. Avoid testing internal component implementation state.
3. Query elements by accessible roles and labels (`getByRole('button', { name: /submit/i })`).

---

### **Q14 & Q16: Is writing Unit Tests worth it for already existing/exciting production projects?**

**Yes**, but avoid attempting 100% coverage immediately:

1. Start by adding tests around **critical business paths** and frequently modified features.
2. Add a unit test whenever a bug is reported to reproduce and prevent regressions (**Regression Testing**).
3. Enforce unit tests on all **newly created features and refactored code**.

---

### **Q15: What is a reasonable Code Coverage % for unit tests (and why)?**

- **Target:** **70% – 80% coverage**.
- **Why:** Chasing 100% code coverage leads to diminishing returns, forcing developers to write trivial tests for boilerplate code rather than testing complex edge cases. Coverage measures which lines executed, not whether the assertions are meaningful.

---

### **Q17: Explain what is Arrange-Act-Assert (AAA) pattern?**

The **AAA pattern** is a standard structure for organizing unit test code cleanly:

1. **Arrange:** Set up variables, state, mocks, and inputs required for the test.
2. **Act:** Invoke the target function or method being tested.
3. **Assert:** Verify that the output matches expected results or side effects.

```javascript
test("calculates discount correctly", () => {
  // Arrange
  const price = 100;
  const discountRate = 0.2;

  // Act
  const finalPrice = calculateDiscount(price, discountRate);

  // Assert
  expect(finalPrice).toBe(80);
});
```

---

### **Q18: What are best practices for Unit Testing methods that use cache heavily?**

1. **Inject the Cache Instance:** Pass the caching layer as a dependency so it can be mocked or reset easily in tests.
2. **Test Cache Miss:** Verify that the primary source (e.g., DB or API) is called when cache is empty, and the cache is updated with the result.
3. **Test Cache Hit:** Verify that data is returned directly from the cache without hitting the underlying DB/API.
4. **Isolate Cache State:** Clear or flush the cache in `beforeEach()` hooks to prevent test leakage across cases.

---

### **Q20: What is Unit test, Integration Test, Smoke test, Regression Test and what are the differences between them?**

| Test Type            | Definition & Purpose                                                                                          |
| -------------------- | ------------------------------------------------------------------------------------------------------------- |
| **Unit Test**        | Tests individual functions or components in strict isolation.                                                 |
| **Integration Test** | Tests interactions between multiple modules, databases, or external services.                                 |
| **Smoke Test**       | Quick high-level check ("sanity check") after a deployment to ensure core builds and basic paths don't crash. |
| **Regression Test**  | Running test suites after code changes to guarantee existing features weren't broken by new code.             |

---

### **Q21: What is the best way to unit test a method that doesn't return anything (`void`)?**

Since `void` methods have no return value, test their **observable side effects**:

1. **State Mutation:** Check if an object's internal state changed as a result of the call.
2. **Interaction Testing:** Verify that dependencies (e.g., logger, API, DB) were called with expected arguments using **spies or mocks**.

```javascript
test("logs user action on audit", () => {
  const loggerSpy = jest.spyOn(logger, "info");
  auditUserAction("USER_LOGIN"); // void function

  expect(loggerSpy).toHaveBeenCalledWith("Action logged: USER_LOGIN");
});
```

---

### **Q23: Is Unit Testing worth the effort?**

**Yes.** While unit testing adds upfront development effort, it drastically reduces long-term software maintenance costs, lowers production bug occurrences, speeds up continuous integration pipelines, and enables confident code refactoring at scale.

For a **Senior React Developer interview**, you can answer this question by explaining your experience with unit testing, the tools you use, and how you test React components.

## **1. Interview-ready answer**

**Question: Do you have experience writing unit test cases? What testing framework/tools do you use?**

You can frame your answer like this:

"Yes, I have experience writing unit test cases for React applications. I use **Jest** or **Vitest** as the test runner and assertion framework, along with **React Testing Library** to test React components from the user's perspective.

I write unit tests for:

- React components and their rendering.
- User interactions such as clicks, form submissions and input changes.
- Custom hooks.
- API success, failure and loading scenarios.
- Form validations and conditional rendering.
- Utility functions and business logic.

I also use **Mock Service Worker (MSW)** to mock API responses and **Jest coverage or Vitest coverage** to measure test coverage.

My goal is to ensure that components behave correctly, edge cases are handled, and existing functionality does not break when new changes are introduced."

## **2. Testing tools in React**

| Tool                   | Purpose                                        |
| ---------------------- | ---------------------------------------------- |
| Jest                   | Test runner, assertions and mocking            |
| Vitest                 | Fast test runner, especially for Vite projects |
| React Testing Library  | Test React components                          |
| MSW                    | Mock REST API requests                         |
| jest-dom               | DOM-related assertions                         |
| Cypress / Playwright   | End-to-end testing                             |
| Istanbul / V8 coverage | Measure code coverage                          |

## **3. Real-world banking application example**

Suppose you are developing a banking dashboard with a transaction history component.

You should write test cases for:

| Scenario                  | Expected result                   |
| ------------------------- | --------------------------------- |
| Component loads           | Transaction page renders          |
| API returns data          | Transactions display              |
| API returns empty array   | No transactions message displays  |
| API is loading            | Loading indicator displays        |
| API fails                 | Error message displays            |
| User searches transaction | Matching transactions display     |
| User filters by date      | Transactions match selected dates |
| User clicks Download      | Download action is triggered      |

## **4. Example: React unit test**

Component:

```javascript
export function Greeting({ name }) {
  return <h1>Welcome, {name}</h1>;
}
```

Unit test using Vitest and React Testing Library:

```javascript
import { render, screen } from "@testing-library/react";
import { describe, it, expect } from "vitest";
import { Greeting } from "./Greeting";

describe("Greeting component", () => {
  it("should display the welcome message", () => {
    render(<Greeting name="Sudhir" />);

    expect(
      screen.getByText("Welcome, Sudhir")
    ).toBeInTheDocument();
  });
});
```

## **5. Important senior-level interview questions**

1. What is the difference between unit testing, integration testing and end-to-end testing?
2. What is the difference between Jest and React Testing Library?
3. How do you test API calls in React?
4. How do you mock API responses?
5. How do you test custom hooks?
6. How do you test asynchronous operations?
7. How do you test loading, success and error states?
8. How do you test components that use Redux or Context API?
9. What is code coverage? Is 100% coverage necessary?
10. How do you test a component that has multiple child components?

**My recommendation:** If your React project uses Vite, learn **Vitest + React Testing Library + MSW**. This is a practical combination for modern React applications.

We can next build a complete banking dashboard unit-testing project, starting from component tests and progressing to API mocking, custom hooks, Redux and code coverage.

# **React Unit Testing – 10 Senior Developer Interview Questions**

Let's understand all 10 questions with **real-world banking application examples**, code snippets, and interview-ready answers.

For practical examples, we'll use:

- **Vitest** – Test runner and assertions.
- **React Testing Library (RTL)** – Test React components.
- **MSW** – Mock API requests.
- **Redux Toolkit** – State management examples.

## **1. What is the difference between unit testing, integration testing and end-to-end testing?**

These three testing approaches verify an application at different levels.

Unit testing

**Tests an individual function or component.**

Example: Verify that a transaction amount formatter converts `10000` into `₹10,000`.

Focus: Individual functionality.

Integration testing

**Tests whether multiple components or modules work together.**

Example: Verify that selecting a transaction date filter calls the API and displays the filtered transactions.

Focus: Interaction between modules.

End-to-end testing

**Tests the complete application workflow from the user's perspective.**

Example: Login → Open dashboard → View transactions → Filter transactions → Download statement.

Focus: Complete business workflow.

### **Comparison**

| Feature      | Unit           | Integration            | E2E                 |
| ------------ | -------------- | ---------------------- | ------------------- |
| Scope        | Small          | Multiple modules       | Entire application  |
| Speed        | Fast           | Medium                 | Slower              |
| Dependencies | Usually mocked | Some real interactions | More realistic      |
| Tools        | Vitest, Jest   | RTL, Vitest            | Playwright, Cypress |
| Main purpose | Correctness    | Module interaction     | User workflow       |

**Interview answer:**

"Unit testing validates individual functions or components. Integration testing verifies whether different modules work correctly together. End-to-end testing validates complete user workflows through the application, such as login and completing a fund transfer."

## **2. What is the difference between Jest and React Testing Library?**

This is a very common React interview question.

**Jest** is a JavaScript testing framework, whereas **React Testing Library** is a library for testing React components through their rendered DOM and user interactions.

| Jest                                | React Testing Library                    |
| ----------------------------------- | ---------------------------------------- |
| Test runner and assertion framework | React component testing library          |
| Provides `describe`, `it`, `expect` | Provides `render`, `screen`, `fireEvent` |
| Supports mocks and spies            | Helps interact with rendered components  |
| Can test JavaScript functions       | Focuses on user-visible behavior         |
| Not React-specific                  | Designed for React testing               |

### **Example**

React component:

```javascript
function LoginButton() {
  return <button>Login</button>;
}
```

Test:

```javascript
import { render, screen } from "@testing-library/react";
import { expect, it } from "vitest";

it("should display Login button", () => {
  render(<LoginButton />);

  expect(
    screen.getByRole("button", { name: "Login" })
  ).toBeInTheDocument();
});
```

Here:

- Vitest provides `it` and `expect`.
- React Testing Library provides `render` and `screen`.
- jest-dom provides `toBeInTheDocument()`.

**Senior-level point:** React Testing Library encourages testing what users can see and do instead of testing internal implementation details.

## **3. How do you test API calls in React?**

Suppose your banking application calls an API to retrieve transaction history.

API:

```javascript
GET /api/transactions
```

Expected response:

```json
[
  {
    "id": 1,
    "description": "Salary Credit",
    "amount": 50000
  },
  {
    "id": 2,
    "description": "Electricity Bill",
    "amount": -2000
  }
]
```

### **Step 1: Create API service**

```javascript
// transactionService.js

export async function getTransactions() {
  const response = await fetch("/api/transactions");

  if (!response.ok) {
    throw new Error("Failed to fetch transactions");
  }

  return response.json();
}
```

### **Step 2: Create React component**

```javascript
import { useEffect, useState } from "react";
import { getTransactions } from "./transactionService";

function TransactionList() {
  const [transactions, setTransactions] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    getTransactions()
      .then(setTransactions)
      .catch(() => setError("Unable to load transactions"))
      .finally(() => setLoading(false));
  }, []);

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  if (transactions.length === 0) {
    return <p>No transactions found</p>;
  }

  return (
    <ul>
      {transactions.map((transaction) => (
        <li key={transaction.id}>
          {transaction.description}: {transaction.amount}
        </li>
      ))}
    </ul>
  );
}

export default TransactionList;
```

### **Step 3: Test API-related behavior**

Instead of calling the real backend, mock the API response.

```javascript
import { render, screen } from "@testing-library/react";
import { vi, it, expect } from "vitest";
import TransactionList from "./TransactionList";
import { getTransactions } from "./transactionService";

vi.mock("./transactionService", () => ({
  getTransactions: vi.fn()
}));

it("should display transactions", async () => {
  getTransactions.mockResolvedValue([
    {
      id: 1,
      description: "Salary Credit",
      amount: 50000
    }
  ]);

  render(<TransactionList />);

  expect(
    await screen.findByText("Salary Credit: 50000")
  ).toBeInTheDocument();
});
```

**Interview answer:**

"I separate API logic into service files. In unit tests, I mock the service response and verify whether the component correctly displays the returned data, handles errors and manages loading states."

## **4. How do you mock API responses?**

API mocking means simulating backend responses without making actual network requests.

There are three common approaches:

