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

