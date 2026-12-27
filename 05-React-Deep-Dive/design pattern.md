Yes. As a Senior React Developer, I follow design patterns to make applications **reusable, scalable, maintainable and easier to test**. I have also worked with the concept of **Storybook**, which is used to develop, document and test UI components independently of the main application.

Let's understand both from an interview perspective.

# **1. What design patterns do you follow in React?**

Here are the important patterns I would discuss in a senior React interview.

## **A. Component Composition Pattern**

Instead of creating large components with multiple responsibilities, break them into smaller components and compose them together.

**Example: Banking dashboard**

```javascript
function Dashboard() {
  return (
    <DashboardLayout>
      <Header />
      <AccountSummary />
      <TransactionTable />
    </DashboardLayout>
  );
}
```

**When to use:**

- Reusable layouts.
- Shared UI components.
- Avoiding large components.
- Building flexible components using `children`.

## **B. Container and Presentational Pattern**

Separate data-fetching and business logic from UI rendering.

**Container component**

API calls, state, business logic

**Presentational component**

UI rendering, props, user interactions

Example:

```javascript
function TransactionContainer() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch("/api/transactions")
      .then(res => res.json())
      .then(setTransactions);
  }, []);

  return (
    <TransactionList data={transactions} />
  );
}

function TransactionList({ data }) {
  return (
    <ul>
      {data.map(item => (
        <li key={item.id}>{item.description}</li>
      ))}
    </ul>
  );
}
```

**When to use:** When UI needs to be reused with different data sources or business logic.

*Modern React note:* This separation is still useful, but you don't need to force every component into a container/presentational pair. Custom hooks and feature-level components often provide a cleaner structure.

## **C. Higher-Order Component (HOC) Pattern**

A Higher-Order Component is a function that accepts a component and returns an enhanced component.

Example: Permission-based rendering.

```javascript
function withPermission(Component, requiredRole) {
  return function ProtectedComponent(props) {
    const userRole = "ADMIN";

    if (userRole !== requiredRole) {
      return <p>Access Denied</p>;
    }

    return <Component {...props} />;
  };
}
```

Usage:

```javascript
function InvestmentReport() {
  return <h2>Investment Report</h2>;
}

const AdminInvestmentReport =
  withPermission(InvestmentReport, "ADMIN");
```

**When to use:** Shared cross-cutting behavior such as permission checks, instrumentation or legacy component enhancement.

Note: Frontend permission checks only control visibility. The backend must enforce actual authorization.

## **D. Custom Hook Pattern**

Extract reusable stateful logic into custom hooks.

Example:

```javascript
function useTransactions() {
  const [data, setData] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("/api/transactions")
      .then(res => res.json())
      .then(setData)
      .finally(() => setLoading(false));
  }, []);

  return { data, loading };
}
```

Reuse:

```javascript
function TransactionPage() {
  const { data, loading } = useTransactions();

  if (loading) return <p>Loading...</p>;

  return <TransactionTable data={data} />;
}
```

**When to use:** Reusing API logic, form logic, pagination, filters, permissions and other stateful behavior.

## **E. Provider Pattern**

Use React Context to share common data across multiple components without passing props through every intermediate component.

Example: Authentication context.

```javascript
const AuthContext = createContext(null);

function AuthProvider({ children }) {
  const [user, setUser] = useState(null);

  return (
    <AuthContext.Provider value={{ user, setUser }}>
      {children}
    </AuthContext.Provider>
  );
}
```

Any descendant can access the context using `useContext(AuthContext)`.

**When to use:** Authentication state, themes, locale and shared application configuration.

## **F. Render Props Pattern**

A component receives a function as a prop and calls it to decide what to render.

```javascript
function DataProvider({ render }) {
  const data = ["Savings", "Current", "Salary"];

  return render(data);
}
```

Usage:

```javascript
<DataProvider
  render={(accounts) => (
    <ul>
      {accounts.map(account => (
        <li key={account}>{account}</li>
      ))}
    </ul>
  )}
/>
```

**When to use:** Flexible component behavior, particularly in older React codebases. Today, hooks and composition often provide simpler alternatives.

# **2. What is Storybook?**

[Storybook (@storybookjs) on X](https://images.openai.com/static-rsc-4/ku4H099sgdCuyUGJyAXyI2NFEdjD_qYioM6sLdo5OPOcwQB9UCh5EdltlOYCtXvM5cR-rprJafT7eb5JVz65VujsjL4lf3qL5tZ8IMg-uPPf2LtWxe3SvlQOw2xbjyj7gcXw4BG-yIEzeeV_D7J5x2l1cHzV7oKIKU9HmQVudAQ?purpose=inline)

**Storybook**

A development environment for building, testing and documenting UI components independently of the main application.

[Official Storybook website](https://storybook.js.org/?utm_source=chatgpt.com)

Imagine you have developed six reusable components:

- Button
- Input
- Dropdown
- Modal
- Table
- Dynamic Form

Normally, you need to open the banking application, navigate to a page and provide data to see each component.

With Storybook, you can open each component independently in the browser and test its different variations.

## **A. How does Storybook work?**

[Intro to Storybook Component Story Format and args - 2.4 | newline](https://images.openai.com/static-rsc-4/ImoW3Iv9MSnqtoXfBgm_PPIOi5dsv8PSgh6CrWAWB2--I5-jkZHncijIIujNgmZwGJdr0ZC1FRz85ucjKS8NWNBTj0HPhCjc_QToPDI9AMReLf5VA_QGcGHuAUZ-ReZAOvf4yHwkA9T0Olkmxzi_6-KY9Ig7tnl_AYbkHSS3AYk?purpose=inline)

[newline.co](https://www.newline.co/courses/storybook-for-react-apps/what-makes-up-a-story?utm_source=chatgpt.com)

For example, consider a reusable Button component.

You can create different stories:

| Story     | Appearance / behavior |
| --------- | --------------------- |
| Primary   | Blue button           |
| Secondary | Grey button           |
| Danger    | Red button            |
| Disabled  | Disabled button       |
| Loading   | Processing indicator  |
| Small     | Small-sized button    |
| Large     | Large-sized button    |

Developers, designers and QA engineers can view these components without opening the complete application.

## **B. How to integrate Storybook into React?**

For a React + Vite project:

```bash
npx storybook@latest init
```

Start Storybook:

```bash
npm run storybook
```

This opens the Storybook component explorer in your browser.

## **C. Create your first Storybook component**

Suppose you have this component:

`Button.tsx`

```typescript
type ButtonProps = {
  label: string;
  variant?: "primary" | "secondary" | "danger";
  disabled?: boolean;
  onClick?: () => void;
};

export function Button({
  label,
  variant = "primary",
  disabled = false,
  onClick
}: ButtonProps) {
  return (
    <button
      className={`btn btn-${variant}`}
      disabled={disabled}
      onClick={onClick}
    >
      {label}
    </button>
  );
}
```

Create:

`Button.stories.tsx`

```typescript
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta = {
  title: "Components/Button",
  component: Button,
  tags: ["autodocs"],
  argTypes: {
    variant: {
      control: "select",
      options: ["primary", "secondary", "danger"]
    },
    disabled: {
      control: "boolean"
    }
  }
} satisfies Meta<typeof Button>;

export default meta;

type Story = StoryObj<typeof meta>;

export const Primary: Story = {
  args: {
    label: "Transfer Now",
    variant: "primary"
  }
};

export const Secondary: Story = {
  args: {
    label: "Cancel",
    variant: "secondary"
  }
};

export const Danger: Story = {
  args: {
    label: "Delete",
    variant: "danger"
  }
};

export const Disabled: Story = {
  args: {
    label: "Transfer Now",
    disabled: true
  }
};
```

Now Storybook displays these variations separately. You can also change the props using its Controls panel.

## **D. How does Storybook help the development team?**

Consider this real-world scenario:

Your designer creates a Figma design containing a primary button, secondary button and disabled button.

The React developer implements the reusable Button component and creates Storybook stories.

1. **Designer**

   Shares approved Figma specifications.
2. **React Developer**

   Builds reusable components and Storybook stories.
3. **QA Engineer**

   Checks different component variations and states.
4. **Code Review**

   Team reviews the component independently of the application.
5. **Component Library**

   Approved components are reused across multiple application pages.

## **3. Storybook vs React Testing Library vs Playwright**

This distinction is important in interviews.

| Tool                  | Main responsibility                                       |
| --------------------- | --------------------------------------------------------- |
| Storybook             | Develop and document components independently             |
| React Testing Library | Test component behavior and user interactions             |
| Vitest / Jest         | Run unit tests and provide assertions/mocking             |
| Playwright            | Test application behavior in a real browser               |
| Chromatic             | Visual review and regression testing of Storybook stories |

Storybook itself is not a replacement for unit testing or browser testing. It can also integrate with testing tools to run interaction and visual tests.

# **4. Other important React design patterns**

In addition to the six patterns above, learn these for senior interviews.

| Pattern                 | Real-world use case                                      |
| ----------------------- | -------------------------------------------------------- |
| Compound Components     | Tabs, Dropdown, Accordion                                |
| Controlled Components   | Form inputs controlled by React state                    |
| Uncontrolled Components | Inputs managed using DOM refs                            |
| Provider Pattern        | Authentication and theme                                 |
| Adapter Pattern         | Convert different API response formats into one UI model |
| Strategy Pattern        | Different payment or validation strategies               |
| Factory Pattern         | Render different components based on configuration       |
| Observer Pattern        | Event subscriptions and state notifications              |

### **Example: Compound Component Pattern**

Useful when multiple related components work together.

```javascript
function Tabs({ children }) {
  return <div className="tabs">{children}</div>;
}

Tabs.List = function TabList({ children }) {
  return <div role="tablist">{children}</div>;
};

Tabs.Panel = function TabPanel({ children }) {
  return <div role="tabpanel">{children}</div>;
};
```

Usage:

```javascript
<Tabs>
  <Tabs.List>
    <button role="tab">Accounts</button>
    <button role="tab">Transactions</button>
  </Tabs.List>

  <Tabs.Panel>
    Account information
  </Tabs.Panel>
</Tabs>
```

This is a structural illustration; a production Tabs component also needs selected-tab state, keyboard navigation and appropriate ARIA relationships.

# **5. Interview-ready answer**

If the interviewer asks, "Do you follow design patterns and have you heard of Storybook?", you can answer:

> Yes, I follow different design patterns in React depending on the requirement.
>
> I commonly use component composition, custom hooks, container and presentational components, Context Provider, HOCs and controlled components.
>
> For example, in a banking application, I use custom hooks to share API and state-management logic, composition to create reusable layouts, and Context API to manage shared authentication or theme information.
>
> I am also familiar with Storybook. It allows developers to build, document and test UI components independently of the main application.
>
> I create different stories for reusable components such as Button, Input, Dropdown, Modal and Table, covering their different props and states.
>
> This helps developers, designers and QA engineers review components consistently and identify UI issues early. It also helps maintain a reusable component library across multiple application modules.

## **6. Senior developer follow-up questions**

Be prepared for these questions:

1. What is the difference between HOC and Custom Hooks?
2. What is the difference between Render Props and Component Composition?
3. What is the Compound Component pattern?
4. How do you prevent prop drilling?
5. How do you design a reusable component library?
6. How do you manage Storybook across multiple development teams?
7. How do you integrate Storybook with CI/CD?
8. How do you perform visual regression testing using Chromatic?
9. How do you version and publish a shared React component library?
10. How do you ensure a reusable component does not become too complex?

**My recommendation:** For your senior React interview preparation, focus particularly on Component Composition, Custom Hooks, HOC, Compound Components, Strategy Pattern and Storybook. Be ready to explain each with an actual banking application example.

# **Senior React interview preparation: Design Patterns, Component Libraries & Storybook**

These 10 questions test whether you can design reusable React architecture, maintain a shared component library, and establish quality standards across multiple teams.

I'll use a **banking dashboard** as the running example so you can understand both the concepts and how to explain them in a senior developer interview.

## **1. What is the difference between HOC and Custom Hooks?**

Both are used to reuse logic across components, but they work differently.

| Aspect              | HOC                                                 | Custom Hook                                   |
| ------------------- | --------------------------------------------------- | --------------------------------------------- |
| Meaning             | Higher-Order Component                              | Reusable function using React Hooks           |
| Structure           | Takes a component and returns an enhanced component | Function that returns reusable logic or state |
| Usage               | `withPermission(Dashboard)`                         | `usePermission()`                             |
| Data sharing        | Props                                               | Return values                                 |
| Component hierarchy | Adds a wrapper                                      | Does not add a wrapper                        |
| Best suited for     | Cross-cutting component enhancement                 | Reusing stateful logic                        |

**HOC example:**

```typescript
function withPermission<P>(
  Component: React.ComponentType<P>,
  requiredRole: string
) {
  return function ProtectedComponent(props: P) {
    const userRole = "ADMIN";

    if (userRole !== requiredRole) {
      return <p>Access denied</p>;
    }

    return <Component {...props} />;
  };
}

// Usage
const AdminDashboard = withPermission(
  Dashboard,
  "ADMIN"
);
```

**Custom Hook example:**

```typescript
function usePermission(requiredRole: string) {
  const userRole = "ADMIN";

  return userRole === requiredRole;
}

function Dashboard() {
  const hasPermission = usePermission("ADMIN");

  if (!hasPermission) {
    return <p>Access denied</p>;
  }

  return <h2>Banking Dashboard</h2>;
}
```

**How they differ visually**

**HOC**

**withPermission**

Dashboard

Enhances a component.

**Custom Hook**

**usePermission**

Dashboard uses returned value

Shares logic directly.

**When would you use which?**

- Use a custom Hook for API calls, form logic, permissions, pagination and reusable state.
- Use an HOC when you need to enhance or wrap components, especially in existing codebases or integrations that expect component wrappers.

**Senior-level interview answer:**

"Both patterns promote code reuse. HOCs enhance components by wrapping them and passing additional props, whereas custom Hooks reuse stateful logic without adding another component layer. In modern React development, I generally prefer custom Hooks because they are easier to compose and maintain."

**Important:** Frontend permission checks only control UI visibility. The backend must independently authorize protected operations.

## **2. What is the difference between Render Props and Component Composition?**

Both patterns help build reusable components, but they differ in how flexibility is provided.

### **Render Props**

A component receives a function as a prop. It calls that function to decide what UI to render.

```typescript
type DataProviderProps<T> = {
  data: T;
  children: (data: T) => React.ReactNode;
};

function DataProvider<T>({
  data,
  children
}: DataProviderProps<T>) {
  return <>{children(data)}</>;
}

// Usage
<DataProvider data={["Savings", "Current"]}>
  {(accounts) => (
    <ul>
      {accounts.map(account => (
        <li key={account}>{account}</li>
      ))}
    </ul>
  )}
</DataProvider>
```

### **Component Composition**

A component is built using smaller components through `children` or named component slots.

```typescript
function Card({ children }: {
  children: React.ReactNode;
}) {
  return <div className="card">{children}</div>;
}

function CardHeader({ children }: {
  children: React.ReactNode;
}) {
  return <h3>{children}</h3>;
}

function CardBody({ children }: {
  children: React.ReactNode;
}) {
  return <div>{children}</div>;
}

// Usage
<Card>
  <CardHeader>Account Summary</CardHeader>
  <CardBody>
    Available Balance: ₹50,000
  </CardBody>
</Card>
```

| Render Props                                              | Composition                       |
| --------------------------------------------------------- | --------------------------------- |
| Uses a function prop                                      | Uses components and children      |
| Shares data or behavior through function arguments        | Combines independent UI pieces    |
| Flexible rendering                                        | Flexible structure                |
| Can become difficult to read with deeply nested functions | Often easier to read and maintain |

**Interview answer:** "Render Props allow a component to delegate rendering to a function supplied by its consumer. Component Composition allows consumers to combine smaller components to create complex UI. I prefer composition for reusable UI layouts and Hooks for sharing stateful logic."

## **3. What is the Compound Component pattern?**

The Compound Component pattern allows multiple related components to work together under a common parent.

The parent manages shared state, while child components control different parts of the UI.

**Real-world example:** Tabs, Dropdown, Accordion, Modal.

**Example: Banking dashboard tabs**

**Accounts**

Transactions

Investments

**Account Details**

Savings Account

Available balance: ₹50,000

One parent controls the active tab; children represent tab buttons and panels.

**Implementation:**

```typescript
import {
  createContext,
  useContext,
  useState
} from "react";

type TabsContextType = {
  activeTab: string;
  setActiveTab: (value: string) => void;
};

const TabsContext = createContext<TabsContextType | null>(
  null
);

function useTabs() {
  const context = useContext(TabsContext);

  if (!context) {
    throw new Error("Tabs components must be inside Tabs");
  }

  return context;
}

function Tabs({ children }: {
  children: React.ReactNode;
}) {
  const [activeTab, setActiveTab] = useState("accounts");

  return (
    <TabsContext.Provider value={{
      activeTab,
      setActiveTab
    }}>
      {children}
    </TabsContext.Provider>
  );
}

function Tab({ id, children }: {
  id: string;
  children: React.ReactNode;
}) {
  const { activeTab, setActiveTab } = useTabs();

  return (
    <button
      role="tab"
      aria-selected={activeTab === id}
      onClick={() => setActiveTab(id)}
    >
      {children}
    </button>
  );
}

function TabPanel({ id, children }: {
  id: string;
  children: React.ReactNode;
}) {
  const { activeTab } = useTabs();

  return activeTab === id
    ? <div role="tabpanel">{children}</div>
    : null;
}

Tabs.Tab = Tab;
Tabs.Panel = TabPanel;

// Usage
<Tabs>
  <Tabs.Tab id="accounts">Accounts</Tabs.Tab>
  <Tabs.Tab id="transactions">Transactions</Tabs.Tab>

  <Tabs.Panel id="accounts">
    Account Summary
  </Tabs.Panel>

  <Tabs.Panel id="transactions">
    Transaction History
  </Tabs.Panel>
</Tabs>
```

**Benefits:**

- Shared state management.
- Flexible child arrangement.
- Cleaner consumer API.
- Reusable UI architecture.

**Senior-level consideration:** A production Tabs component should also implement keyboard navigation, focus management, unique IDs, and `aria-controls`/`aria-labelledby` relationships.

## **4. How do you prevent prop drilling?**

**Prop drilling** happens when data is passed through multiple intermediate components even though those components do not need that data.

For example:

```plaintext
App
 └── Dashboard
      └── AccountPage
           └── AccountDetails
                └── UserProfile
```

Suppose `user` is required only by `UserProfile`. Passing it through every component creates unnecessary dependencies.

### **Solution 1: Context API**

Use Context when multiple components need shared information, such as authentication, theme, or user preferences.

```typescript
import {
  createContext,
  useContext
} from "react";

type User = {
  name: string;
  role: string;
};

const UserContext = createContext<User | null>(null);

function UserProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const user = {
    name: "Sudhir",
    role: "ADMIN"
  };

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}

function UserProfile() {
  const user = useContext(UserContext);

  if (!user) return null;

  return <h2>Welcome {user.name}</h2>;
}
```

### **Solution 2: State management libraries**

Use Redux Toolkit, Zustand or another suitable state manager when shared state is complex and used across many unrelated parts of the application.

### **Solution 3: Component composition**

Sometimes you don't need Context at all. Pass a component as a slot instead of passing all its data through intermediate components.

```typescript
function DashboardLayout({
  sidebar
}: {
  sidebar: React.ReactNode;
}) {
  return (
    <div className="dashboard">
      {sidebar}
    </div>
  );
}

// Usage
<DashboardLayout
  sidebar={<UserProfile />}
/>
```

**When should you use each?**

| Situation                                  | Recommended approach    |
| ------------------------------------------ | ----------------------- |
| Data needed by a few nearby components     | Props                   |
| Shared theme, user or authentication state | Context                 |
| Complex global application state           | Redux Toolkit / Zustand |
| Flexible parent-child UI structure         | Composition             |

**Interview answer:**

"I first check whether prop drilling is actually a problem. For nearby components, I use props. For shared application-level information, I use Context or a state management library. I also use component composition to avoid passing unnecessary props through intermediate components."

## **5. How do you design a reusable component library?**

I would design a component library as a collection of independent, reusable, accessible, tested and documented UI components.

For a banking application, examples include Button, Input, Dropdown, Modal, Table, DatePicker and DynamicForm.

### **Step 1: Define the architecture**

```plaintext
react-ui-library/
│
├── src/
│   ├── components/
│   │   ├── Button/
│   │   │   ├── Button.tsx
│   │   │   ├── Button.module.css
│   │   │   ├── Button.test.tsx
│   │   │   ├── Button.stories.tsx
│   │   │   └── index.ts
│   │   │
│   │   ├── Input/
│   │   ├── Dropdown/
│   │   ├── Modal/
│   │   ├── Table/
│   │   └── DatePicker/
│   │
│   ├── hooks/
│   ├── utils/
│   ├── theme/
│   └── index.ts
│
├── .storybook/
├── package.json
├── tsconfig.json
└── vite.config.ts
```

### **Step 2: Establish common design principles**

| Principle       | Example                                 |
| --------------- | --------------------------------------- |
| Reusability     | One Button used across multiple screens |
| Configurability | Different sizes, variants and states    |
| Accessibility   | Keyboard navigation and ARIA attributes |
| Consistency     | Shared colors, spacing and typography   |
| Type safety     | TypeScript interfaces                   |
| Testability     | Unit and interaction tests              |
| Documentation   | Storybook stories and usage examples    |

### **Step 3: Build a reusable Button**

```typescript
type ButtonProps = {
  children: React.ReactNode;
  variant?: "primary" | "secondary" | "danger";
  size?: "small" | "medium" | "large";
  disabled?: boolean;
  loading?: boolean;
  onClick?: () => void;
};

export function Button({
  children,
  variant = "primary",
  size = "medium",
  disabled = false,
  loading = false,
  onClick
}: ButtonProps) {
  return (
    <button
      type="button"
      className={`btn btn-${variant} btn-${size}`}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading}
    >
      {loading ? "Loading..." : children}
    </button>
  );
}
```

Usage:

```typescript
<Button variant="primary">
  Transfer Money
</Button>

<Button variant="danger" size="large">
  Delete Beneficiary
</Button>
```

### **Step 4: Define quality standards**

- Unit tests using Vitest and React Testing Library.
- Accessibility checks.
- Storybook stories for component states.
- Visual regression testing using Chromatic.
- TypeScript declarations.
- Responsive design.
- Consistent design tokens.
- Clear migration and usage documentation.

**Interview answer:**

"I start by identifying common UI requirements across applications. I define design tokens, component APIs, accessibility standards and TypeScript interfaces. Then I build independent components, test them, document their states in Storybook and publish them as a versioned package. This ensures consistency and reduces duplicated UI development across teams."

## **6. How do you manage Storybook across multiple development teams?**

Imagine three teams working on the same banking platform:

- Team A: Accounts and dashboard.
- Team B: Payments and fund transfers.
- Team C: Transactions and statements.

All three teams need the same Button, Input, Modal and Table components.

I would establish a **centralized design system and shared Storybook**.

### **Recommended architecture**

**Central UI Component Library**

Button · Input · Modal · Table · Dropdown

**Shared Storybook**

Component documentation and examples

**Team A**

Accounts

**Team B**

Payments

**Team C**

Statements

### **My management approach**

1. **Central ownership:** Assign a design-system team to own shared components.
2. **Contribution guidelines:** Document naming conventions, folder structure, props and testing standards.
3. **Story organization:** Group stories by component category.
4. **Design consistency:** Use shared design tokens from Figma.
5. **Version control:** Release approved component changes through semantic versioning.
6. **Code reviews:** Require reviews from component owners for shared-library changes.
7. **Documentation:** Maintain examples, usage guidelines and migration notes.
8. **Team communication:** Announce breaking changes and new releases.

Example Storybook organization:

```plaintext
Components/
  Button/
  Input/
  Dropdown/
  Modal/
  Table/

Forms/
  TextField/
  DateRangePicker/
  DynamicForm/

Navigation/
  Tabs/
  Sidebar/
  Breadcrumbs/

Data Display/
  AccountCard/
  TransactionTable/
```

**Senior-level point:** I would avoid allowing each team to independently fork shared components. That creates inconsistent behavior, duplicated maintenance and visual differences.

## **7. How do you integrate Storybook with CI/CD?**

The objective is to automatically build and validate Storybook whenever developers raise a pull request or merge code.

### **CI/CD workflow**

1. **Developer creates a PR**

   Updates a shared Button or Input component.
2. **Install dependencies**

   `npm ci`
3. **Run automated tests**

   Vitest, React Testing Library and linting.
4. **Build Storybook**

   `npm run build-storybook`
5. **Visual validation**

   Run Chromatic against the new stories.
6. **Publish preview**

   Make the Storybook preview available for reviewers.
7. **Merge and release**

   Publish the approved component package and documentation.

### **Example GitHub Actions workflow**

```yaml
name: UI Library CI

on:
  pull_request:
  push:
    branches:
      - main

jobs:
  test-and-build:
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

      - name: Run tests
        run: npm run test -- --run

      - name: Run lint
        run: npm run lint

      - name: Build Storybook
        run: npm run build-storybook
```

You can add Chromatic as another step:

```yaml
      - name: Publish Storybook to Chromatic
        uses: chromaui/action@latest
        with:
          projectToken: ${{ secrets.CHROMATIC_PROJECT_TOKEN }}
```

For production workflows, pin third-party GitHub Actions to reviewed commit SHAs, and configure appropriate secrets and permissions.

**What does this achieve?**

- Detects broken components early.
- Ensures stories compile.
- Gives reviewers a live UI preview.
- Helps catch unexpected visual changes.
- Prevents broken component-library releases.

## **8. How do you perform visual regression testing using Chromatic?**

Visual regression testing compares screenshots of a component before and after a code change.

For example, a developer changes the Button CSS. It might unintentionally change the appearance of buttons on other screens.

Chromatic helps identify those differences.

### **Example workflow**

[Как на самом деле тестировать UI  — читайте на UPROCK](https://images.openai.com/static-rsc-4/M1Td6AYDxjH2lp6wy0BTlNx_R42PpxydJv6fzUapQ8ELQyS8MXTvRSUN5723qW1jhipNi5C2nM4Vgg38DdNhxqIQkJfp77awdfhiVyYC-srG4DnPWQB5Ze4MJO7Unyy4-eaRyWG7DByXJdgutrE0JbcG9yc00wS-8e3wTy_n6sY?purpose=inline)

**Baseline**

Previously approved Button design.

[shovemedia - Jon Williams - portfolio](https://images.openai.com/static-rsc-4/wSvk3j95IxBpJ-eYmtT5LDg-NMvfuJdnePOBvh3pqbOpkK-HXqXzkUZwNTuMw4qRUWqILYdwYwUnleaX9j7R_MP9zMNf9A3mEGqdwlduhXStSnOzZ_DMwGIWcKICPlsukvlJovXdgabVvqmsmSZCLvM2Nl0JIviFli5ykqiV5R8?purpose=inline)

**New version**

Updated Button appearance.

### **Step-by-step**

1. Create a Storybook story for each important component state.
2. Push code and create a pull request.
3. Chromatic captures screenshots of the stories.
4. It compares new screenshots against the previously accepted baseline.
5. It highlights visual differences.
6. Review the changes and decide whether they are intentional.
7. Approve intentional changes or fix unexpected changes.
8. Merge after required checks pass.

Example stories:

```typescript
import type { Meta, StoryObj } from "@storybook/react";
import { Button } from "./Button";

const meta: Meta<typeof Button> = {
  component: Button,
  title: "Components/Button"
};

export default meta;

type Story = StoryObj<typeof Button>;

export const Primary: Story = {
  args: {
    variant: "primary",
    children: "Transfer Money"
  }
};

export const Disabled: Story = {
  args: {
    disabled: true,
    children: "Transfer Money"
  }
};

export const Loading: Story = {
  args: {
    loading: true,
    children: "Transfer Money"
  }
};
```

### **What should you test?**

| Component | Visual states                                |
| --------- | -------------------------------------------- |
| Button    | Primary, secondary, hover, disabled, loading |
| Input     | Default, focus, error, disabled              |
| Dropdown  | Open, closed, selected, disabled             |
| Modal     | Open, close, responsive                      |
| Table     | Empty, populated, loading, pagination        |

**Important interview point:** Chromatic is useful for visual regression, but it does not replace functional testing, accessibility testing or real-browser testing. Dynamic content, fonts, animations and inconsistent test data should be controlled to avoid noisy screenshot differences.

## **9. How do you version and publish a shared React component library?**

Suppose three applications consume the same UI library:

- Banking dashboard
- Insurance portal
- Wealth management portal

If we change the Button component, all three applications may be affected. Therefore, versioning and release management are important.

### **Step 1: Follow Semantic Versioning**

Semantic Versioning follows:

`MAJOR.MINOR.PATCH`

| Version change | Meaning                         | Example       |
| -------------- | ------------------------------- | ------------- |
| Major          | Breaking changes                | 1.0.0 → 2.0.0 |
| Minor          | New backward-compatible feature | 1.0.0 → 1.1.0 |
| Patch          | Backward-compatible bug fix     | 1.0.0 → 1.0.1 |

Examples:

- Adding a new `DatePicker` component → Minor release.
- Fixing Button alignment → Patch release.
- Removing a required prop or changing an existing API incompatibly → Major release.

### **Step 2: Configure package.json**

```json
{
  "name": "@company/ui-library",
  "version": "1.0.0",
  "main": "./dist/index.js",
  "module": "./dist/index.js",
  "types": "./dist/index.d.ts",
  "files": ["dist"],
  "peerDependencies": {
    "react": "^18.0.0 || ^19.0.0",
    "react-dom": "^18.0.0 || ^19.0.0"
  }
}
```

Use a build tool such as Vite library mode or tsup to generate distributable JavaScript and TypeScript declarations. Configure React as an external dependency rather than bundling another copy of React.

### **Step 3: Export components**

```typescript
// src/index.ts

export { Button } from "./components/Button";
export { Input } from "./components/Input";
export { Modal } from "./components/Modal";
export { Dropdown } from "./components/Dropdown";
export { Table } from "./components/Table";
```

### **Step 4: Build and publish**

For a private npm-compatible registry:

```bash
npm run build
npm test
npm publish
```

For a scoped private npm package, configure the registry and authentication appropriately. For example:

```bash
npm publish --access restricted
```

### **Step 5: Consume the library**

In the banking dashboard:

```bash
npm install @company/ui-library
```

```typescript
import {
  Button,
  Input,
  Modal
} from "@company/ui-library";

function FundTransfer() {
  return (
    <>
      <Input placeholder="Enter amount" />
      <Button>Continue</Button>
    </>
  );
}
```

### **Step 6: Automate releases**

I would use a tool such as **Changesets** to manage release notes and version updates.

Typical release process:

```plaintext
Developer PR
    ↓
Unit tests + Storybook build
    ↓
Visual regression checks
    ↓
Code review
    ↓
Changeset added
    ↓
Version updated
    ↓
Package published
    ↓
Consumer applications upgrade
```

**Senior-level interview answer:**

"I use semantic versioning to manage shared component-library releases. I treat breaking API changes as major releases, new backward-compatible features as minor releases and bug fixes as patch releases. I publish the package to a private registry, maintain changelogs and use CI/CD to automate testing, building and publishing. Consumer applications can then upgrade versions in a controlled manner."

## **10. How do you ensure a reusable component does not become too complex?**

This is an important senior developer question.

A common mistake is trying to build one component that supports every possible requirement.

For example, a Button component might start with:

```typescript
<Button
  variant="primary"
  size="large"
  loading
  disabled
  icon="download"
  tooltip="Download statement"
  permission="ADMIN"
  analyticsEvent="download"
  confirmationRequired
  confirmationMessage="Are you sure?"
/>
```

Now the Button is handling too many responsibilities.

### **How I would prevent this**

**1. Follow Single Responsibility Principle**

A Button should handle button-related UI and interaction, not API calls, permissions, analytics and business workflows.

**2. Keep props meaningful**

Expose only properties that genuinely help configure the component.

**3. Use composition**

Instead of adding many special-purpose props, allow consumers to compose elements.

```typescript
<Button>
  <DownloadIcon />
  Download Statement
</Button>
```

**4. Separate business logic from UI**

```typescript
function DownloadStatement() {
  const handleDownload = async () => {
    // API call and download logic
  };

  return (
    <Button onClick={handleDownload}>
      Download Statement
    </Button>
  );
}
```

**5. Avoid unnecessary abstractions**

Do not create a generic component for every small piece of UI. Abstract when you have a genuine reuse requirement or a clear shared contract.

**6. Use TypeScript**

Use discriminated unions to prevent invalid combinations of props.

```typescript
type ButtonProps =
  | {
      variant: "link";
      href: string;
      onClick?: never;
    }
  | {
      variant: "button";
      onClick: () => void;
      href?: never;
    };
```

**7. Review component APIs regularly**

Check whether:

- Too many props exist.
- Props frequently conflict.
- The component has many conditional branches.
- Different consumers need completely different behavior.
- Changes frequently break existing consumers.

If the component becomes difficult to maintain, split it into smaller components.

**Interview answer:**

"I follow the Single Responsibility Principle and keep component APIs simple. I avoid adding business logic into reusable UI components. I use composition, TypeScript and clear prop contracts to provide flexibility. If a component starts supporting unrelated responsibilities or too many conditional behaviors, I split it into smaller components."

## **Senior React developer: Quick revision sheet**

| Question                    | Key concept to remember                            |
| --------------------------- | -------------------------------------------------- |
| HOC vs Custom Hook          | Component enhancement vs logic reuse               |
| Render Props vs Composition | Function-based rendering vs combining components   |
| Compound Components         | Parent-managed shared state                        |
| Prevent prop drilling       | Props, Context, state management, composition      |
| Component library           | Reusability, accessibility, testing, documentation |
| Storybook teams             | Centralized design system and contribution rules   |
| Storybook CI/CD             | Automated tests and Storybook build                |
| Chromatic                   | Screenshot comparison and visual approval          |
| Version and publish         | Semantic versioning and package registry           |
| Avoid complexity            | Single responsibility and composition              |

## **Practice: Senior-level interview scenarios**

Try answering these without looking at the explanations.

**Interview practice**

5/5 reviewed

**1. Your Button component has 25 props and is becoming difficult to maintain. What would you do?**

**EXPECTED ANSWER**

Audit the props, separate unrelated responsibilities, use composition, split specialized components and retain a stable public API.

Hide answer

**2. Team A changes the shared Input CSS, and Team B's application breaks. How would you prevent this?**

**EXPECTED ANSWER**

Use visual regression tests, component ownership, versioned releases, consumer testing and a controlled review process.

Hide answer

**3. A developer publishes a new component-library version that breaks three applications. What is your approach?**

**EXPECTED ANSWER**

Identify the breaking change, communicate impact, roll back or pin the previous version, publish a fix or migration guide and add regression coverage.

Hide answer

**4. A shared Storybook has hundreds of stories. How would you keep it manageable?**

**EXPECTED ANSWER**

Use categories, naming conventions, ownership, reusable story helpers, tags, documentation and regular cleanup.

Hide answer

**5. Two teams request different behaviors from the same Modal. How would you design it?**

**EXPECTED ANSWER**

Identify common modal behavior, expose a small set of stable props and composition slots, and keep truly different workflows in separate wrappers.

Hide answer

**My recommendation:** For a senior React interview, focus especially on questions 5–10. They test whether you can move beyond writing reusable components and actually establish a maintainable design system used by multiple development teams.
