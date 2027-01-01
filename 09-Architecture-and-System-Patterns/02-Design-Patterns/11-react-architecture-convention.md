For a **senior React developer**, naming conventions and folder structures should focus on readability, maintainability, scalability, reusability, and team collaboration.

The best approach is to use a **feature-based folder structure**, combined with consistent naming conventions.

# **1. React naming conventions**

Follow consistent naming conventions across the project.

| Element           | Naming convention    | Example             |
| ----------------- | -------------------- | ------------------- |
| Components        | PascalCase           | `UserProfile.jsx`   |
| Component files   | PascalCase           | `UserDashboard.tsx` |
| Custom hooks      | camelCase with `use` | `useAuth.ts`        |
| Functions         | camelCase            | `getUserDetails()`  |
| Variables         | camelCase            | `userDetails`       |
| Constants         | UPPER_SNAKE_CASE     | `API_BASE_URL`      |
| Event handlers    | handle + action      | `handleSubmit()`    |
| Boolean variables | is/has/can/should    | `isLoading`         |
| Context           | PascalCase           | `AuthContext.tsx`   |
| Services          | camelCase            | `userService.ts`    |
| Utilities         | camelCase            | `formatDate.ts`     |
| CSS modules       | Component.module.css | `Button.module.css` |
| Types/interfaces  | PascalCase           | `UserResponse`      |

### **Practical examples**

**Component naming**

```javascript
// Good
function UserProfile() {
  return <div>User Profile</div>;
}

export default UserProfile;
```

Avoid:

```javascript
function userprofile() {}
function user_profile() {}
```

**Custom hook naming**

```javascript
// Good
function useUserDetails(userId) {
  // API and state management
}
```

Custom hooks should always start with `use`.

**Event handler naming**

```js
function UserForm() {
  const handleSubmit = () => {
    console.log("Form submitted");
  };

  return <button onClick={handleSubmit}>Submit</button>;
}
```

**Boolean naming**

```javascript
const isLoading = true;
const hasPermission = false;
const canEdit = true;
```

# **2. Recommended React folder structure**

For a medium-to-large enterprise React application, I recommend a feature-based architecture.

**src/**

**assets/**

Images, icons, fonts

**components/**

Reusable shared UI components

**features/**

Business-specific modules

**hooks/**

Reusable custom hooks

**layouts/**

Application layouts

**pages/**

Route-level pages

**routes/**

Route definitions and protection

**services/**

API services and HTTP client

**store/**

Redux / Zustand state management

**utils/**

Common helper functions

**constants/**

Application constants

**types/**

Shared TypeScript types

**styles/**

Global styles and themes

**App.tsx**

**main.tsx**

### **Example: Feature-based structure**

Suppose you are developing a banking application.

```plaintext
src/
│
├── assets/
│   ├── images/
│   └── icons/
│
├── components/
│   ├── Button/
│   │   ├── Button.tsx
│   │   ├── Button.module.css
│   │   ├── Button.test.tsx
│   │   └── index.ts
│   │
│   ├── Modal/
│   └── Loader/
│
├── features/
│   ├── authentication/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── pages/
│   │
│   ├── accounts/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   ├── types/
│   │   └── pages/
│   │
│   └── transactions/
│       ├── components/
│       ├── hooks/
│       ├── services/
│       ├── types/
│       └── pages/
│
├── hooks/
├── layouts/
├── routes/
├── services/
├── store/
├── utils/
├── constants/
├── types/
└── styles/
```

# **3. Feature-based vs component-based folder structure**

This is an important senior-level interview question.

| Component-based                                        | Feature-based                              |
| ------------------------------------------------------ | ------------------------------------------ |
| Groups files by technical responsibility               | Groups files by business functionality     |
| Components are in one folder                           | Components stay close to their features    |
| Can become difficult to maintain in large applications | Easier to scale large applications         |
| Suitable for small applications                        | Suitable for medium and large applications |

**Example:**

Component-based:

```plaintext
components/
  LoginForm/
  UserProfile/
  TransactionList/
  AccountDetails/
```

Feature-based:

```plaintext
features/
  authentication/
    LoginForm.tsx
  users/
    UserProfile.tsx
  transactions/
    TransactionList.tsx
  accounts/
    AccountDetails.tsx
```

**My recommendation:** Use feature-based architecture for enterprise applications and maintain a separate shared components directory for reusable UI components.

# **4. Additional best practices**

1. **Single Responsibility Principle:** Each component should have one clear responsibility.
2. **Avoid large components:** Break complex components into smaller reusable components.
3. **Keep related files together:** Component, styles, tests and stories should be colocated.
4. **Use index.ts carefully:** Export public APIs without creating unnecessary circular dependencies.
5. **Separate API logic:** Keep API calls inside services rather than directly inside UI components.
6. **Avoid unnecessary nesting:** Don't create folders for every single file.
7. **Use absolute imports:** Configure aliases such as `@/components/Button`.
8. **Maintain consistent testing:** Use names such as `UserProfile.test.tsx`.
9. **Use ESLint and Prettier:** Automatically enforce coding standards.
10. **Avoid generic names:** Prefer `TransactionTable` over `Table1` or `DataComponent`.

# **5. Real-world scenario: Banking application**

Suppose eight developers are working on a banking application with authentication, accounts, payments and transactions.

How would you organize the code?

My approach:

- Each team owns a separate business feature.
- Each feature maintains its own components, hooks, services and types.
- Common UI components such as Button, Modal and Dropdown live in shared components.
- API communication is centralized through an HTTP client.
- Shared state is managed through Redux Toolkit or another appropriate state solution.
- ESLint and Prettier enforce naming and formatting standards.
- Feature boundaries are maintained to avoid unnecessary dependencies between modules.

This makes parallel development easier and reduces code conflicts.

# **6. Senior React developer interview questions**

Practice these follow-up questions:

1. Why do you prefer feature-based architecture over component-based architecture?
2. Where would you place a component used by multiple features?
3. How do you avoid circular dependencies between folders?
4. Where should API calls and business logic reside?
5. How do you organize Redux slices in a large application?
6. How do you structure a shared component library?
7. How would you migrate an existing component-based project to feature-based architecture?
8. How do you enforce naming conventions across multiple development teams?
9. Where should custom hooks be placed: globally or inside features?
10. How would you structure a React monorepo with multiple applications?

**Important senior-level point:** Folder structure is not just about organizing files. It is about defining ownership, managing dependencies, maintaining feature boundaries and making the application easier to scale.

For a large enterprise React application, I would choose **feature-based architecture + shared component library + clear module boundaries**.

# **Senior React Developer Interview – Architecture & Folder Structure**

Below are senior-level interview answers with practical examples and real-world scenarios. These answers are framed around enterprise React applications, where multiple developers and teams work on the same codebase.

## **1. Why do you prefer feature-based architecture over component-based architecture?**

**Interview answer:**

I prefer feature-based architecture because it organizes code around business functionality rather than technical responsibility.

In component-based architecture, all components are grouped into a common folder. As the application grows, it becomes difficult to identify which components belong to which business module.

In feature-based architecture, each business module maintains its own components, hooks, services, types and tests.

**Example: Banking application**

Component-based structure:

```plaintext
src/
  components/
    LoginForm/
    AccountDetails/
    TransactionList/
    PaymentForm/
  hooks/
  services/
  types/
```

Feature-based structure:

```plaintext
src/
  features/
    authentication/
      components/
      hooks/
      services/
      types/

    accounts/
      components/
      hooks/
      services/
      types/

    transactions/
      components/
      hooks/
      services/
      types/
```

**Real-world benefits:**

- Better code ownership.
- Easier maintenance.
- Reduced dependency between modules.
- Easier parallel development.
- Easier testing and feature-level enhancements.

**Senior-level point:** Feature-based architecture improves modularity and helps teams work independently without affecting unrelated business modules.

## **2. Where would you place a component used by multiple features?**

**Interview answer:**

I would place reusable components in a shared components directory if they are generic and independent of business logic.

However, if a component is specific to a business domain, I would keep it inside that feature.

For example:

```plaintext
src/
  components/
    Button/
    Modal/
    Dropdown/
    Loader/

  features/
    accounts/
      components/
        AccountSummary.tsx

    transactions/
      components/
        TransactionTable.tsx
```

**Real-world scenario:**

Suppose the Button component is used by authentication, accounts and transactions.

I would maintain one shared Button component rather than implementing three separate versions.

```typescript
type ButtonProps = {
  label: string;
  onClick: () => void;
  disabled?: boolean;
};

function Button({
  label,
  onClick,
  disabled = false
}: ButtonProps) {
  return (
    <button
      onClick={onClick}
      disabled={disabled}
    >
      {label}
    </button>
  );
}

export default Button;
```

But I would not move every component into the shared folder just because it is reused once.

**Senior-level point:** Reusability should be based on common responsibility and stable APIs, not simply code duplication.

## **3. How do you avoid circular dependencies between folders?**

**Interview answer:**

Circular dependencies happen when two or more modules depend on each other directly or indirectly.

For example:

```plaintext
Feature A → Feature B
Feature B → Feature A
```

This creates tight coupling and can cause initialization issues, difficult testing and unpredictable module behavior.

**Problematic example:**

```typescript
// accounts/AccountDetails.tsx
import { getTransactionDetails } from "../transactions/transactionService";

// transactions/TransactionList.tsx
import { getAccountDetails } from "../accounts/accountService";
```

If these dependencies form a cycle through other modules, I would refactor the architecture.

**My approach:**

1. Keep shared functionality in a common module.
2. Avoid importing internal files from another feature.
3. Define clear module boundaries.
4. Use dependency injection where appropriate.
5. Avoid unnecessary barrel-file exports.
6. Use ESLint rules or dependency analysis tools to detect cycles.

**Better structure:**

```plaintext
src/
  shared/
    services/
      accountTransactionService.ts

  features/
    accounts/
      accountService.ts

    transactions/
      transactionService.ts
```

For more complex cases, I would introduce an application-level orchestration layer that coordinates interactions between features.

**Senior-level point:** Dependencies should flow in one direction. Shared modules should not depend on individual business features.

## **4. Where should API calls and business logic reside?**

**Interview answer:**

I prefer separating API communication, business logic and UI responsibilities.

I generally divide them into three layers:

1. UI layer – Displays data and handles user interactions.
2. Service layer – Handles API communication.
3. Business logic layer – Handles business rules and calculations.

**Example folder structure:**

```plaintext
features/
  accounts/
    components/
      AccountList.tsx

    services/
      accountService.ts

    hooks/
      useAccounts.ts

    utils/
      accountCalculations.ts

    types/
      account.types.ts
```

**API service:**

```typescript
// accountService.ts

import apiClient from "@/services/apiClient";

export const getAccounts = async () => {
  const response = await apiClient.get("/accounts");

  return response.data;
};
```

**Custom hook:**

```typescript
// useAccounts.ts

import { useEffect, useState } from "react";
import { getAccounts } from "../services/accountService";

export function useAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let active = true;

    async function fetchAccounts() {
      try {
        setLoading(true);
        const data = await getAccounts();

        if (active) {
          setAccounts(data);
        }
      } catch {
        if (active) {
          setError("Unable to fetch accounts");
        }
      } finally {
        if (active) {
          setLoading(false);
        }
      }
    }

    fetchAccounts();

    return () => {
      active = false;
    };
  }, []);

  return { accounts, loading, error };
}
```

**Component:**

```typescript
function AccountList() {
  const { accounts, loading, error } = useAccounts();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <ul>
      {accounts.map((account: any) => (
        <li key={account.id}>
          {account.name}
        </li>
      ))}
    </ul>
  );
}
```

**Senior-level point:** I avoid putting API calls and complex business calculations directly inside components. This improves separation of concerns and testability.

For production applications, I would also consider TanStack Query or RTK Query for server-state management rather than manually implementing caching, retries and request deduplication.

## **5. How do you organize Redux slices in a large application?**

**Interview answer:**

I prefer organizing Redux slices based on business features rather than keeping all slices inside one large file.

Each feature should own its state, reducers, actions and selectors.

**Folder structure:**

```plaintext
src/
  store/
    store.ts
    rootReducer.ts

  features/
    authentication/
      store/
        authSlice.ts
        authSelectors.ts

    accounts/
      store/
        accountSlice.ts
        accountSelectors.ts

    transactions/
      store/
        transactionSlice.ts
        transactionSelectors.ts
```

**Example Redux slice:**

```typescript
import { createSlice, PayloadAction } from "@reduxjs/toolkit";

interface AccountState {
  accounts: Account[];
  loading: boolean;
}

const initialState: AccountState = {
  accounts: [],
  loading: false,
};

const accountSlice = createSlice({
  name: "accounts",
  initialState,
  reducers: {
    setAccounts(state, action: PayloadAction<Account[]>) {
      state.accounts = action.payload;
    },

    setLoading(state, action: PayloadAction<boolean>) {
      state.loading = action.payload;
    },
  },
});

export const { setAccounts, setLoading } = accountSlice.actions;

export default accountSlice.reducer;
```

**Store configuration:**

```typescript
import { configureStore } from "@reduxjs/toolkit";
import accountReducer from "@/features/accounts/store/accountSlice";
import authReducer from "@/features/authentication/store/authSlice";

export const store = configureStore({
  reducer: {
    accounts: accountReducer,
    auth: authReducer,
  },
});
```

**Important considerations:**

- Keep feature-specific state inside its slice.
- Use selectors instead of accessing state everywhere.
- Use Redux Toolkit for predictable state updates.
- Use RTK Query for API caching when Redux is already part of the application.
- Avoid storing derived values that can be calculated using selectors.
- Avoid putting every API response into Redux unnecessarily.

**Senior-level point:** I distinguish server state from client state. Server state can be handled by RTK Query or TanStack Query, while Redux is useful for shared client-side application state.

## **6. How do you structure a shared component library?**

**Interview answer:**

In an enterprise application, I would create a centralized design system or shared component library.

The objective is to maintain consistent UI behavior, styling, accessibility and reusable components across multiple React applications.

**Example:**

```plaintext
shared-ui/
  src/
    components/
      Button/
        Button.tsx
        Button.module.css
        Button.test.tsx
        Button.stories.tsx
        index.ts

      Modal/
      Input/
      Dropdown/
      Checkbox/
      DatePicker/

    hooks/
    theme/
    tokens/
    utils/
    index.ts

  package.json
  tsconfig.json
```

**Example usage:**

```typescript
import { Button, Modal, Input }
from "@company/shared-ui";

function LoginForm() {
  return (
    <>
      <Input placeholder="Email" />

      <Button label="Login" onClick={() => {}} />
    </>
  );
}
```

**My implementation approach:**

1. Build reusable components using React and TypeScript.
2. Follow a common design system.
3. Use Storybook for component documentation.
4. Write unit and accessibility tests.
5. Publish the library as an internal npm package.
6. Use semantic versioning.
7. Maintain backward compatibility.
8. Use CI/CD for automated testing and publishing.

**Real-world scenario:**

Suppose an organization has five React applications: Banking, Insurance, Investment, Admin and Customer Portal.

Instead of implementing Button, Modal and Input independently in all five applications, we maintain one shared UI library.

A change to the shared component can then be released through a controlled package version update.

**Senior-level point:** A shared component library should expose stable public APIs and avoid dependencies on application-specific business logic.

## **7. How would you migrate an existing component-based project to feature-based architecture?**

**Interview answer:**

I would prefer incremental migration rather than rewriting the entire application.

A complete rewrite can introduce unnecessary risk, especially in an application that is already running in production.

**Migration approach:**

1. **Step 1: Analyze existing structure**

   Identify components, API services, hooks, Redux slices and dependencies.

2. **Step 2: Identify business features**

   Group code into authentication, accounts, payments and transactions.

3. **Step 3: Create feature folders**

   Introduce the new architecture without breaking existing imports.

4. **Step 4: Migrate one feature**

   Move one module, including components, services, hooks and tests.

5. **Step 5: Update imports and dependencies**

   Establish clear public exports and remove unnecessary cross-feature dependencies.

6. **Step 6: Test and validate**

   Run unit, integration and regression tests.

7. **Step 7: Repeat migration**

   Migrate remaining features gradually and remove obsolete folders.

**Example:**

Before:

```plaintext
src/
  components/
    Login.jsx
    AccountList.jsx
    PaymentForm.jsx

  services/
    loginService.js
    accountService.js
    paymentService.js
```

After:

```plaintext
src/
  features/
    authentication/
      Login.tsx
      loginService.ts

    accounts/
      AccountList.tsx
      accountService.ts

    payments/
      PaymentForm.tsx
      paymentService.ts
```

**Senior-level point:** I would use the Strangler pattern conceptually: gradually replace old architectural boundaries with new ones while keeping the application functional.

## **8. How do you enforce naming conventions across multiple development teams?**

**Interview answer:**

I would not depend on developers manually following coding standards. I would automate enforcement through development tools and CI/CD pipelines.

My approach:

| Tool         | Responsibility                |
| ------------ | ----------------------------- |
| ESLint       | Code quality and naming rules |
| Prettier     | Consistent formatting         |
| TypeScript   | Type safety                   |
| Husky        | Git hooks                     |
| lint-staged  | Validate staged files         |
| CI/CD        | Enforce checks before merging |
| PR templates | Standardize code reviews      |

**Example ESLint configuration:**

```javascript
export default [
  {
    rules: {
      "no-console": "warn",
      "no-unused-vars": "error",
      "react-hooks/rules-of-hooks": "error",
      "react-hooks/exhaustive-deps": "warn",
    },
  },
];
```

For TypeScript projects, I would also configure TypeScript-aware ESLint rules and React-specific rules.

**Example Git workflow:**

```plaintext
Developer writes code
       |
       v
Git pre-commit hook
       |
       v
ESLint + Prettier
       |
       v
Pull Request
       |
       v
CI/CD validation
       |
       v
Code Review
       |
       v
Merge
```

**Senior-level point:** I would establish a shared engineering guideline, provide starter templates and automate checks so that all teams follow the same standards.

## **9. Where should custom hooks be placed: globally or inside features?**

**Interview answer:**

It depends on the scope and responsibility of the hook.

I follow this rule:

- Application-wide reusable hooks go into the global hooks directory.
- Business-specific hooks stay inside their respective feature directories.

**Example: Global hooks**

```plaintext
src/
  hooks/
    useDebounce.ts
    useLocalStorage.ts
    useWindowSize.ts
    useOnlineStatus.ts
```

**Feature-specific hooks:**

```plaintext
features/
  authentication/
    hooks/
      useAuth.ts
      useLogin.ts

  transactions/
    hooks/
      useTransactions.ts
      useTransactionFilters.ts
```

**Example: Global custom hook**

```typescript
import { useEffect, useState } from "react";

function useDebounce<T>(value: T, delay: number): T {
  const [debouncedValue, setDebouncedValue] = useState(value);

  useEffect(() => {
    const timer = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);

    return () => clearTimeout(timer);
  }, [value, delay]);

  return debouncedValue;
}

export default useDebounce;
```

This hook can be used by search functionality in multiple features.

**Feature-specific example:**

```typescript
function useTransactionFilters() {
  // Transaction-specific filtering logic
}
```

I would not move this hook into the global folder because it is tightly coupled to transaction business logic.

**Senior-level point:** Avoid premature abstraction. First identify a stable reusable responsibility, then promote it to a shared hook.

## **10. How would you structure a React monorepo with multiple applications?**

**Interview answer:**

For an organization maintaining multiple React applications with shared components and utilities, I would consider a monorepo architecture.

A monorepo allows multiple applications and shared packages to exist inside one repository.

I would consider tools such as Nx, Turborepo or pnpm workspaces.

**Recommended folder structure:**

```plaintext
company-monorepo/
│
├── apps/
│   ├── banking-app/
│   │   └── src/
│   │
│   ├── insurance-app/
│   │   └── src/
│   │
│   ├── investment-app/
│   │   └── src/
│   │
│   └── admin-app/
│       └── src/
│
├── packages/
│   ├── shared-ui/
│   ├── shared-hooks/
│   ├── shared-utils/
│   ├── api-client/
│   ├── authentication/
│   ├── eslint-config/
│   └── typescript-config/
│
├── package.json
├── pnpm-workspace.yaml
├── turbo.json
└── tsconfig.base.json
```

**Example dependency:**

```plaintext
Banking App ─────┐
Insurance App ───┼──> Shared UI
Investment App ──┘

Banking App ─────┐
Insurance App ───┼──> Shared Hooks
Investment App ──┘
```

**Example package usage:**

```typescript
import { Button } from "@company/shared-ui";

import { useDebounce } from "@company/shared-hooks";

import { formatCurrency } from "@company/shared-utils";
```

**Important considerations:**

1. Use workspace dependencies.
2. Maintain independent application builds.
3. Establish package ownership.
4. Use dependency boundaries to prevent unwanted imports.
5. Configure caching for faster builds.
6. Run affected tests instead of rebuilding everything.
7. Use semantic versioning where packages are independently published.
8. Maintain consistent linting and TypeScript configurations.

**Monorepo vs Micro-frontends:**

| Monorepo                                | Micro-frontends                                                  |
| --------------------------------------- | ---------------------------------------------------------------- |
| Repository organization strategy        | Application architecture strategy                                |
| Multiple projects in one repository     | Application split into independently deployable frontend modules |
| Can share dependencies and tooling      | Can support independent deployment                               |
| Often uses Nx/Turborepo                 | Can use Module Federation                                        |
| Does not require independent deployment | Designed to support independent deployment                       |

A monorepo and micro-frontends are not mutually exclusive. We can implement micro-frontends within a monorepo.

# **Final senior-level interview summary**

These are the key architectural decisions I would communicate in an interview:

| Area                  | My preferred approach                       |
| --------------------- | ------------------------------------------- |
| Project architecture  | Feature-based                               |
| Shared components     | Centralized UI library                      |
| API communication     | Service layer                               |
| Business logic        | Feature-level domain logic                  |
| State management      | Redux Toolkit / RTK Query where appropriate |
| Custom hooks          | Global + feature-specific                   |
| Styling               | CSS Modules / Styled Components             |
| Documentation         | Storybook                                   |
| Code quality          | ESLint + Prettier                           |
| Testing               | Jest/Vitest + React Testing Library         |
| Multiple applications | Monorepo using Nx/Turborepo                 |

## **Bonus: Real-world system design interview scenario**

Senior-level practice

**Scenario:**

You are leading a team of eight React developers building a financial planning portal.

The application has the following modules:

- User authentication
- Customer dashboard
- Investment portfolio
- Financial goals
- Insurance planning
- Retirement planning
- Transaction management
- Admin dashboard

The organization wants to reuse components across modules, maintain independent feature development and support future expansion.

**Interview challenge:**

1. Design the complete folder structure.
2. Define ownership boundaries between teams.
3. Decide which components should be shared.
4. Design Redux and API service architecture.
5. Prevent circular dependencies.
6. Define a common design system.
7. Explain how CI/CD will enforce coding standards.
8. Explain how you would scale this architecture to 20 developers.

**My recommendation:** Practice explaining the reasoning behind each architectural decision, not just memorizing folder structures. Senior interviews focus on trade-offs, maintainability, scalability and team collaboration.
