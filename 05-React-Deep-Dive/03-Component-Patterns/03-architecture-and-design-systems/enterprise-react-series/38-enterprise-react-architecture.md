# **Enterprise React Architecture**

**Feature-Based Folder Structure, Layered Architecture, Clean Architecture, Reusable Components, Custom Hooks, Services, and State Management**

Enterprise React architecture is about organizing an application so that it remains **scalable, maintainable, testable, reusable, and easy to extend** as the number of features and developers increases.

For a senior React developer, the important question is not just *where should a component live?* It is:

> How do we structure a React application so that business logic, UI, API communication, and state management remain independent and easy to maintain?

Let's use an enterprise **financial planning application** as a running example. It includes customer profiles, investments, financial goals, transactions, and reports.

## **1. Feature-Based Folder Structure**

A feature-based architecture organizes code around business functionality rather than only technical file types.

### **Traditional folder structure**

```text
src/
├── components/
├── hooks/
├── services/
├── pages/
├── utils/
├── contexts/
└── store/
```

This structure is easy to start with, but as the application grows, files belonging to the same feature become scattered.

For example, investment-related files might be spread across `components`, `hooks`, `services`, and `pages`.

### **Feature-based folder structure**

```text
src/
├── app/
│   ├── App.jsx
│   ├── routes.jsx
│   ├── providers/
│   └── store/
│
├── features/
│   ├── authentication/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── pages/
│   │   ├── authSlice.js
│   │   └── index.js
│   │
│   ├── customers/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── pages/
│   │   └── index.js
│   │
│   ├── investments/
│   │   ├── components/
│   │   │   ├── InvestmentList.jsx
│   │   │   └── InvestmentCard.jsx
│   │   ├── hooks/
│   │   │   └── useInvestments.js
│   │   ├── services/
│   │   │   └── investmentService.js
│   │   ├── pages/
│   │   │   └── InvestmentDashboard.jsx
│   │   ├── investmentSlice.js
│   │   └── index.js
│   │
│   ├── transactions/
│   └── reports/
│
├── shared/
│   ├── components/
│   │   ├── Button/
│   │   ├── Modal/
│   │   ├── DataTable/
│   │   └── Loader/
│   ├── hooks/
│   ├── utils/
│   └── constants/
│
├── infrastructure/
│   ├── api/
│   │   └── apiClient.js
│   └── storage/
│
└── main.jsx
```

### **Why use feature-based architecture?**

- **High cohesion:** Files related to one business feature stay together.
- **Low coupling:** Features avoid unnecessary dependencies on one another.
- **Maintainability:** Developers can locate and update feature-related code easily.
- **Scalability:** New features can be added without reorganizing the entire project.
- **Team ownership:** Different teams can work on separate features.

**Real-world scenario:** If the investment API changes, developers can usually update the investment service and related hook without touching customer profile or transaction modules.

### **When should you use a shared folder?**

Use `shared/` for genuinely reusable, business-independent building blocks.

For example:

- `Button` – reusable UI element.
- `Modal` – reusable dialog.
- `DataTable` – reusable table.
- `formatCurrency()` – reusable formatting utility.

Do not move every component into `shared/` simply because it is used twice. If a component represents investment-specific business behavior, keep it inside `features/investments`.

## **2. Layered Architecture**

Layered architecture separates an application into logical responsibilities.

A common React application can have these layers:

**Presentation Layer**

Pages, components, UI rendering, user interactions

**Application Layer**

Custom hooks, use cases, orchestration, application workflows

**Domain Layer**

Business rules, entities, validation, calculations

**Infrastructure Layer**

REST APIs, HTTP client, storage, external integrations

### **Example: Investment dashboard**

**Presentation layer**

Displays investment information.

```jsx
function InvestmentDashboard() {
  const { investments, loading, error } = useInvestments();

  if (loading) return <p>Loading investments...</p>;
  if (error) return <p>Unable to load investments.</p>;

  return (
    <InvestmentList investments={investments} />
  );
}
```

**Application layer**

Coordinates the UI with the service.

```js
import { useEffect, useState } from "react";
import { getInvestments } from "../services/investmentService";

export function useInvestments() {
  const [investments, setInvestments] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadInvestments() {
      try {
        setLoading(true);
        setError(null);

        const data = await getInvestments(controller.signal);
        setInvestments(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadInvestments();

    return () => controller.abort();
  }, []);

  return { investments, loading, error };
}
```

**Infrastructure layer**

Handles HTTP communication.

```js
export async function getInvestments(signal) {
  const response = await fetch("/api/investments", { signal });

  if (!response.ok) {
    throw new Error("Failed to fetch investments");
  }

  return response.json();
}
```

**Domain layer**

Contains business rules independently of React.

```js
export function calculateTotalInvestment(investments) {
  return investments.reduce(
    (total, investment) => total + investment.amount,
    0
  );
}
```

The key benefit is that the component does not need to know how the API works or how investment totals are calculated.

## **3. Clean Architecture in React**

Clean Architecture takes separation of concerns further by making **business rules independent of frameworks and external systems**.

The central principle is:

> Dependencies should point inward, toward the business rules, rather than outward toward implementation details.

For example, the investment calculation should not depend on React, Redux, Axios, or a REST API.

### **Clean Architecture structure**

```text
src/
├── domain/
│   ├── entities/
│   │   └── Investment.js
│   ├── repositories/
│   │   └── InvestmentRepository.js
│   └── useCases/
│       └── CalculatePortfolioValue.js
│
├── application/
│   └── useCases/
│       └── GetInvestments.js
│
├── infrastructure/
│   ├── api/
│   │   └── apiClient.js
│   └── repositories/
│       └── InvestmentRepositoryImpl.js
│
├── presentation/
│   ├── components/
│   ├── hooks/
│   └── pages/
│
└── app/
    ├── routes.jsx
    └── providers/
```

### **Example: Dependency direction**

Suppose the business requirement is to calculate the total value of a customer's investment portfolio.

**Step 1: Define the domain use case**

```js
// domain/useCases/CalculatePortfolioValue.js

export function calculatePortfolioValue(investments) {
  return investments.reduce(
    (total, investment) => total + investment.currentValue,
    0
  );
}
```

This function has no dependency on React or any API library.

**Step 2: Define a repository contract**

```js
// domain/repositories/InvestmentRepository.js

export class InvestmentRepository {
  async getInvestments() {
    throw new Error("Method must be implemented");
  }
}
```

This is a conceptual contract. In JavaScript, it can be represented by a class, a documented interface convention, or a TypeScript interface.

**Step 3: Implement the repository**

```js
// infrastructure/repositories/InvestmentRepositoryImpl.js

export class InvestmentRepositoryImpl {
  constructor(apiClient) {
    this.apiClient = apiClient;
  }

  async getInvestments(signal) {
    const response = await this.apiClient.get(
      "/investments",
      { signal }
    );

    return response.data;
  }
}
```

**Step 4: Create an application use case**

```js
// application/useCases/GetInvestments.js

export function createGetInvestments(repository) {
  return async function getInvestments(signal) {
    return repository.getInvestments(signal);
  };
}
```

**Step 5: Connect everything in the application composition root**

```js
const investmentRepository =
  new InvestmentRepositoryImpl(apiClient);

export const getInvestments =
  createGetInvestments(investmentRepository);
```

The React layer can now call `getInvestments()` without knowing which HTTP client or repository implementation is being used.

### **Why is this useful?**

Imagine your company changes its backend integration from REST to GraphQL.

Without clean boundaries, API-specific changes may spread across dozens of components.

With dependency inversion, you can replace the infrastructure implementation while preserving the domain rules and much of the application logic.

**Important distinction:** Not every React project needs the full Clean Architecture structure. It is valuable when business rules are complex, integrations are numerous, or the application has long-term maintenance requirements. For a small CRUD application, a simpler feature-based structure may be sufficient.

## **4. Reusable Components**

Reusable components reduce duplication and help maintain consistent UI behavior.

However, enterprise-level reusability is not just about creating a component that accepts many props. It is about designing components with clear responsibilities and predictable APIs.

### **Example: Reusable Button**

```jsx
function Button({
  children,
  variant = "primary",
  disabled = false,
  onClick,
  type = "button"
}) {
  return (
    <button
      type={type}
      className={`button button--${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}

export default Button;
```

Usage:

```jsx
<Button onClick={handleSave}>
  Save Investment
</Button>

<Button variant="secondary" onClick={handleCancel}>
  Cancel
</Button>
```

### **Example: Reusable DataTable**

```js
function DataTable({ columns, data, getRowKey }) {
  return (
    <table>
      <thead>
        <tr>
          {columns.map((column) => (
            <th key={column.key}>{column.label}</th>
          ))}
        </tr>
      </thead>

      <tbody>
        {data.map((row) => (
          <tr key={getRowKey(row)}>
            {columns.map((column) => (
              <td key={column.key}>
                {column.render
                  ? column.render(row[column.key], row)
                  : row[column.key]}
              </td>
            ))}
          </tr>
        ))}
      </tbody>
    </table>
  );
}
```

Usage:

```jsx
const columns = [
  { key: "name", label: "Investment Name" },
  { key: "amount", label: "Amount" },
  {
    key: "status",
    label: "Status",
    render: (status) => <strong>{status}</strong>
  }
];

<DataTable
  columns={columns}
  data={investments}
  getRowKey={(row) => row.id}
/>;
```

### **Component design principles**

| Principle             | Explanation                                                        |
| --------------------- | ------------------------------------------------------------------ |
| Single responsibility | Component should have a clear purpose.                             |
| Composition           | Allow children and slots instead of excessive configuration props. |
| Configurability       | Expose meaningful props for supported variations.                  |
| Predictability        | Same inputs should produce predictable output.                     |
| Accessibility         | Support keyboard navigation, labels, and semantic HTML.            |
| Testability           | Keep components easy to test in isolation.                         |

**Senior-level consideration:** Do not create a universal component with 30 props and multiple nested conditions just to maximize reuse. Prefer a small number of focused components composed together.

## **5. Custom Hooks**

Custom hooks allow us to extract and reuse stateful React logic across components.

They are particularly useful for:

- API calls and data fetching.
- Form state and validation.
- Pagination and sorting.
- Authentication state.
- Browser event listeners.
- Debouncing and throttling.
- Reusable UI workflows.

### **Example: Custom API hook**

```js
import { useEffect, useState } from "react";

function useApi(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchData() {
      try {
        setLoading(true);
        setError(null);

        const response = await fetch(url, {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("API request failed");
        }

        const result = await response.json();
        setData(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchData();

    return () => controller.abort();
  }, [url]);

  return { data, loading, error };
}

export default useApi;
```

Usage:

```js
function CustomerList() {
  const {
    data: customers,
    loading,
    error
  } = useApi("/api/customers");

  if (loading) return <p>Loading...</p>;
  if (error) return <p>Something went wrong.</p>;

  return (
    <ul>
      {customers?.map((customer) => (
        <li key={customer.id}>{customer.name}</li>
      ))}
    </ul>
  );
}
```

### **Custom hook vs utility function**

| Custom hook                | Utility function                                |
| -------------------------- | ----------------------------------------------- |
| Can use React hooks        | Cannot call React hooks                         |
| Can manage React state     | Usually operates on inputs and returns a result |
| Can use effects            | Cannot use React effects                        |
| Must follow Rules of Hooks | No Rules of Hooks requirement                   |
| Example: `useDebounce`     | Example: `formatCurrency`                       |

### **Important: Custom hooks do not automatically share state**

Consider:

```js
const first = useCounter();
const second = useCounter();
```

Each invocation creates its own hook state.

If two components need to share the same state, use a common owner and pass the state through props, Context, or an appropriate state-management solution.

## **6. Service Layer**

The service layer handles communication with external systems, especially backend APIs.

A common mistake is putting API calls directly inside every component.

### **Without a service layer**

```js
function CustomerList() {
  useEffect(() => {
    fetch("/api/customers")
      .then((response) => response.json())
      .then((data) => setCustomers(data));
  }, []);
}
```

This can lead to duplicated API logic, inconsistent error handling, and difficult testing.

### **With a service layer**

**API client**

```js
// infrastructure/api/apiClient.js

const BASE_URL = "/api";

export async function apiGet(endpoint, signal) {
  const response = await fetch(`${BASE_URL}${endpoint}`, {
    signal,
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error(`Request failed: ${response.status}`);
  }

  return response.json();
}
```

**Feature service**

```js
// features/customers/services/customerService.js

import { apiGet } from "../../../../infrastructure/api/apiClient";

export function getCustomers(signal) {
  return apiGet("/customers", signal);
}

export function getCustomerById(id, signal) {
  return apiGet(`/customers/${encodeURIComponent(id)}`, signal);
}
```

**Custom hook**

```js
import { useEffect, useState } from "react";
import { getCustomers } from "../services/customerService";

export function useCustomers() {
  const [customers, setCustomers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadCustomers() {
      try {
        const result = await getCustomers(controller.signal);
        setCustomers(result);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadCustomers();

    return () => controller.abort();
  }, []);

  return { customers, loading, error };
}
```

### **Responsibilities of each layer**

| Layer        | Responsibility                                        |
| ------------ | ----------------------------------------------------- |
| Component    | Display UI and handle user interactions               |
| Custom hook  | Manage React state and coordinate UI behavior         |
| Service      | Execute API operations                                |
| API client   | Handle HTTP configuration and common request behavior |
| Domain logic | Apply business rules and calculations                 |

In larger applications, services should also consider authentication, request timeouts, response normalization, logging, and consistent error handling. Avoid putting sensitive authorization decisions only in the frontend; the backend must enforce access control.

## **7. State Management in Enterprise React**

State management is one of the most important architectural decisions.

Not every state belongs in Redux or Context. First identify the type of state and where it is needed.

### **Types of application state**

| State type               | Example                     | Suitable approach                   |
| ------------------------ | --------------------------- | ----------------------------------- |
| Local UI state           | Modal open/closed           | `useState`                          |
| Complex local state      | Multi-step form             | `useReducer`                        |
| Shared application state | Logged-in user              | Context or Redux                    |
| Server state             | Customer API data           | TanStack Query or RTK Query         |
| URL state                | Search filters, page number | React Router search params          |
| Persistent client state  | User preferences            | Storage with appropriate safeguards |

### **A. Local state – useState**

Use when state belongs to one component.

```jsx
function InvestmentFilter() {
  const [status, setStatus] = useState("active");

  return (
    <select
      value={status}
      onChange={(event) => setStatus(event.target.value)}
    >
      <option value="active">Active</option>
      <option value="closed">Closed</option>
    </select>
  );
}
```

### **B. Complex state – useReducer**

Use when multiple related state transitions are involved.

```jsx
import { useReducer } from "react";

const initialState = {
  step: 1,
  customer: null,
  goals: [],
  completed: false
};

function wizardReducer(state, action) {
  switch (action.type) {
    case "SET_CUSTOMER":
      return {
        ...state,
        customer: action.payload
      };

    case "SET_GOALS":
      return {
        ...state,
        goals: action.payload
      };

    case "NEXT_STEP":
      return {
        ...state,
        step: state.step + 1
      };

    case "COMPLETE":
      return {
        ...state,
        completed: true
      };

    default:
      return state;
  }
}

function FinancialWizard() {
  const [state, dispatch] = useReducer(
    wizardReducer,
    initialState
  );

  return (
    <button onClick={() => dispatch({ type: "NEXT_STEP" })}>
      Next Step
    </button>
  );
}
```

### **C. Context API**

Context is useful for sharing values across a component tree without passing props through every intermediate component.

Example: theme or authenticated user information.

```jsx
import { createContext, useContext } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const user = { id: 1, role: "advisor" };

  return (
    <AuthContext.Provider value={user}>
      {children}
    </AuthContext.Provider>
  );
}

export function useAuth() {
  return useContext(AuthContext);
}
```

Context is not automatically a complete replacement for Redux. When a context value changes, components consuming it may re-render. Split contexts by responsibility and consider selector-based state management for large, frequently changing state.

### **D. Redux Toolkit**

Use Redux Toolkit when an application needs centralized client-side state, predictable updates, middleware, debugging, or coordination across many features.

```js
import { createSlice } from "@reduxjs/toolkit";

const investmentSlice = createSlice({
  name: "investments",
  initialState: {
    selectedInvestment: null
  },
  reducers: {
    setSelectedInvestment(state, action) {
      state.selectedInvestment = action.payload;
    },

    clearSelectedInvestment(state) {
      state.selectedInvestment = null;
    }
  }
});

export const {
  setSelectedInvestment,
  clearSelectedInvestment
} = investmentSlice.actions;

export default investmentSlice.reducer;
```

Redux Toolkit uses Immer internally, so the reducer syntax shown can safely express immutable updates.

### **E. Server state – TanStack Query or RTK Query**

Server state is different from ordinary UI state.

It includes data fetched from APIs, along with concerns such as:

- Caching.
- Background refetching.
- Request deduplication.
- Loading and error status.
- Cache invalidation.
- Optimistic updates.

For example, TanStack Query:

```js
import { useQuery } from "@tanstack/react-query";

function InvestmentList() {
  const {
    data,
    isPending,
    isError
  } = useQuery({
    queryKey: ["investments"],
    queryFn: async () => {
      const response = await fetch("/api/investments");

      if (!response.ok) {
        throw new Error("Failed to fetch investments");
      }

      return response.json();
    }
  });

  if (isPending) return <p>Loading...</p>;
  if (isError) return <p>Unable to load investments.</p>;

  return <p>Total investments: {data.length}</p>;
}
```

**Senior-level recommendation:** Don't store every API response in Redux just because Redux exists in the project. Choose a dedicated server-state solution when caching and synchronization are important. Avoid maintaining duplicate sources of truth.

## **8. How These Architectural Layers Work Together**

Let's connect everything in one real-world scenario.

**Requirement:** An advisor opens a customer's investment dashboard and views the customer's investments.

**InvestmentDashboard.jsx**

Presentation – displays the investment list

**useInvestments()**

Application – manages loading, error, and data flow

**getInvestments()**

Feature service – performs the investment operation

**API Client / Repository**

Infrastructure – communicates with the backend

**Backend API / Database**

External data source

The response travels back through the application flow, and React renders the updated UI.

The domain layer can independently calculate portfolio values, validate business rules, or determine investment eligibility.

**Important:** This is a logical architecture. In a real application, some layers may be combined, and server-state libraries may replace custom fetching hooks.

## **9. Choosing the Right State Management Approach**

A common senior-level interview question is: *Why would you choose Redux over Context or useState?*

Here is a practical comparison:

| Requirement                        | Recommended approach       |
| ---------------------------------- | -------------------------- |
| Simple component state             | `useState`                 |
| Multiple related state transitions | `useReducer`               |
| Theme and simple shared values     | Context                    |
| Large shared client state          | Redux Toolkit              |
| API caching and synchronization    | TanStack Query / RTK Query |
| Search filters and pagination      | URL search parameters      |
| Complex form state                 | React Hook Form or Formik  |

### **Example: Financial planning wizard**

Imagine a wizard with these steps:

1. Customer information.
2. Financial goals.
3. Income and expenses.
4. Investment selection.
5. Review and confirmation.

How would you manage the state?

- Use `useReducer` for the wizard's related step transitions.
- Use React Hook Form for field values and validation.
- Use a server-state library for loading investment products.
- Keep the current step or shareable filters in the URL when appropriate.
- Use Context or Redux only if wizard data must be accessed across distant parts of the application.

This avoids putting the entire application state into one global store.

## **10. Testing Enterprise React Architecture**

Good architecture makes testing easier because responsibilities are separated.

| Layer        | What to test                     | Typical tool          |
| ------------ | -------------------------------- | --------------------- |
| Domain       | Business calculations and rules  | Vitest / Jest         |
| Services     | API behavior and error handling  | Vitest / Jest         |
| Custom hooks | State and effect behavior        | React Testing Library |
| Components   | Rendering and user interactions  | React Testing Library |
| Integration  | Multiple layers working together | Testing Library + MSW |
| End-to-end   | Complete user workflows          | Playwright / Cypress  |

### **Example: Test business logic**

```js
import { describe, expect, it } from "vitest";
import { calculatePortfolioValue } from "./CalculatePortfolioValue";

describe("calculatePortfolioValue", () => {
  it("calculates the total investment value", () => {
    const investments = [
      { currentValue: 10000 },
      { currentValue: 20000 },
      { currentValue: 15000 }
    ];

    expect(calculatePortfolioValue(investments)).toBe(45000);
  });

  it("returns zero for an empty portfolio", () => {
    expect(calculatePortfolioValue([])).toBe(0);
  });
});
```

Notice that we can test this business function without rendering a React component or calling an API.

### **Example: Integration testing**

For an investment dashboard, verify:

- Loading indicator appears while data is being fetched.
- Investment list appears after a successful response.
- Error message appears when the API fails.
- Empty-state message appears when there are no investments.
- Filtering displays the correct investments.

Use mocked API responses rather than relying on a live backend in ordinary automated tests.

## **11. Real-World Enterprise Scenario: Refactoring a Poorly Structured React Application**

**Scenario:** You join a financial services company. Its React application has grown significantly, and developers are facing maintenance problems.

### **Existing problems**

| Problem                                     | Impact                    |
| ------------------------------------------- | ------------------------- |
| API calls inside components                 | Duplicated HTTP logic     |
| Business calculations inside JSX            | Difficult testing         |
| One large global Redux store                | Unnecessary coupling      |
| Duplicate components                        | Inconsistent UI           |
| Shared state passed through many props      | Prop drilling             |
| Large components with many responsibilities | Difficult maintenance     |
| API response logic mixed with UI            | Difficult backend changes |

### **Your refactoring approach**

1. **Understand the existing application**

   Identify business features, routes, dependencies, API calls, state ownership, and critical user journeys.
2. **Introduce feature-based modules**

   Organize customers, investments, transactions, reports, and authentication separately.
3. **Extract reusable components**

   Create common buttons, modals, tables, loaders, and form controls.
4. **Separate business logic**

   Move financial calculations and validation rules out of JSX.
5. **Introduce service and application layers**

   Centralize API operations and coordinate workflows through hooks or use cases.
6. **Review state management**

   Separate local UI state, shared client state, URL state, and server state.
7. **Add automated tests and refactor incrementally**

   Protect existing behavior before changing important modules. Measure performance rather than assuming a refactor has improved it.

**Expected outcome:** Better separation of responsibilities, easier testing, reduced duplication, clearer ownership, and safer feature development.

Avoid rewriting the entire application at once. Incremental refactoring reduces delivery risk.

## **12. Common Architecture Mistakes**

| Mistake                                                  | Better approach                                                    |
| -------------------------------------------------------- | ------------------------------------------------------------------ |
| Creating too many unnecessary folders                    | Start simple and introduce layers when justified.                  |
| Putting all components in `shared/`                      | Keep feature-specific components inside their feature.             |
| Calling APIs directly in every component                 | Use services or a server-state solution.                           |
| Putting all state in Redux                               | Choose state management based on state ownership and requirements. |
| Making every component reusable                          | Reuse components where responsibilities genuinely overlap.         |
| Putting business rules inside JSX                        | Extract independent domain functions.                              |
| Creating huge custom hooks                               | Split hooks by responsibility.                                     |
| Using Context for every state                            | Consider update frequency and consumer requirements.               |
| Building full Clean Architecture for a small application | Apply architectural complexity proportionally.                     |
| Duplicating API data across Redux and Query caches       | Maintain one authoritative source for each kind of state.          |

## **13. Senior React Developer Interview Questions and Answers**

### **Q1. What is feature-based architecture in React?**

**Answer:** Feature-based architecture organizes an application around business functionality rather than technical file types. For example, customer management, investments, transactions, and reports have their own components, hooks, services, and state. This improves cohesion, maintainability, and team ownership.

### **Q2. What is the difference between layered architecture and Clean Architecture?**

**Answer:** Layered architecture separates responsibilities into layers such as presentation, application, domain, and infrastructure. Clean Architecture adds a stronger dependency rule: business rules should not depend on UI frameworks, databases, or external services. It encourages dependency inversion and independently testable business logic.

### **Q3. How do you decide whether a component should be reusable?**

**Answer:** I look for repeated UI behavior, common responsibilities, and a stable component API. I extract genuinely shared functionality into reusable components, but keep business-specific components inside their respective features. I avoid creating overly generic components with too many conditional props.

### **Q4. What is the difference between a custom hook and a service?**

**Answer:** A custom hook manages React-related behavior such as state, effects, and lifecycle integration. A service handles operations such as API communication. I keep HTTP communication in services and use custom hooks to connect those services with the component lifecycle.

### **Q5. Does a custom hook share state between components?**

**Answer:** No. Each invocation of a custom hook has its own state. If multiple components need the same state, I use a common state owner, Context, Redux, or another shared state solution.

### **Q6. When would you use Redux Toolkit instead of Context API?**

**Answer:** Context is suitable for relatively simple shared values, such as theme or authenticated user information. Redux Toolkit is useful when client-side state is complex, shared across many features, and needs predictable updates, middleware, debugging, or centralized coordination.

### **Q7. Why should API calls not be placed directly inside every component?**

**Answer:** It creates duplicated request logic and makes error handling, testing, and maintenance difficult. I centralize API communication in services or a server-state library and keep components focused on rendering and user interactions.

### **Q8. How do you manage server state versus client state?**

**Answer:** Client state includes UI-specific values such as modal visibility, selected tabs, and user interactions. Server state represents backend data and requires caching, synchronization, refetching, and invalidation. I generally use local React state or Redux for client state and TanStack Query or RTK Query for server state.

### **Q9. How do you prevent circular dependencies between features?**

**Answer:** I establish clear module boundaries, expose only necessary public APIs, and avoid importing internal implementation files from other features. Shared functionality should live in appropriate shared or domain modules. I also use dependency rules and code reviews to identify problematic imports.

### **Q10. How do you introduce a new architecture into an existing enterprise React application?**

**Answer:** I first understand the existing application and identify high-impact areas. Then I introduce feature boundaries, extract services and reusable components, separate business logic, and improve state ownership incrementally. I protect existing behavior with automated tests and measure the impact after each change.

## **14. Two-Minute Interview-Ready Answer**

A strong way to explain your architecture approach in an interview:

I generally prefer a feature-based architecture for enterprise React applications because it keeps business-related code together and makes the application easier to scale and maintain.

I organize the application into modules such as customers, investments, transactions, and reports. Each feature can contain its own components, custom hooks, services, and state management.

I follow separation of concerns by keeping presentation logic inside components, React-specific stateful behavior inside custom hooks, API communication inside service layers, and business rules inside independent functions or domain modules.

For reusable UI, I create common components such as buttons, modals, tables, and loaders. I prefer composition over creating overly generic components with too many props.

For state management, I use `useState` for local state, `useReducer` for complex local workflows, Context for suitable shared values, and Redux Toolkit when centralized client-side state is required. For server data, I consider TanStack Query or RTK Query to handle caching and synchronization.

For larger applications with complex business rules, I apply Clean Architecture principles so that business logic remains independent of React and external API implementations.

Finally, I focus on testing, clear module boundaries, incremental refactoring, and avoiding unnecessary architectural complexity.

## **15. Quick Revision Notes**

| Concept                    | Key takeaway                             |
| -------------------------- | ---------------------------------------- |
| Feature-based architecture | Organize by business features            |
| Layered architecture       | Separate responsibilities                |
| Clean Architecture         | Keep business rules independent          |
| Reusable components        | Reuse common UI behavior                 |
| Custom hooks               | Reuse React stateful logic               |
| Service layer              | Centralize API operations                |
| `useState`                 | Local component state                    |
| `useReducer`               | Complex related state transitions        |
| Context                    | Share values across component trees      |
| Redux Toolkit              | Centralized client-side state            |
| TanStack Query             | Server-state caching and synchronization |
| Testing                    | Verify each layer independently          |

## **16. Test Your Understanding**

**Enterprise Architecture Quiz**

5/5 answered

**1. A customer API is used by five components. Where should the HTTP request logic primarily live?**

Inside each component

In a service or server-state query function

Inside CSS modules

Inside the router

**Correct answer: In a service or server-state query function**

Centralizing API operations avoids duplicated HTTP logic and makes testing easier.

**2. Two components call the same custom hook. Do they automatically share the hook's state?**

Yes, always

Only when wrapped in Context

No, each hook invocation has its own state

Only in production

**Correct answer: No, each hook invocation has its own state**

Custom hooks reuse logic, not automatically the same state instance.

**3. Where should an investment eligibility calculation ideally live?**

Inside JSX

In an independent domain/business function

Inside a CSS file

Inside a route definition

**Correct**

Business rules should be independent of presentation and easy to test.

**4. Which solution is designed to handle API caching and background refetching?**

CSS Modules

useRef

TanStack Query

React.memo

**Correct answer: TanStack Query**

TanStack Query manages server-state caching, refetching, and synchronization.

**5. What is the main dependency principle of Clean Architecture?**

Domain depends on React

All layers depend on the API client

Dependencies point toward business rules

Components directly access databases

**Correct answer: Dependencies point toward business rules**

Business rules should not depend on external implementation details.

