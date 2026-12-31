# **SOLID Principles in React JS – Senior Developer Interview**

**SOLID** is a set of five software design principles that help developers write maintainable, reusable, scalable and loosely coupled code.

Although SOLID originated in object-oriented programming, these principles can also be applied to React applications through component design, custom hooks, services and application architecture.

SOLID stands for:

# **S**

**Single Responsibility Principle**

One component or module should have one responsibility.

# **O**

**Open/Closed Principle**

Extend functionality without modifying existing stable code.

# **L**

**Liskov Substitution Principle**

Substitutable components should preserve expected behavior.

# **I**

**Interface Segregation Principle**

Components should not depend on unnecessary props or contracts.

# **D**

**Dependency Inversion Principle**

Depend on abstractions rather than concrete implementations.

Let's understand each principle with practical React examples.

## **1. S – Single Responsibility Principle (SRP)**

**Definition:** A component should have only one reason to change. In other words, it should focus on a single responsibility.

### **Bad example**

One component handles API calls, data processing, form validation and UI rendering.

```javascript
function UserProfile() {
  const [user, setUser] = useState(null);

  useEffect(() => {
    fetch("/api/users/1")
      .then(res => res.json())
      .then(data => setUser(data));
  }, []);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
```

As the application grows, this component becomes difficult to maintain and test.

### **Better approach**

Separate responsibilities into API service, custom hook and UI component.

**User service:**

```javascript
export async function getUser(id) {
  const response = await fetch(`/api/users/${id}`);

  if (!response.ok) {
    throw new Error("Failed to fetch user");
  }

  return response.json();
}
```

**Custom hook:**

```javascript
function useUser(id) {
  const [user, setUser] = useState(null);

  useEffect(() => {
    getUser(id).then(setUser);
  }, [id]);

  return user;
}
```

**UI component:**

```javascript
function UserProfile({ userId }) {
  const user = useUser(userId);

  if (!user) return <p>Loading...</p>;

  return (
    <div>
      <h2>{user.name}</h2>
      <p>{user.email}</p>
    </div>
  );
}
```

*Production note:* The simplified hook above should also handle loading, errors, request cancellation and stale responses.

**Real-world scenario:** In a banking application, keep account fetching, balance calculations and account presentation in separate modules rather than putting everything into one large component.

**Interview answer:** "I follow SRP by separating UI components, business logic, API services and reusable hooks. This improves testability, maintainability and code reuse."

## **2. O – Open/Closed Principle (OCP)**

**Definition:** Software entities should be open for extension but closed for modification.

We should be able to add new functionality without repeatedly changing existing stable components.

### **Bad example**

```javascript
function PaymentButton({ type }) {
  if (type === "upi") {
    return <button>Pay using UPI</button>;
  }

  if (type === "card") {
    return <button>Pay using Card</button>;
  }

  if (type === "netbanking") {
    return <button>Pay using Net Banking</button>;
  }

  return null;
}
```

Whenever a new payment type is introduced, we modify the existing component.

### **Better approach – Composition**

```javascript
function PaymentButton({ children, onClick }) {
  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
}
```

Usage:

```javascript
function PaymentOptions() {
  return (
    <>
      <PaymentButton onClick={() => pay("upi")}>
        Pay using UPI
      </PaymentButton>

      <PaymentButton onClick={() => pay("card")}>
        Pay using Card
      </PaymentButton>

      <PaymentButton onClick={() => pay("netbanking")}>
        Pay using Net Banking
      </PaymentButton>
    </>
  );
}
```

We can add another payment option without modifying the reusable button component.

**Real-world scenario:** A banking application supports UPI, credit cards, debit cards and net banking. A reusable payment interface should support new payment methods without changing its core presentation component.

**Interview answer:** "I apply OCP through component composition, reusable interfaces and configuration-driven rendering. This allows new features to be added without unnecessarily modifying existing components."

## **3. L – Liskov Substitution Principle (LSP)**

**Definition:** Objects or implementations should be replaceable with their subtypes without breaking the expected behavior of the application.

In React, this principle is useful when designing interchangeable components that follow the same contract.

### **Example**

Suppose we have a reusable payment button.

```javascript
function PaymentButton({ onPay, disabled }) {
  return (
    <button
      disabled={disabled}
      onClick={onPay}
    >
      Pay Now
    </button>
  );
}
```

We can create different visual implementations:

```javascript
function PrimaryPaymentButton(props) {
  return (
    <PaymentButton {...props} />
  );
}

function SecondaryPaymentButton(props) {
  return (
    <PaymentButton {...props} />
  );
}
```

Both implementations should preserve the same expected behavior:

- Accept the same required props.
- Respect the disabled state.
- Execute the payment callback correctly.
- Maintain expected accessibility behavior.

If one implementation ignores `disabled` or changes the callback behavior, it violates the expected contract.

**Real-world scenario:** A banking application supports different button styles for domestic and international payments. Replacing one button implementation with another should not break payment functionality.

**Interview answer:** "I apply LSP by ensuring interchangeable components follow consistent prop contracts and preserve expected behavior. A replacement component should not introduce unexpected restrictions or break existing consumers."

## **4. I – Interface Segregation Principle (ISP)**

**Definition:** Clients should not be forced to depend on interfaces they do not use.

In React, this means avoiding unnecessarily large prop interfaces.

### **Bad example**

```javascript
function UserProfile({
  name,
  email,
  address,
  salary,
  accountBalance,
  paymentHistory,
  investmentDetails
}) {
  return <h2>{name}</h2>;
}
```

The component receives many props but only uses the name.

### **Better approach**

Create smaller components with focused props.

```javascript
function UserName({ name }) {
  return <h2>{name}</h2>;
}

function AccountBalance({ balance }) {
  return <p>Balance: ₹{balance}</p>;
}

function UserEmail({ email }) {
  return <p>{email}</p>;
}
```

Usage:

```javascript
function UserDashboard({ user, account }) {
  return (
    <>
      <UserName name={user.name} />
      <UserEmail email={user.email} />
      <AccountBalance balance={account.balance} />
    </>
  );
}
```

**Real-world scenario:** In a banking dashboard, the account balance component should not depend on investment details, payment history or user address.

**Interview answer:** "I follow ISP by designing small, focused component props and interfaces. Each component receives only the data and callbacks it actually needs."

## **5. D – Dependency Inversion Principle (DIP)**

**Definition:** High-level modules should not depend directly on low-level modules. Both should depend on abstractions.

In React, this can be implemented through dependency injection, Context providers and service interfaces.

### **Bad example**

The component directly depends on a specific API implementation.

```javascript
function UserProfile() {
  useEffect(() => {
    fetch("/api/users")
      .then(res => res.json())
      .then(console.log);
  }, []);

  return <div>User Profile</div>;
}
```

Changing the API implementation or mocking it for testing becomes harder.

### **Better approach – Dependency injection**

```javascript
function UserProfile({ userService }) {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    userService.getUsers().then(setUsers);
  }, [userService]);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

Provide the actual service:

```javascript
const userService = {
  async getUsers() {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("Failed to load users");
    }

    return response.json();
  }
};
```

Usage:

```javascript
<UserProfile userService={userService} />
```

For unit testing, we can inject a mock service:

```javascript
const mockUserService = {
  getUsers: async () => [
    { id: 1, name: "John" }
  ]
};

<UserProfile userService={mockUserService} />
```

**Real-world scenario:** A banking application may use different API implementations for development, testing and production. Dependency injection makes it easier to replace implementations without changing UI components.

**Interview answer:** "I apply DIP by separating API implementations from UI components and injecting dependencies through props or Context. This makes the application loosely coupled, easier to test and easier to maintain."

# **SOLID principles – Quick revision table**

| Principle | React implementation                    | Main benefit    |
| --------- | --------------------------------------- | --------------- |
| SRP       | Separate components, hooks and services | Maintainability |
| OCP       | Composition and reusable components     | Extensibility   |
| LSP       | Consistent component contracts          | Reliability     |
| ISP       | Small and focused props                 | Loose coupling  |
| DIP       | Dependency injection and Context        | Testability     |

## **Real-world React project architecture using SOLID**

```plaintext
src/
├── components/
│   ├── Button/
│   ├── Modal/
│   └── Input/
│
├── features/
│   ├── authentication/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── services/
│   │
│   ├── accounts/
│   │   ├── components/
│   │   ├── hooks/
│   │   └── services/
│   │
│   └── payments/
│       ├── components/
│       ├── hooks/
│       └── services/
│
├── services/
│   └── apiClient.js
│
├── contexts/
├── utils/
└── App.jsx
```

## **Senior-level combined interview answer**

"SOLID principles help me design maintainable and scalable React applications.

I follow Single Responsibility by separating UI, business logic and API services.

I follow Open/Closed through reusable components and composition, allowing new functionality without modifying existing stable components.

I apply Liskov Substitution by ensuring interchangeable components maintain consistent behavior and contracts.

Interface Segregation helps me create smaller components with focused props instead of passing unnecessary data.

Finally, Dependency Inversion helps me separate components from concrete API implementations through dependency injection and Context.

In a large banking application, these principles help reduce coupling, improve testability, support independent feature development and make future changes easier."

## **Important senior-level follow-up questions**

1. How do you implement SOLID principles in functional React components?
2. Is SRP applicable to React components and custom hooks?
3. What is the difference between SOLID and DRY principles?
4. How does component composition help implement OCP?
5. How can Dependency Injection be implemented using React Context?
6. Can a React component violate multiple SOLID principles?
7. How do SOLID principles help when designing micro-frontends?

**Important interview tip:** SOLID is a design guideline, not a requirement to create five layers or separate every small function into a component. Apply these principles where they improve clarity, reuse, testability and maintainability.

# **Advanced SOLID Principles in React – 7 Senior-Level Interview Questions**

These questions focus on applying SOLID principles in functional components, custom hooks, React Context, component composition and micro-frontends.

Let's use a banking application with Authentication, Accounts, Payments and Investments modules for practical examples.

## **1. How do you implement SOLID principles in functional React components?**

<details><summary>Show Answer</summary>


SOLID principles can be applied to functional React components by separating responsibilities, reducing dependencies and creating reusable components.

I implement them using:

- Functional components for UI rendering.
- Custom hooks for reusable business logic.
- Services for API communication.
- Component composition for extensibility.
- React Context for dependency injection.
- Small, focused component props.


</details>

### **Example: Banking application**

**Bad approach – Everything in one component**

```javascript
function PaymentDashboard() {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetch("/api/payments")
      .then(res => res.json())
      .then(setPayments);
  }, []);

  const total = payments.reduce(
    (sum, payment) => sum + payment.amount,
    0
  );

  return (
    <div>
      <h2>Payments</h2>
      <h3>Total: {total}</h3>

      {payments.map(payment => (
        <p key={payment.id}>
          {payment.amount}
        </p>
      ))}
    </div>
  );
}
```

This component handles API communication, data calculation and UI rendering.

### **Better approach – Separate responsibilities**

**1. API service**

```javascript
export const paymentService = {
  async getPayments() {
    const response = await fetch("/api/payments");

    if (!response.ok) {
      throw new Error("Failed to fetch payments");
    }

    return response.json();
  }
};
```

**2. Custom hook**

```javascript
function usePayments(paymentService) {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    paymentService.getPayments().then(setPayments);
  }, [paymentService]);

  return payments;
}
```

**3. Reusable UI component**

```javascript
function PaymentList({ payments }) {
  return (
    <ul>
      {payments.map(payment => (
        <li key={payment.id}>
          {payment.amount}
        </li>
      ))}
    </ul>
  );
}
```

**4. Parent component**

```javascript
function PaymentDashboard({ paymentService }) {
  const payments = usePayments(paymentService);

  return <PaymentList payments={payments} />;
}
```

This example demonstrates SRP, OCP, ISP and DIP concepts.

*Production consideration:* I would also handle loading, error states, cancellation and stale requests. For server-state management, TanStack Query or RTK Query may be preferable to implementing fetching manually.

**Senior interview answer:**

"I apply SOLID in functional React applications by separating UI, business logic and API services. I use custom hooks for reusable behavior, composition for extensibility, focused props for interface segregation and Context or dependency injection for loosely coupled services."

## **2. Is SRP applicable to React components and custom hooks?**

<details><summary>Show Answer</summary>


Yes. Single Responsibility Principle is highly applicable to both React components and custom hooks.

The principle says:

**A component or hook should have one primary responsibility and one reason to change.**


</details>

### **A. SRP in React components**

A component should primarily focus on presenting a particular UI responsibility.

Bad example:

```javascript
function UserDashboard() {
  // API calls
  // Form validation
  // Authentication
  // Business calculations
  // UI rendering
  // Navigation
}
```

Better:

```plaintext
UserDashboard
    |
    |-- UserProfile
    |
    |-- AccountSummary
    |
    |-- PaymentHistory
    |
    |-- InvestmentDetails
```

Each component has a focused responsibility.

### **B. SRP in custom hooks**

Custom hooks should encapsulate a cohesive reusable behavior.

Example:

```javascript
function useAuth() {
  const [user, setUser] = useState(null);

  const login = async (credentials) => {
    // Authentication logic
  };

  const logout = () => {
    setUser(null);
  };

  return { user, login, logout };
}
```

This hook manages authentication-related behavior.

Another hook can manage payment data:

```javascript
function usePaymentHistory() {
  const [payments, setPayments] = useState([]);

  // Payment history fetching and state management

  return payments;
}
```

### **Important distinction**

SRP does not mean every line of code needs its own component or custom hook.

For example, separating every small calculation into a separate hook can unnecessarily increase complexity.

The goal is cohesive responsibilities, not maximum fragmentation.

**Senior interview answer:**

"Yes, SRP applies to functional components and custom hooks. Components should focus on UI responsibilities, while hooks should encapsulate cohesive reusable behavior. I avoid creating oversized components that handle API calls, business logic, validation and rendering together."

## **3. What is the difference between SOLID and DRY principles?**

<details><summary>Show Answer</summary>


SOLID and DRY are software design principles, but they solve different problems.

- SOLID focuses on designing maintainable, extensible and loosely coupled software.
- DRY focuses on avoiding unnecessary duplication of knowledge or logic.


</details>

### **Comparison**

| Feature        | SOLID                             | DRY                               |
| -------------- | --------------------------------- | --------------------------------- |
| Full form      | Five design principles            | Don't Repeat Yourself             |
| Main objective | Better software architecture      | Reduce duplication                |
| Focus          | Responsibilities and dependencies | Repeated logic and knowledge      |
| Application    | Components, hooks, services       | Reusable functions and components |
| Benefit        | Maintainability and extensibility | Consistency and maintainability   |

### **DRY example in React**

Bad approach:

```javascript
function AccountPage() {
  const formatAmount = amount =>
    `₹${amount.toFixed(2)}`;

  return <p>{formatAmount(5000)}</p>;
}

function PaymentPage() {
  const formatAmount = amount =>
    `₹${amount.toFixed(2)}`;

  return <p>{formatAmount(1000)}</p>;
}
```

The same formatting logic is duplicated.

Better approach:

```javascript
// utils/formatCurrency.js

export function formatCurrency(amount) {
  return new Intl.NumberFormat("en-IN", {
    style: "currency",
    currency: "INR"
  }).format(amount);
}
```

Use it in multiple components:

```javascript
function AccountPage() {
  return <p>{formatCurrency(5000)}</p>;
}

function PaymentPage() {
  return <p>{formatCurrency(1000)}</p>;
}
```

### **Can DRY create problems?**

Yes.

Over-abstraction can make code more difficult to understand.

For example, two components might look similar today but represent different business rules. Forcing them into one generic component could create unnecessary conditions and coupling.

**Senior interview answer:**

"SOLID focuses on good software architecture, while DRY focuses on reducing duplication. I apply both carefully. I avoid repeated business logic, but I don't force unrelated components into a shared abstraction just because their code looks similar."

## **4. How does component composition help implement OCP?**

<details><summary>Show Answer</summary>


Open/Closed Principle means components should be open for extension but closed for modification.

React composition helps implement this principle by allowing functionality to be extended through props, children, slots and reusable components.


</details>

### **Example: Reusable payment card**

Instead of continuously modifying one component for every payment type, we can create a reusable container.

```javascript
function PaymentCard({ title, children }) {
  return (
    <div className="payment-card">
      <h2>{title}</h2>
      {children}
    </div>
  );
}
```

Now extend it for different payment methods.

**UPI payment:**

```javascript
function UpiPayment() {
  return (
    <PaymentCard title="UPI Payment">
      <input placeholder="Enter UPI ID" />
      <button>Pay with UPI</button>
    </PaymentCard>
  );
}
```

**Card payment:**

```javascript
function CardPayment() {
  return (
    <PaymentCard title="Card Payment">
      <input placeholder="Card Number" />
      <button>Pay with Card</button>
    </PaymentCard>
  );
}
```

**Net banking:**

```javascript
function NetBanking() {
  return (
    <PaymentCard title="Net Banking">
      <select>
        <option>Select Bank</option>
      </select>
      <button>Continue</button>
    </PaymentCard>
  );
}
```

### **Architecture**

```plaintext
             PaymentCard
                  |
          -----------------
          |       |       |
         UPI     Card   NetBanking
```

The common card component remains unchanged when we introduce a new payment method.

### **Other React composition techniques**

- `children` props.
- Render props.
- Higher-Order Components (HOCs).
- Compound components.
- Slot-based component APIs.

**Senior interview answer:**

"I use composition to make components extensible without modifying their existing implementation. For example, a reusable payment container can support UPI, cards and net banking through children. This reduces conditional logic and improves maintainability."

## **5. How can Dependency Injection be implemented using React Context?**

<details><summary>Show Answer</summary>


Dependency Injection means providing dependencies from outside rather than creating or tightly coupling them inside a component.

React Context can be used to inject services, API clients, configuration and other dependencies.


</details>

### **Scenario**

Suppose a banking application uses an account service.

Instead of directly importing the API implementation into every component, we provide the service through Context.

### **Step 1: Create an API service**

```javascript
const accountService = {
  async getAccounts() {
    const response = await fetch("/api/accounts");

    if (!response.ok) {
      throw new Error("Unable to load accounts");
    }

    return response.json();
  }
};

export default accountService;
```

### **Step 2: Create a Context**

```javascript
import { createContext, useContext } from "react";

const AccountServiceContext = createContext(null);

export function AccountServiceProvider({
  service,
  children
}) {
  return (
    <AccountServiceContext.Provider value={service}>
      {children}
    </AccountServiceContext.Provider>
  );
}

export function useAccountService() {
  const service = useContext(AccountServiceContext);

  if (!service) {
    throw new Error("AccountServiceProvider is missing");
  }

  return service;
}
```

### **Step 3: Inject the dependency**

```javascript
function AccountDashboard() {
  const accountService = useAccountService();

  const [accounts, setAccounts] = useState([]);

  useEffect(() => {
    accountService.getAccounts().then(setAccounts);
  }, [accountService]);

  return (
    <ul>
      {accounts.map(account => (
        <li key={account.id}>
          {account.name}
        </li>
      ))}
    </ul>
  );
}
```

### **Step 4: Provide the service at application level**

```javascript
import accountService from "./services/accountService";

function App() {
  return (
    <AccountServiceProvider service={accountService}>
      <AccountDashboard />
    </AccountServiceProvider>
  );
}
```

### **Step 5: Inject a mock service during testing**

```javascript
const mockAccountService = {
  getAccounts: async () => [
    { id: 1, name: "Savings Account" },
    { id: 2, name: "Current Account" }
  ]
};
```

We can provide this mock instead of the real service in tests.

### **Benefits**

- Loose coupling.
- Easier unit testing.
- Easier service replacement.
- Centralized dependency configuration.
- Better separation of UI and infrastructure.

**Important:** Context is one way to implement dependency injection, not the only way. Props, factory functions and dependency containers are alternatives. Context should not be used indiscriminately for every piece of state.

**Senior interview answer:**

"I implement dependency injection using React Context by providing service implementations at the application or feature level. Components consume the required service through custom hooks. This makes it easier to replace real services with mock implementations and reduces direct dependencies on API infrastructure."

## **6. Can a React component violate multiple SOLID principles?**

<details><summary>Show Answer</summary>


Yes. A single React component can violate multiple SOLID principles simultaneously.


</details>

### **Example: Bad component**

```javascript
function PaymentDashboard({ type }) {
  const [payments, setPayments] = useState([]);

  useEffect(() => {
    fetch("/api/payments")
      .then(res => res.json())
      .then(setPayments);
  }, []);

  const total = payments.reduce(
    (sum, payment) => sum + payment.amount,
    0
  );

  if (type === "upi") {
    return <div>UPI Payments: {total}</div>;
  }

  if (type === "card") {
    return <div>Card Payments: {total}</div>;
  }

  return <div>Payment Dashboard</div>;
}
```

### **Which SOLID principles are violated?**

| Principle | Violation       | Reason                                                      |
| --------- | --------------- | ----------------------------------------------------------- |
| SRP       | Yes             | API fetching, calculation and UI rendering in one component |
| OCP       | Yes             | Every new payment type requires modifying the component     |
| LSP       | Not necessarily | No substitution contract is demonstrated here               |
| ISP       | Potentially     | Component may accept a broad prop contract as it grows      |
| DIP       | Yes             | Component directly depends on a concrete API endpoint       |

Notice that not every component violates all five principles.

### **Better architecture**

```plaintext
PaymentDashboard
      |
      |-- usePayments()
      |
      |-- paymentService
      |
      |-- PaymentSummary
      |
      |-- PaymentMethodRenderer
              |
              |-- UpiPayment
              |-- CardPayment
              |-- NetBanking
```

Now:

- API logic is separated.
- UI responsibilities are focused.
- New payment methods can be added through composition.
- Services can be injected.
- Components receive only the props they need.

**Senior interview answer:**

"Yes, a component can violate multiple SOLID principles. For example, a large component that handles API communication, calculations, UI rendering and multiple conditional business workflows may violate SRP, OCP and DIP. I identify the responsibilities and refactor them into cohesive components, hooks and services."

## **7. How do SOLID principles help when designing micro-frontends?**

<details><summary>Show Answer</summary>


SOLID principles help establish clear boundaries, reduce coupling and improve independent development and deployment of micro-frontends.

Consider a banking application with four micro-frontends:

- Authentication.
- Accounts.
- Payments.
- Investments.


</details>

### **A. Single Responsibility Principle**

Each micro-frontend should own a focused business capability.

For example:

```plaintext
Authentication MFE → Login and authentication UI
Accounts MFE       → Account management
Payments MFE       → Fund transfers
Investments MFE    → Investment management
```

Avoid putting all business functionality into one micro-frontend.

### **B. Open/Closed Principle**

Micro-frontends should support new features without requiring unnecessary changes to the shell or other applications.

For example, adding a new payment option should not require modifying the Accounts MFE.

### **C. Liskov Substitution Principle**

Interchangeable implementations should follow their integration contracts.

For example, a shell should be able to load different versions or implementations of a remote module without breaking its expected interface.

### **D. Interface Segregation Principle**

Define small, focused contracts between micro-frontends.

For example, the Payments MFE should consume only the account information it needs rather than depending on the complete internal Accounts implementation.

Example contract:

```typescript
interface AccountSummary {
  accountId: string;
  accountNumberMasked: string;
  currency: string;
}
```

### **E. Dependency Inversion Principle**

Micro-frontends should depend on stable contracts rather than importing one another's internal implementation.

For example:

```plaintext
             Application Shell
                    |
             Shared Contracts
                    |
       ---------------------------
       |            |            |
    Accounts     Payments    Investments
       |            |            |
       -------- Backend APIs -----
```

Payments should communicate with Accounts through an agreed API or shared contract, not by importing Accounts' private components or internal state.

### **Additional architecture considerations**

| Area              | SOLID-based approach           |
| ----------------- | ------------------------------ |
| Team ownership    | Clear business boundaries      |
| Communication     | Events and API contracts       |
| Shared components | Versioned design system        |
| Dependencies      | Stable public interfaces       |
| Deployment        | Independent CI/CD pipelines    |
| Testing           | Contract and integration tests |
| Error handling    | Isolated error boundaries      |

**Real-world scenario:**

Suppose the Payments team introduces international fund transfers.

The Payments MFE can develop and deploy this functionality independently, provided it respects shared authentication, API and integration contracts.

The Accounts and Investments MFEs should not need to change unless their own functionality or contracts are affected.

**Senior interview answer:**

"I use SOLID principles in micro-frontends to establish independent business boundaries and reduce coupling. Each MFE owns its business capability, communicates through stable contracts and avoids depending on another MFE's internal implementation. This supports independent development, testing, deployment and rollback."

# **Final revision – SOLID in React**

| Question                          | Main concept                           |
| --------------------------------- | -------------------------------------- |
| 1. SOLID in functional components | Components, hooks and services         |
| 2. SRP in hooks                   | One cohesive responsibility            |
| 3. SOLID vs DRY                   | Architecture vs duplication            |
| 4. Composition and OCP            | Extend without modifying               |
| 5. DI using Context               | Inject services and dependencies       |
| 6. Multiple SOLID violations      | Identify and refactor responsibilities |
| 7. SOLID in micro-frontends       | Independent boundaries and contracts   |

## **What I would say in a senior React interview**

"In my projects, I don't apply SOLID only as theoretical object-oriented principles. I apply them practically through functional components, custom hooks, service layers, Context and component composition.

For example, in a banking application, I separate account, payment and investment responsibilities. I use reusable components to extend functionality, dependency injection to avoid tight coupling and small interfaces to make components independently testable.

When working with micro-frontends, I apply the same principles at the architecture level by defining clear business boundaries, public contracts and independent deployment pipelines.

This helps maintain scalability, testability and long-term maintainability."

**Important takeaway:** SOLID is not about creating more components, hooks or folders. It is about ensuring that every part of the application has a clear responsibility and depends on stable, well-defined contracts.
