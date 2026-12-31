JavaScript design patterns are reusable solutions to commonly occurring software design problems. They help us write code that is **maintainable, reusable, scalable and loosely coupled**.

For a Senior React Developer interview, you should understand the traditional GoF design patterns as well as JavaScript-specific patterns and React architectural patterns.

There are three major categories of traditional design patterns.

# **1. Creational Design Patterns**

These patterns deal with object creation.

| Pattern          | Purpose                                                 | Real-world JavaScript example     |
| ---------------- | ------------------------------------------------------- | --------------------------------- |
| Singleton        | Only one shared instance                                | Application configuration, logger |
| Factory          | Creates objects without exposing creation logic         | API client factory                |
| Abstract Factory | Creates families of related objects                     | Different payment providers       |
| Builder          | Builds complex objects step by step                     | Dynamic form configuration        |
| Prototype        | Creates objects using an existing object as a prototype | Object cloning                    |

### **1. Singleton Pattern**

Ensures that only one shared instance is used.

```javascript
const AppConfig = (() => {
  let instance;

  function createInstance() {
    return {
      apiUrl: 'https://api.bank.com',
      theme: 'dark',
    };
  }

  return {
    getInstance() {
      if (!instance) {
        instance = createInstance();
      }
      return instance;
    },
  };
})();

const config1 = AppConfig.getInstance();
const config2 = AppConfig.getInstance();

console.log(config1 === config2); // true
```

**React use case:** Shared application configuration or a centralized service. In React, Context or dependency injection may be more appropriate for shared state.

### **2. Factory Pattern**

Creates objects based on input conditions.

```javascript
function PaymentFactory(type) {
  if (type === 'credit-card') {
    return { pay: amount => `Paid ${amount} using card` };
  }

  if (type === 'upi') {
    return { pay: amount => `Paid ${amount} using UPI` };
  }

  throw new Error('Unsupported payment type');
}

const payment = PaymentFactory('upi');

console.log(payment.pay(5000));
```

**React use case:** Creating different payment methods, API clients or notification handlers.

### **3. Builder Pattern**

Builds complex objects step by step.

```javascript
class LoanApplicationBuilder {
  constructor() {
    this.application = {};
  }

  setApplicant(name) {
    this.application.name = name;
    return this;
  }

  setAmount(amount) {
    this.application.amount = amount;
    return this;
  }

  setDuration(years) {
    this.application.duration = years;
    return this;
  }

  build() {
    return { ...this.application };
  }
}

const loan = new LoanApplicationBuilder()
  .setApplicant('John')
  .setAmount(500000)
  .setDuration(5)
  .build();
```

**React use case:** Building complex form configurations or API request objects.

# **2. Structural Design Patterns**

These patterns explain how classes and objects are combined to build larger structures.

| Pattern   | Purpose                                                     | Real-world JavaScript example       |
| --------- | ----------------------------------------------------------- | ----------------------------------- |
| Adapter   | Converts one interface into another                         | Normalize third-party API responses |
| Decorator | Adds functionality without changing original implementation | Logging, authorization              |
| Facade    | Provides a simple interface to complex systems              | Banking API service                 |
| Proxy     | Controls access to another object                           | API caching, access control         |
| Composite | Treats individual objects and groups uniformly              | Nested menu/tree                    |
| Bridge    | Separates abstraction from implementation                   | Multiple notification channels      |
| Flyweight | Shares common data to reduce memory usage                   | Large data grids                    |

### **4. Adapter Pattern**

Converts one API response format into another expected format.

```javascript
// Third-party API response
const externalAccount = {
  account_number: '123456',
  available_balance: 50000,
};

// Adapter
function accountAdapter(data) {
  return {
    accountNumber: data.account_number,
    balance: data.available_balance,
  };
}

const account = accountAdapter(externalAccount);

console.log(account.balance); // 50000
```

**React use case:** Integrating different backend APIs while keeping the UI components independent of their response formats.

### **5. Decorator Pattern**

Adds extra functionality to an existing function or object.

```javascript
function getAccountBalance() {
  return 50000;
}

function withLogging(fn) {
  return function (...args) {
    console.log('Executing function');
    const result = fn(...args);
    console.log('Execution completed');
    return result;
  };
}

const loggedBalance = withLogging(getAccountBalance);

console.log(loggedBalance());
```

**React use case:** Adding logging, authorization or performance tracking around functionality.

### **6. Facade Pattern**

Provides a simple interface to a complex subsystem.

```javascript
const BankingFacade = {
  async getDashboard() {
    const [accounts, transactions, investments] =
      await Promise.all([
        fetch('/api/accounts').then(r => r.json()),
        fetch('/api/transactions').then(r => r.json()),
        fetch('/api/investments').then(r => r.json()),
      ]);

    return { accounts, transactions, investments };
  },
};

// Component only interacts with the facade.
const dashboard = await BankingFacade.getDashboard();
```

**React use case:** Hiding complex API operations behind a simple service interface.

### **7. Proxy Pattern**

Controls access to another object.

```javascript
const account = {
  balance: 50000,
};

const accountProxy = new Proxy(account, {
  get(target, property) {
    console.log(`Accessing ${String(property)}`);
    return target[property];
  },
});

console.log(accountProxy.balance);
```

**React use case:** Logging, caching and access control at the JavaScript object level. Remember, frontend proxies are not a substitute for backend authorization.

# **3. Behavioral Design Patterns**

These patterns deal with communication and responsibilities between objects.

| Pattern                 | Purpose                                            | Real-world JavaScript example |
| ----------------------- | -------------------------------------------------- | ----------------------------- |
| Observer                | Notifies subscribers when something changes        | Event subscriptions           |
| Pub/Sub                 | Publishers broadcast events to subscribers         | Application event bus         |
| Strategy                | Switches between algorithms                        | Payment calculation           |
| Command                 | Encapsulates an action as an object                | Undo/redo                     |
| Chain of Responsibility | Passes requests through handlers                   | Middleware                    |
| Iterator                | Traverses collections                              | Array iterators               |
| Mediator                | Centralizes communication                          | Component communication       |
| State                   | Changes behavior based on current state            | Transaction lifecycle         |
| Template Method         | Defines an algorithm skeleton                      | Reusable processing workflow  |
| Memento                 | Saves and restores previous state                  | Form history                  |
| Visitor                 | Adds operations without changing object structures | AST processing                |

### **8. Observer Pattern**

One object notifies multiple subscribers when its state changes.

```javascript
class Account {
  constructor() {
    this.observers = [];
  }

  subscribe(callback) {
    this.observers.push(callback);
  }

  updateBalance(balance) {
    this.balance = balance;

    this.observers.forEach(callback =>
      callback(balance)
    );
  }
}

const account = new Account();

account.subscribe(balance =>
  console.log('Balance updated:', balance)
);

account.updateBalance(60000);
```

**React use case:** State subscriptions and event notifications. React's external-store subscription APIs can support this architecture.

### **9. Strategy Pattern**

Allows us to select different algorithms at runtime.

```javascript
const paymentStrategies = {
  upi: amount => amount * 0.01,
  card: amount => amount * 0.02,
  netBanking: amount => amount * 0.005,
};

function calculateFee(amount, paymentType) {
  const strategy = paymentStrategies[paymentType];

  if (!strategy) {
    throw new Error('Invalid payment type');
  }

  return strategy(amount);
}

console.log(calculateFee(10000, 'upi'));
console.log(calculateFee(10000, 'card'));
```

**React use case:** Different payment methods, tax calculations, validation rules and sorting algorithms.

### **10. Command Pattern**

Encapsulates an operation as an object.

```javascript
class DepositCommand {
  constructor(account, amount) {
    this.account = account;
    this.amount = amount;
  }

  execute() {
    this.account.balance += this.amount;
  }

  undo() {
    this.account.balance -= this.amount;
  }
}

const account = { balance: 10000 };

const deposit = new DepositCommand(account, 5000);

deposit.execute();
console.log(account.balance); // 15000

deposit.undo();
console.log(account.balance); // 10000
```

**React use case:** Undo/redo functionality in complex forms or editors.

### **11. Chain of Responsibility Pattern**

Passes a request through a chain of handlers.

```javascript
function validateUser(user) {
  if (!user) throw new Error('User required');
}

function validateRole(user) {
  if (user.role !== 'admin') {
    throw new Error('Access denied');
  }
}

function processRequest(user) {
  validateUser(user);
  validateRole(user);

  return 'Request processed';
}

console.log(
  processRequest({ role: 'admin' })
);
```

**React/Node.js use case:** Express middleware for authentication, authorization, validation and logging.

### **12. State Pattern**

Changes behavior depending on the current state.

```javascript
const transactionStates = {
  pending: {
    next: 'processing',
  },
  processing: {
    next: 'completed',
  },
  completed: {
    next: null,
  },
};

let currentState = 'pending';

function processTransaction() {
  currentState =
    transactionStates[currentState].next;

  console.log(currentState);
}

processTransaction(); // processing
processTransaction(); // completed
```

**React use case:** Payment status, loan approval, order processing and multi-step forms.

# **4. JavaScript-specific design patterns**

These are particularly useful in everyday JavaScript development.

| Pattern                  | Purpose                                                    | Example                |
| ------------------------ | ---------------------------------------------------------- | ---------------------- |
| Module Pattern           | Encapsulates private and public members                    | Service modules        |
| Revealing Module Pattern | Exposes selected internal functions                        | Utility modules        |
| Constructor Pattern      | Creates objects using constructors                         | User objects           |
| Prototype Pattern        | Shares methods through prototypes                          | JavaScript inheritance |
| Mixins                   | Combines functionality from multiple objects               | Reusable behavior      |
| Memoization              | Caches function results                                    | Expensive calculations |
| Debouncing               | Delays execution until activity stops                      | Search input           |
| Throttling               | Limits execution frequency                                 | Scroll/resize handlers |
| Composition              | Combines smaller functions                                 | Data transformation    |
| Currying                 | Transforms multi-argument functions into chained functions | Configurable utilities |
| Partial Application      | Pre-fills some function arguments                          | Reusable API functions |

### **Example: Module Pattern**

```javascript
const AccountService = (() => {
  let balance = 50000;

  return {
    getBalance() {
      return balance;
    },

    deposit(amount) {
      balance += amount;
    },
  };
})();

AccountService.deposit(5000);

console.log(AccountService.getBalance());
```

### **Example: Memoization**

```javascript
function memoize(fn) {
  const cache = new Map();

  return function (value) {
    if (cache.has(value)) {
      return cache.get(value);
    }

    const result = fn(value);
    cache.set(value, result);

    return result;
  };
}

const square = memoize(number => number * number);

console.log(square(5)); // Calculates
console.log(square(5)); // Uses cache
```

### **Example: Debouncing**

Useful for a banking transaction search field.

```javascript
function debounce(callback, delay) {
  let timer;

  return function (...args) {
    clearTimeout(timer);

    timer = setTimeout(() => {
      callback(...args);
    }, delay);
  };
}

const searchTransactions = debounce(value => {
  console.log('API call:', value);
}, 500);
```

# **5. React design patterns**

For your Senior React Developer interview, these are especially important.

| Pattern                      | Purpose                                   | React example                     |
| ---------------------------- | ----------------------------------------- | --------------------------------- |
| Higher-Order Component (HOC) | Enhances a component                      | `withAuth(Component)`             |
| Render Props                 | Shares behavior through a render function | `render={data => ...}`            |
| Compound Components          | Related components work together          | `Tabs`, `Tab`, `TabPanel`         |
| Container/Presentational     | Separates data logic from UI              | `AccountContainer`, `AccountView` |
| Custom Hooks                 | Reuses stateful logic                     | `useTransactions()`               |
| Controlled Components        | Parent controls input state               | Form inputs                       |
| Provider Pattern             | Shares data through a tree                | Context API                       |
| Component Composition        | Builds complex UI from smaller components | Dashboard layouts                 |
| State Reducer                | Allows customization of state transitions | Complex form behavior             |

### **Example: Higher-Order Component**

```typescript
function withAuth(Component) {
  return function ProtectedComponent(props) {
    const isAuthenticated = true;

    if (!isAuthenticated) {
      return <div>Please login</div>;
    }

    return <Component {...props} />;
  };
}

function Dashboard() {
  return <h1>Banking Dashboard</h1>;
}

export default withAuth(Dashboard);
```

### **Example: Custom Hook Pattern**

```typescript
import { useEffect, useState } from 'react';

function useTransactions() {
  const [transactions, setTransactions] = useState([]);

  useEffect(() => {
    fetch('/api/transactions')
      .then(response => response.json())
      .then(setTransactions);
  }, []);

  return transactions;
}
```

### **Example: Compound Components**

```typescript
function Tabs({ children }) {
  return <div>{children}</div>;
}

Tabs.List = function TabList({ children }) {
  return <div role="tablist">{children}</div>;
};

Tabs.Panel = function TabPanel({ children }) {
  return <div>{children}</div>;
};

// Usage
<Tabs>
  <Tabs.List>
    <button role="tab">Accounts</button>
    <button role="tab">Transactions</button>
  </Tabs.List>

  <Tabs.Panel>
    Account details
  </Tabs.Panel>
</Tabs>
```

This is a simplified illustration; a production tabs component also needs shared selection state, keyboard navigation and accessible relationships.

# **6. Which patterns should you prioritize for interviews?**

For a Senior React Developer, I recommend mastering these first:

## **Top 12 interview priorities**

**1**

**Factory**

Create API clients and payment services

**2**

**Singleton**

Shared configuration and service instances

**3**

**Observer**

Event subscriptions and state notifications

**4**

**Strategy**

Multiple payment and validation algorithms

**5**

**Adapter**

Normalize different API responses

**6**

**Facade**

Simplify complex API operations

**7**

**Decorator**

Add logging and behavior

**8**

**Proxy**

Control object access

**9**

**Module**

Encapsulate service logic

**10**

**HOC**

Reusable component behavior

**11**

**Custom Hooks**

Reusable React logic

**12**

**Compound Components**

Reusable complex UI components

# **7. Senior-level scenario-based interview questions**

Try answering these using a banking dashboard example.

1\. You have three different payment methods: UPI, Credit Card and Net Banking. How would you design the payment functionality so adding a new payment method doesn't require changing existing logic?

2\. Your banking dashboard consumes three different APIs, and each API returns a different response structure. Which design pattern would you use?

3\. Multiple React components need to subscribe to transaction updates. How would you implement this?

4\. You have a complex dashboard with Accounts, Transactions, Investments and Reports. How would you organize reusable components and business logic?

5\. You need to add authentication and role-based access to multiple React components. Would you use HOC, Context API, custom hooks or route guards?

6\. Your application has a complex loan application form with 20 fields and multiple validation rules. Which patterns would you apply?

7\. How would you implement an undo/redo feature for a transaction form?

8\. How would you prevent repeated API calls when users type quickly in a transaction search field?

**My recommendation:** Don't just memorize pattern definitions. Be able to explain the problem, why you selected a particular pattern, its implementation, advantages, disadvantages and alternatives. That's what differentiates a senior-level answer.

# **8 Senior React Developer scenario answers – Design Patterns**

I'll use a banking application for all eight examples. For each scenario, focus on four things: **problem → design pattern → implementation → trade-offs**.

## **1. Three payment methods: UPI, Credit Card and Net Banking**

Strategy + Factory patterns

**Problem:** Each payment method has different processing logic. We don't want a large `if/else` or `switch` statement inside the payment component.

<details><summary>Show Solution</summary>


- Strategy pattern: each payment method implements the same interface.
- Factory pattern: selects the appropriate payment strategy.

**TypeScript implementation:**

```typescript
interface PaymentStrategy {
  pay(amount: number): Promise<string>;
}

class UPIPayment implements PaymentStrategy {
  async pay(amount: number) {
    return `UPI payment initiated: ${amount}`;
  }
}

class CardPayment implements PaymentStrategy {
  async pay(amount: number) {
    return `Card payment initiated: ${amount}`;
  }
}

class NetBankingPayment implements PaymentStrategy {
  async pay(amount: number) {
    return `Net Banking payment initiated: ${amount}`;
  }
}
```

Create the factory:

```typescript
type PaymentType = 'upi' | 'card' | 'netbanking';

class PaymentFactory {
  static create(type: PaymentType): PaymentStrategy {
    const strategies = {
      upi: new UPIPayment(),
      card: new CardPayment(),
      netbanking: new NetBankingPayment(),
    };

    return strategies[type];
  }
}
```

Use it:

```typescript
async function makePayment(
  type: PaymentType,
  amount: number
) {
  const payment = PaymentFactory.create(type);

  return payment.pay(amount);
}

makePayment('upi', 5000);
```

**How to add a new payment method?**

Create a new class implementing `PaymentStrategy` and register it in the factory. Existing payment implementations remain unchanged.

**Advantages:** Extensible, testable and avoids conditional logic spread throughout the application.

**Senior-level point:** This is an extensible frontend design example. Actual payment authorization, validation, idempotency and transaction execution must happen securely on the backend or with a trusted payment provider. Never process card credentials directly in ordinary React application code.


</details>

## **2. Three APIs return different response structures**

Adapter Pattern

**Problem:** Suppose your banking dashboard consumes three APIs:

- Accounts API returns `account_number`.
- Transactions API returns `transaction_id`.
- Investments API returns `investment_value`.

Your React components should not need to understand three different response formats.

**Solution:** Use the Adapter pattern to convert all API responses into a common frontend model.

Original API responses:

```typescript
// Accounts API
{
  account_number: 'ACC101',
  available_balance: 50000
}

// Transactions API
{
  transaction_id: 'TXN101',
  transaction_amount: 5000
}

// Investments API
{
  investment_value: 100000
}
```

Create normalized models:

```typescript
interface Account {
  id: string;
  balance: number;
}

interface Transaction {
  id: string;
  amount: number;
}

interface Investment {
  value: number;
}
```

Create adapters:

```typescript
const accountAdapter = (data: any): Account => ({
  id: data.account_number,
  balance: data.available_balance,
});

const transactionAdapter = (data: any): Transaction => ({
  id: data.transaction_id,
  amount: data.transaction_amount,
});

const investmentAdapter = (data: any): Investment => ({
  value: data.investment_value,
});
```

Use adapters in the API service layer:

```typescript
async function getAccounts(): Promise<Account[]> {
  const response = await fetch('/api/accounts');
  const data = await response.json();

  return data.map(accountAdapter);
}
```

Now React components receive consistent data:

```typescript
function AccountCard({ account }: { account: Account }) {
  return <h2>{account.balance}</h2>;
}
```

**Advantages:**

- UI components remain independent of backend response formats.
- API changes are isolated in adapters.
- Easier unit testing.
- Consistent data models across the application.

**Alternative:** If there are multiple API providers, use a Facade as well to provide a single dashboard service that coordinates these adapters.

## **3. Multiple React components subscribe to transaction updates**

Observer Pattern

**Problem:** When a transaction is completed, multiple components need to update:

- Transaction History
- Account Balance
- Dashboard Summary
- Recent Transactions

We don't want every component to make a separate API call.

**Solution:** Use the Observer pattern. Components subscribe to a shared transaction store and get notified when transaction data changes.

A simple implementation using React's `useSyncExternalStore`:

```typescript
import { useSyncExternalStore } from 'react';

type Transaction = {
  id: string;
  amount: number;
};

let transactions: Transaction[] = [];

const listeners = new Set<() => void>();

const transactionStore = {
  subscribe(listener: () => void) {
    listeners.add(listener);

    return () => listeners.delete(listener);
  },

  getSnapshot() {
    return transactions;
  },

  update(transaction: Transaction) {
    transactions = [...transactions, transaction];

    listeners.forEach(listener => listener());
  },
};

function useTransactions() {
  return useSyncExternalStore(
    transactionStore.subscribe,
    transactionStore.getSnapshot
  );
}
```

Component 1:

```typescript
function TransactionHistory() {
  const transactions = useTransactions();

  return (
    <ul>
      {transactions.map(transaction => (
        <li key={transaction.id}>
          {transaction.amount}
        </li>
      ))}
    </ul>
  );
}
```

Component 2:

```typescript
function RecentTransactions() {
  const transactions = useTransactions();

  return (
    <p>Total transactions: {transactions.length}</p>
  );
}
```

When a transaction is updated:

```typescript
transactionStore.update({
  id: 'TXN101',
  amount: 5000,
});
```

Both components receive the update.

**Advantages:**

- Loose coupling between components.
- Centralized subscription logic.
- Multiple components can react to the same update.

**Alternative:** Redux Toolkit is a strong choice for a larger application with complex shared state, asynchronous workflows and predictable state transitions.

**Senior-level point:** `useSyncExternalStore` is designed for subscribing to external stores safely with React. In a production implementation, also handle server snapshots if using SSR and ensure snapshots retain stable identity until the store changes.

## **4. Organizing a complex banking dashboard**

Component Composition + Container/Presentational + Module Pattern

**Problem:** The dashboard contains Accounts, Transactions, Investments and Reports. If we put everything into one large component, maintenance becomes difficult.

**Solution:** Organize the application by feature, separate reusable UI from business logic, and compose the features into the dashboard.

Suggested folder structure:

```plaintext
src/
├── components/
│   ├── common/
│   │   ├── Button.tsx
│   │   ├── Input.tsx
│   │   ├── Modal.tsx
│   │   └── DataTable.tsx
│   │
│   └── layout/
│       ├── Header.tsx
│       ├── Sidebar.tsx
│       └── DashboardLayout.tsx
│
├── features/
│   ├── accounts/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── transactions/
│   │   ├── components/
│   │   ├── hooks/
│   │   ├── services/
│   │   └── types/
│   │
│   ├── investments/
│   └── reports/
│
├── hooks/
├── services/
├── store/
├── routes/
└── App.tsx
```

Example component composition:

```typescript
function Dashboard() {
  return (
    <DashboardLayout>
      <AccountSummary />
      <TransactionSummary />
      <InvestmentSummary />
      <ReportsSummary />
    </DashboardLayout>
  );
}
```

Example reusable component:

```typescript
interface SummaryCardProps {
  title: string;
  amount: number;
}

function SummaryCard({
  title,
  amount,
}: SummaryCardProps) {
  return (
    <div className="summary-card">
      <h3>{title}</h3>
      <p>{amount}</p>
    </div>
  );
}
```

Use it across features:

```typescript
<SummaryCard title="Account Balance" amount={50000} />

<SummaryCard title="Investments" amount={100000} />
```

**Advantages:**

- Features are independently maintainable.
- UI components are reusable.
- Business logic stays outside presentation components.
- Teams can work on separate features.
- Features can be lazy-loaded independently.

**Senior-level point:** I would avoid creating a common component for everything. Extract a component when it has a clear reusable responsibility, not just to reduce line count.

## **5. Authentication and role-based access across React components**

Provider + Custom Hook + HOC + Route Guard

**Problem:** Banking application has different user roles:

- Customer: Can view own accounts and transactions.
- Manager: Can view assigned customer accounts.
- Admin: Can manage users and permissions.

We need centralized authentication and reusable authorization checks.

**Which pattern should we use?**

I would combine multiple approaches because each solves a different problem.

| Approach               | Responsibility                                   |
| ---------------------- | ------------------------------------------------ |
| Context API / Provider | Shares authenticated user information            |
| Custom Hook            | Provides reusable permission checks              |
| Route Guard            | Protects navigation                              |
| HOC                    | Wraps components that need a common access check |

### **Step 1: Create Auth Context**

```typescript
import { createContext, useContext } from 'react';

type User = {
  id: string;
  role: 'customer' | 'manager' | 'admin';
};

const AuthContext = createContext<User | null>(null);

export function useAuth() {
  return useContext(AuthContext);
}
```

Provide user information:

```typescript
function AppProviders({ children }: {
  children: React.ReactNode;
}) {
  const user: User = {
    id: '101',
    role: 'admin',
  };

  return (
    <AuthContext.Provider value={user}>
      {children}
    </AuthContext.Provider>
  );
}
```

### **Step 2: Create reusable permission hook**

```typescript
function usePermission() {
  const user = useAuth();

  const hasRole = (roles: User['role'][]) => {
    return !!user && roles.includes(user.role);
  };

  return { hasRole };
}
```

### **Step 3: Create a protected route**

Example using React Router:

```typescript
import { Navigate, Outlet } from 'react-router-dom';

function ProtectedRoute({
  allowedRoles,
}: {
  allowedRoles: User['role'][];
}) {
  const { hasRole } = usePermission();

  if (!hasRole(allowedRoles)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
```

Route configuration:

```typescript
<Route element={
  <ProtectedRoute allowedRoles={['admin', 'manager']} />
}>
  <Route path="/reports" element={<Reports />} />
</Route>
```

**Advantages:**

- Centralized access logic.
- Avoids repeating authorization conditions.
- Easier to maintain role-based navigation.
- Reusable permission checks.

**Important security point:** React route guards only protect the frontend experience. The backend must independently verify user identity, permissions and resource ownership on every protected API request. Never trust a role stored only in client-side state.

**When would I use HOC?**

If several components need the same wrapper behavior, an HOC can be useful:

```typescript
function withPermission(Component: React.ComponentType) {
  return function ProtectedComponent() {
    const { hasRole } = usePermission();

    if (!hasRole(['admin'])) {
      return <p>Access denied</p>;
    }

    return <Component />;
  };
}
```

For most modern React applications, I would prefer custom hooks and route guards over using HOCs everywhere.

## **6. Complex loan application form with 20 fields**

Builder + Strategy + Controlled Components

**Problem:** A loan application contains:

- Applicant name.
- Date of birth.
- Employment type.
- Monthly income.
- Loan amount.
- Loan duration.
- Existing EMI.
- Address.
- Identity details.

Different fields have different validation rules.

For example:

- Salaried employees require employer details.
- Self-employed applicants require business details.
- Loan amount must be within permitted limits.
- Age and income must meet eligibility criteria.

**Solution:** Use a configuration-driven form with reusable field components and validation strategies.

### **Step 1: Define form configuration**

```typescript
const loanFields = [
  {
    name: 'applicantName',
    label: 'Applicant Name',
    type: 'text',
    required: true,
  },
  {
    name: 'monthlyIncome',
    label: 'Monthly Income',
    type: 'number',
    required: true,
  },
  {
    name: 'loanAmount',
    label: 'Loan Amount',
    type: 'number',
    required: true,
  },
];
```

### **Step 2: Create validation strategies**

```typescript
const validationStrategies = {
  applicantName: (value: string) =>
    value.trim().length >= 3
      ? ''
      : 'Name must contain at least 3 characters',

  monthlyIncome: (value: number) =>
    value > 0
      ? ''
      : 'Enter a valid monthly income',

  loanAmount: (value: number) =>
    value > 0 && value <= 5000000
      ? ''
      : 'Invalid loan amount',
};
```

### **Step 3: Build reusable form fields**

```typescript
function FormField({
  label,
  name,
  value,
  onChange,
}: {
  label: string;
  name: string;
  value: string;
  onChange: (name: string, value: string) => void;
}) {
  return (
    <div>
      <label htmlFor={name}>{label}</label>

      <input
        id={name}
        name={name}
        value={value}
        onChange={event =>
          onChange(name, event.target.value)
        }
      />
    </div>
  );
}
```

### **Step 4: Use a form state manager**

For a large production form, I would consider React Hook Form with Zod validation.

```typescript
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { z } from 'zod';

const loanSchema = z.object({
  applicantName: z.string().min(3),
  monthlyIncome: z.coerce.number().positive(),
  loanAmount: z.coerce.number().positive().max(5000000),
});

type LoanForm = z.infer<typeof loanSchema>;

function LoanApplication() {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<LoanForm>({
    resolver: zodResolver(loanSchema),
  });

  const onSubmit = (data: LoanForm) => {
    console.log(data);
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)}>
      <input {...register('applicantName')} />
      <p>{errors.applicantName?.message}</p>

      <input
        type="number"
        {...register('monthlyIncome')}
      />
      <p>{errors.monthlyIncome?.message}</p>

      <input
        type="number"
        {...register('loanAmount')}
      />
      <p>{errors.loanAmount?.message}</p>

      <button type="submit">Submit Application</button>
    </form>
  );
}
```

**Advantages:**

- Reusable form fields.
- Centralized validation.
- Conditional fields based on employment type.
- Easier maintenance when fields increase.
- Consistent error handling.

**Senior-level point:** Builder is useful for assembling complex form configurations, Strategy for different validation rules, and controlled/uncontrolled field patterns for managing inputs. React Hook Form reduces unnecessary re-renders. Backend validation is still mandatory.

## **7. Implement undo/redo for a transaction form**

Command + Memento + State Management

**Problem:** A user enters transaction information, changes the amount, changes the beneficiary, and then wants to restore the previous values.

**Solution:** Maintain three states:

- `past`: previous versions.
- `present`: current version.
- `future`: versions available for redo.

This is commonly called the history or undo/redo pattern.

### **React implementation using useReducer**

```typescript
import { useReducer } from 'react';

type FormState = {
  amount: number;
  beneficiary: string;
};

type HistoryState = {
  past: FormState[];
  present: FormState;
  future: FormState[];
};

type Action =
  | { type: 'UPDATE'; payload: Partial<FormState> }
  | { type: 'UNDO' }
  | { type: 'REDO' };

const initialState: HistoryState = {
  past: [],
  present: {
    amount: 1000,
    beneficiary: 'John',
  },
  future: [],
};

function historyReducer(
  state: HistoryState,
  action: Action
): HistoryState {
  switch (action.type) {
    case 'UPDATE':
      return {
        past: [...state.past, state.present],
        present: {
          ...state.present,
          ...action.payload,
        },
        future: [],
      };

    case 'UNDO': {
      if (!state.past.length) return state;

      const previous = state.past[state.past.length - 1];

      return {
        past: state.past.slice(0, -1),
        present: previous,
        future: [state.present, ...state.future],
      };
    }

    case 'REDO': {
      if (!state.future.length) return state;

      const next = state.future[0];

      return {
        past: [...state.past, state.present],
        present: next,
        future: state.future.slice(1),
      };
    }

    default:
      return state;
  }
}
```

Use it:

```typescript
function TransactionForm() {
  const [state, dispatch] = useReducer(
    historyReducer,
    initialState
  );

  return (
    <div>
      <p>Amount: {state.present.amount}</p>

      <p>Beneficiary: {state.present.beneficiary}</p>

      <button
        onClick={() =>
          dispatch({
            type: 'UPDATE',
            payload: { amount: 5000 },
          })
        }
      >
        Update Amount
      </button>

      <button
        disabled={!state.past.length}
        onClick={() => dispatch({ type: 'UNDO' })}
      >
        Undo
      </button>

      <button
        disabled={!state.future.length}
        onClick={() => dispatch({ type: 'REDO' })}
      >
        Redo
      </button>
    </div>
  );
}
```

**Advantages:**

- Previous form states can be restored.
- Predictable state transitions.
- Easy to test.
- Supports redo after undo.

**Important banking consideration:** Undo should apply only to the local, unsaved form state. Once a financial transaction is submitted or processed, you must not reverse it by changing React state. A reversal requires a separate authorized backend transaction.

## **8. Prevent repeated API calls when users type quickly**

Debouncing Pattern

**Problem:** A user searches transactions by typing:

```plaintext
S → Su → Sud → Sudh → Sudhi → Sudhir
```

Without optimization, React might trigger six API calls.

We want to call the API only after the user stops typing for 500 milliseconds.

**Solution:** Debouncing.

### **Step 1: Create a reusable debounce hook**

```typescript
import { useEffect, useState } from 'react';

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
```

### **Step 2: Use it in transaction search**

```typescript
function TransactionSearch() {
  const [search, setSearch] = useState('');

  const debouncedSearch = useDebounce(search, 500);

  useEffect(() => {
    if (!debouncedSearch.trim()) return;

    const controller = new AbortController();

    async function fetchTransactions() {
      try {
        const response = await fetch(
          `/api/transactions?search=${encodeURIComponent(debouncedSearch)}`,
          { signal: controller.signal }
        );

        if (!response.ok) {
          throw new Error('Failed to fetch transactions');
        }

        const data = await response.json();

        console.log(data);
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== 'AbortError'
        ) {
          console.error(error);
        }
      }
    }

    fetchTransactions();

    return () => controller.abort();
  }, [debouncedSearch]);

  return (
    <input
      value={search}
      placeholder="Search transactions..."
      onChange={event => setSearch(event.target.value)}
    />
  );
}
```

### **How does it work?**

**User types: S → Su → Sud → Sudhir**

**Debounce timer: 500 ms**

Every new keystroke resets the timer.

One API call

**Search API executes for "Sudhir"**

**Why AbortController?**

Suppose a previous request is still running when the user starts a new search. `AbortController` cancels the previous request when the effect cleans up.

This prevents unnecessary work and helps avoid stale results.

**Debouncing vs Throttling:**

| Debouncing                    | Throttling                       |
| ----------------------------- | -------------------------------- |
| Executes after activity stops | Executes at controlled intervals |
| Useful for search inputs      | Useful for scroll events         |
| Example: 500 ms after typing  | Example: once every 200 ms       |

# **9. Summary: Which design pattern should you choose?**

| Scenario                            | Recommended pattern                  |
| ----------------------------------- | ------------------------------------ |
| Multiple payment methods            | Strategy + Factory                   |
| Different API response formats      | Adapter                              |
| Multiple components receive updates | Observer                             |
| Large banking dashboard             | Composition + Module                 |
| Authentication and permissions      | Provider + Custom Hook + Route Guard |
| Complex loan application            | Builder + Strategy                   |
| Undo/Redo functionality             | Command + Memento + Reducer          |
| Search API optimization             | Debouncing                           |

# **10. Senior developer interview practice**

Here is the most important thing to remember: interviewers are not just checking whether you know design pattern names. They want to know whether you can select the correct architecture for a real-world problem.

For every design pattern, explain:

1. **Problem:** What issue are you solving?
2. **Selection:** Why did you choose this pattern?
3. **Implementation:** How would you implement it in React/TypeScript?
4. **Extensibility:** How would you add a new feature?
5. **Trade-offs:** What are the limitations?
6. **Testing:** How would you unit-test it?

**My recommendation:** Practise scenarios 1, 2, 3, 5 and 6 especially thoroughly. They demonstrate extensibility, API integration, state management, security architecture and reusable component design—all important areas in a senior React interview.
