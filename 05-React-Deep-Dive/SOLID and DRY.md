SOLID and DRY are important software design principles used to write **maintainable, reusable, scalable and loosely coupled code**.

For a Senior React Developer interview, you should understand each principle with practical React examples.

# **1. SOLID Principles**

SOLID consists of five object-oriented design principles.

| Principle | Full form                       | Main purpose                                         |
| --------- | ------------------------------- | ---------------------------------------------------- |
| S         | Single Responsibility Principle | One responsibility per module                        |
| O         | Open/Closed Principle           | Open for extension, closed for modification          |
| L         | Liskov Substitution Principle   | Subtypes should be replaceable for their base types  |
| I         | Interface Segregation Principle | Prefer smaller, specific interfaces                  |
| D         | Dependency Inversion Principle  | Depend on abstractions, not concrete implementations |

## **S — Single Responsibility Principle (SRP)**

**A component or module should have one reason to change.**

In simple words, one component should not handle too many unrelated responsibilities.

**Bad example:**

```javascript
function UserDashboard() {
  // Fetch API
  // Validate user
  // Format dates
  // Calculate account balance
  // Render dashboard
  // Handle authentication
  return <div>Dashboard</div>;
}
```

This component handles too many responsibilities.

**Better approach:**

```plaintext
UserDashboard
    |
    |-- useUserData()
    |-- useAccountBalance()
    |-- UserProfile
    |-- AccountSummary
    |-- TransactionList
```

Example:

```javascript
function UserDashboard() {
  const { user } = useUserData();
  const { balance } = useAccountBalance();

  return (
    <>
      <UserProfile user={user} />
      <AccountSummary balance={balance} />
    </>
  );
}
```

**Benefit:** Easier testing, maintenance and debugging.

## **O — Open/Closed Principle (OCP)**

**Software entities should be open for extension but closed for modification.**

You should be able to add new functionality without repeatedly modifying existing working code.

**Real-world scenario:**

Your banking application supports:

- UPI payment.
- Credit Card payment.
- Net Banking payment.

**Bad approach:**

```javascript
function makePayment(type, amount) {
  if (type === "UPI") {
    // UPI payment
  } else if (type === "CARD") {
    // Card payment
  } else if (type === "NET_BANKING") {
    // Net banking payment
  }
}
```

Every time a new payment method is introduced, you must modify this function.

**Better approach — Strategy Pattern:**

```javascript
const paymentMethods = {
  UPI: (amount) => upiPayment(amount),
  CARD: (amount) => cardPayment(amount),
  NET_BANKING: (amount) => netBankingPayment(amount),
};

function makePayment(type, amount) {
  const paymentMethod = paymentMethods[type];

  if (!paymentMethod) {
    throw new Error("Unsupported payment method");
  }

  return paymentMethod(amount);
}
```

Now you can extend the payment methods by registering another strategy without changing the payment execution logic.

## **L — Liskov Substitution Principle (LSP)**

**Objects of a parent type should be replaceable with objects of its child type without breaking the application.**

In simple terms, a child implementation should respect the behavior expected from its parent contract.

Example:

```typescript
interface Payment {
  pay(amount: number): Promise<void>;
}

class UpiPayment implements Payment {
  async pay(amount: number) {
    console.log("UPI payment:", amount);
  }
}

class CardPayment implements Payment {
  async pay(amount: number) {
    console.log("Card payment:", amount);
  }
}
```

Both implementations can be used wherever a `Payment` implementation is expected.

**Violation example:**

Imagine a child implementation throws an error for every positive payment amount even though the parent contract promises to process valid amounts.

That implementation violates the expected behavior.

**React example:** Different payment components should respect the same expected props and callback behavior when used interchangeably.

## **I — Interface Segregation Principle (ISP)**

**A class or component should not be forced to depend on methods or props it does not use.**

In React, this means avoiding unnecessarily large prop interfaces.

**Bad example:**

```typescript
interface UserProps {
  name: string;
  email: string;
  salary: number;
  accountBalance: number;
  transactionHistory: [];
  updateSalary: () => void;
  updateBalance: () => void;
  downloadStatement: () => void;
}
```

A simple `UserProfile` component does not need all these props.

**Better approach:**

```typescript
interface UserProfileProps {
  name: string;
  email: string;
}

interface AccountSummaryProps {
  accountBalance: number;
}

interface TransactionProps {
  transactions: Transaction[];
}
```

Now each component receives only the data and functionality it requires.

## **D — Dependency Inversion Principle (DIP)**

**High-level modules should not depend directly on low-level modules. Both should depend on abstractions.**

In simple words, avoid tightly coupling your business logic to a specific API implementation.

**Bad example:**

```javascript
async function getUsers() {
  const response = await fetch("/api/users");
  return response.json();
}
```

Your component or business logic is directly tied to the API implementation.

**Better approach:**

```typescript
interface UserRepository {
  getUsers(): Promise<User[]>;
}

class ApiUserRepository implements UserRepository {
  async getUsers(): Promise<User[]> {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    return response.json();
  }
}

async function loadUsers(repository: UserRepository) {
  return repository.getUsers();
}
```

Now `loadUsers` depends on an abstraction, not a particular API implementation.

You can inject another implementation for testing or use a different data source.

# **2. DRY Principle**

DRY stands for **Don't Repeat Yourself**.

It means avoiding duplication of business logic, validation rules and reusable functionality.

**Bad example:**

```javascript
function UserProfile() {
  const fullName = firstName + " " + lastName;
  return <h2>{fullName}</h2>;
}

function UserCard() {
  const fullName = firstName + " " + lastName;
  return <h2>{fullName}</h2>;
}
```

The same logic is repeated.

**Better approach:**

Create a reusable function:

```javascript
function getFullName(firstName, lastName) {
  return `${firstName} ${lastName}`;
}
```

Use it in multiple components:

```javascript
function UserProfile({ firstName, lastName }) {
  return <h2>{getFullName(firstName, lastName)}</h2>;
}

function UserCard({ firstName, lastName }) {
  return <h2>{getFullName(firstName, lastName)}</h2>;
}
```

Now if the name formatting requirement changes, you update it in one place.

# **3. SOLID vs DRY**

| SOLID                                        | DRY                                     |
| -------------------------------------------- | --------------------------------------- |
| Five software design principles              | One software design principle           |
| Focuses on architecture and responsibilities | Focuses on eliminating duplication      |
| Improves flexibility and maintainability     | Reduces repeated logic                  |
| Helps reduce tight coupling                  | Helps maintain a single source of truth |

**Important:** DRY doesn't mean extracting every repeated line into a shared component. Sometimes two pieces of code look similar but represent different business rules. Forcing them into one abstraction can make maintenance harder.

# **4. Real-world React banking application scenario**

Suppose you are developing a banking dashboard with eight developers.

You have:

- Account summary.
- Transaction history.
- Payment module.
- User profile.
- Loan management.

I would apply these principles:

| Principle | Practical implementation                               |
| --------- | ------------------------------------------------------ |
| SRP       | Separate API services, hooks and UI components         |
| OCP       | Use Strategy Pattern for payment methods               |
| LSP       | Ensure payment implementations honor the same contract |
| ISP       | Pass only required props to components                 |
| DIP       | Inject API repositories or services                    |
| DRY       | Reuse validation, formatting and shared UI logic       |

# **5. Interview-ready answer**

SOLID and DRY are software design principles that help us build maintainable, reusable and scalable applications.

SOLID consists of five principles.

Single Responsibility means a component or module should have one clear responsibility.

Open/Closed means we should be able to extend functionality without unnecessarily modifying existing code.

Liskov Substitution means different implementations should be interchangeable without breaking the expected behavior.

Interface Segregation means components should depend only on the props and interfaces they actually need.

Dependency Inversion means high-level business logic should depend on abstractions rather than concrete implementations.

DRY stands for Don't Repeat Yourself. It means avoiding duplicated business logic by creating reusable functions, hooks, components and services.

In React applications, I apply these principles through reusable components, custom hooks, service layers, TypeScript interfaces and design patterns.

These practices improve code maintainability, testability and scalability, especially when multiple developers work on the same application.

## **6. Senior React Developer interview questions**

1. How would you apply SRP when a React component has 500 lines of code?
2. How would you implement OCP when adding a new payment method without modifying existing components?
3. Can you give a real-world example of LSP violation in React?
4. How would you apply ISP when designing reusable React component props?
5. How would you implement DIP in a React application using dependency injection?
6. Can following DRY too aggressively create problems?
7. What is the difference between reusable components and reusable business logic?

**My recommendation:** For a senior interview, focus particularly on SRP, OCP, DIP and DRY. Interviewers often test these through practical scenarios rather than asking only for definitions.

These seven questions test whether you can apply SOLID and DRY principles in a real React application, not just explain their definitions.

I'll use a banking dashboard with payments, transactions and account management as the running example.

# **1. How would you apply SRP when a React component has 500 lines of code?**

**SRP (Single Responsibility Principle): A component should have one clear responsibility and one primary reason to change.**

Suppose we have a `BankingDashboard` component containing:

- API calls.
- Form validation.
- Transaction filtering.
- Payment calculations.
- Modal handling.
- UI rendering.
- Export functionality.

I would split it into smaller components, custom hooks and service modules.

**Before:**

```plaintext
BankingDashboard.tsx (500 lines)
  ├── API calls
  ├── Payment logic
  ├── Validation
  ├── Filtering
  ├── Export functionality
  └── UI rendering
```

**After:**

```plaintext
BankingDashboard/
  ├── BankingDashboard.tsx
  ├── components/
  │    ├── AccountSummary.tsx
  │    ├── TransactionList.tsx
  │    ├── PaymentForm.tsx
  │    └── PaymentModal.tsx
  ├── hooks/
  │    ├── useTransactions.ts
  │    └── usePayment.ts
  ├── services/
  │    ├── paymentService.ts
  │    └── transactionService.ts
  └── utils/
       ├── validation.ts
       └── exportTransactions.ts
```

Example:

```typescript
function BankingDashboard() {
  const { transactions, loading } = useTransactions();

  if (loading) return <p>Loading...</p>;

  return (
    <>
      <AccountSummary />
      <PaymentForm />
      <TransactionList transactions={transactions} />
    </>
  );
}
```

**Senior-level consideration:** I wouldn't split a component just because it has 500 lines. I would identify separate responsibilities, independent business rules and reusable UI sections before deciding where to extract code.

# **2. How would you implement OCP when adding a new payment method without modifying existing components?**

**OCP (Open/Closed Principle): Open for extension, closed for modification.**

Scenario: Your banking application currently supports:

- UPI
- Credit Card
- Net Banking

Tomorrow, the business requests Wallet payments.

I would use the **Strategy Pattern** to isolate payment-specific behavior.

**Step 1: Define a common payment contract.**

```typescript
interface PaymentStrategy {
  pay(amount: number): Promise<void>;
}
```

**Step 2: Create separate payment implementations.**

```typescript
class UpiPayment implements PaymentStrategy {
  async pay(amount: number) {
    console.log("UPI payment:", amount);
  }
}

class CardPayment implements PaymentStrategy {
  async pay(amount: number) {
    console.log("Card payment:", amount);
  }
}

class NetBankingPayment implements PaymentStrategy {
  async pay(amount: number) {
    console.log("Net Banking payment:", amount);
  }
}
```

**Step 3: Register payment strategies.**

```typescript
const paymentStrategies: Record<string, PaymentStrategy> = {
  UPI: new UpiPayment(),
  CARD: new CardPayment(),
  NET_BANKING: new NetBankingPayment()
};
```

**Step 4: Create a reusable payment processor.**

```typescript
async function processPayment(
  type: string,
  amount: number
) {
  const strategy = paymentStrategies[type];

  if (!strategy) {
    throw new Error("Unsupported payment method");
  }

  return strategy.pay(amount);
}
```

**Step 5: Add Wallet payment.**

```typescript
class WalletPayment implements PaymentStrategy {
  async pay(amount: number) {
    console.log("Wallet payment:", amount);
  }
}

paymentStrategies.WALLET = new WalletPayment();
```

The existing payment processor doesn't need modification.

In a production application, I would also handle payment authorization, idempotency, transaction status and error handling centrally.

**Senior-level benefit:** Adding a payment method requires adding a new strategy and registering it, rather than adding more conditional statements to existing components.

# **3. Can you give a real-world example of LSP violation in React?**

**LSP (Liskov Substitution Principle): A replacement implementation should preserve the expected behavior of the original contract.**

Consider a reusable React button.

The parent component expects every button implementation to respect the `disabled` prop.

**Base contract:**

```typescript
interface ButtonProps {
  disabled?: boolean;
  onClick: () => void;
  children: React.ReactNode;
}
```

**Implementation A:**

```typescript
function PrimaryButton({
  disabled,
  onClick,
  children
}: ButtonProps) {
  return (
    <button disabled={disabled} onClick={onClick}>
      {children}
    </button>
  );
}
```

**Implementation B — violates the contract:**

```typescript
function CustomButton({
  disabled,
  onClick,
  children
}: ButtonProps) {
  return (
    <button onClick={onClick}>
      {children}
    </button>
  );
}
```

Notice that `CustomButton` ignores the `disabled` prop.

Now imagine the parent component:

```typescript
function PaymentForm() {
  return (
    <CustomButton
      disabled={true}
      onClick={() => console.log("Payment submitted")}
    >
      Pay Now
    </CustomButton>
  );
}
```

The parent expects the button to be disabled, but the custom implementation still allows clicking.

This violates the expected component contract.

**Correct implementation:**

```typescript
function CustomButton({
  disabled,
  onClick,
  children
}: ButtonProps) {
  return (
    <button
      disabled={disabled}
      onClick={onClick}
    >
      {children}
    </button>
  );
}
```

**Interview point:** LSP is traditionally an object-oriented principle, but the same substitutability idea applies to React component contracts and interchangeable implementations.

# **4. How would you apply ISP when designing reusable React component props?**

**ISP (Interface Segregation Principle): Components should receive only the props they actually need.**

Consider a large interface:

```typescript
interface UserProps {
  name: string;
  email: string;
  accountBalance: number;
  transactions: Transaction[];
  loanDetails: Loan[];
  updateProfile: () => void;
  downloadStatement: () => void;
  makePayment: () => void;
}
```

A simple profile component doesn't need all these properties.

Instead, I would create smaller interfaces.

```typescript
interface UserProfileProps {
  name: string;
  email: string;
}

interface AccountSummaryProps {
  accountBalance: number;
}

interface TransactionListProps {
  transactions: Transaction[];
}
```

React implementation:

```typescript
function UserProfile({ name, email }: UserProfileProps) {
  return (
    <div>
      <h2>{name}</h2>
      <p>{email}</p>
    </div>
  );
}

function AccountSummary({
  accountBalance
}: AccountSummaryProps) {
  return <h2>Balance: {accountBalance}</h2>;
}
```

**Benefits:**

- Components are easier to reuse.
- Fewer unnecessary dependencies.
- Easier unit testing.
- Changes to unrelated features don't affect every component.

**Senior-level point:** Avoid passing one giant object containing every application property to every component. Prefer focused props and contracts.

# **5. How would you implement DIP in a React application using dependency injection?**

**DIP (Dependency Inversion Principle): High-level business logic should depend on abstractions rather than concrete implementations.**

Consider a component that directly calls an API:

```typescript
function UserList() {
  useEffect(() => {
    fetch("/api/users")
      .then(res => res.json())
      .then(data => console.log(data));
  }, []);

  return <div>User List</div>;
}
```

This component is tightly coupled to `fetch` and a particular endpoint.

Instead, I would introduce a repository abstraction.

**Step 1: Define an interface.**

```typescript
interface User {
  id: number;
  name: string;
}

interface UserRepository {
  getUsers(): Promise<User[]>;
}
```

**Step 2: Implement the API repository.**

```typescript
class ApiUserRepository implements UserRepository {
  async getUsers(): Promise<User[]> {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("Failed to fetch users");
    }

    return response.json();
  }
}
```

**Step 3: Inject the dependency through React Context.**

```typescript
const UserRepositoryContext =
  createContext<UserRepository | null>(null);

function UserProvider({
  repository,
  children
}: {
  repository: UserRepository;
  children: React.ReactNode;
}) {
  return (
    <UserRepositoryContext.Provider value={repository}>
      {children}
    </UserRepositoryContext.Provider>
  );
}
```

**Step 4: Consume the injected dependency.**

```typescript
function UserList() {
  const repository = useContext(UserRepositoryContext);

  if (!repository) {
    throw new Error("UserRepository not provided");
  }

  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    repository.getUsers().then(setUsers);
  }, [repository]);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

**Step 5: Provide the implementation at the application level.**

```typescript
const userRepository = new ApiUserRepository();

function App() {
  return (
    <UserProvider repository={userRepository}>
      <UserList />
    </UserProvider>
  );
}
```

Now, for unit testing, I can inject a mock repository instead of calling the actual backend.

```typescript
const mockRepository: UserRepository = {
  getUsers: async () => [
    { id: 1, name: "Test User" }
  ]
};
```

This makes the application easier to test and allows the data source to change without rewriting the UI.

**Important:** React Context is one way to inject dependencies. Dependency injection can also be implemented through props, factory functions or a dedicated dependency container.

# **6. Can following DRY too aggressively create problems?**

**Yes. Overusing DRY can make an application more complicated instead of simplifying it.**

Consider two components:

```javascript
function LoanCalculator() {
  // Loan interest calculation
}

function InvestmentCalculator() {
  // Investment return calculation
}
```

Both components might contain similar mathematical operations, but their business rules are different.

If we force both into one generic calculator with many conditions, the code may become difficult to understand and maintain.

**Example of over-abstraction:**

```javascript
function calculate(type, amount, rate, duration) {
  if (type === "LOAN") {
    // Loan calculation
  } else if (type === "INVESTMENT") {
    // Investment calculation
  }
}
```

A better approach might be to maintain separate business functions:

```javascript
function calculateLoanEmi(principal, rate, months) {
  // Loan-specific calculation
}

function calculateInvestmentReturns(amount, rate, years) {
  // Investment-specific calculation
}
```

**When should you apply DRY?**

- When the same business rule is repeated.
- When the same validation logic is repeated.
- When common UI behavior is repeated.
- When shared formatting logic is repeated.

**When should you avoid it?**

- When similar-looking code represents different business requirements.
- When abstraction requires too many conditional statements.
- When changing one feature could unexpectedly affect another feature.

Senior-level principle: **Avoid duplication of knowledge, not necessarily duplication of code.**

# **7. What is the difference between reusable components and reusable business logic?**

This is an important React architecture question.

| Reusable components                        | Reusable business logic                                |
| ------------------------------------------ | ------------------------------------------------------ |
| Reuse UI elements                          | Reuse application functionality                        |
| Focus on presentation                      | Focus on business rules                                |
| Usually implemented using React components | Usually implemented using functions, hooks or services |
| Example: Button, Modal, Table              | Example: Payment validation, EMI calculation           |

### **A. Reusable component example**

Suppose multiple pages need the same button.

```typescript
interface ButtonProps {
  label: string;
  onClick: () => void;
  disabled?: boolean;
}

function Button({
  label,
  onClick,
  disabled
}: ButtonProps) {
  return (
    <button disabled={disabled} onClick={onClick}>
      {label}
    </button>
  );
}
```

Now the same button can be used in:

- Login page.
- Payment page.
- Loan application page.
- Transaction page.

### **B. Reusable business logic example**

Suppose multiple pages need to validate an Indian bank account number.

Instead of duplicating validation logic:

```typescript
function validateAccountNumber(
  accountNumber: string
): boolean {
  return /^\d{9,18}$/.test(accountNumber);
}
```

We can reuse this function across multiple components.

Another example is a custom hook:

```typescript
function usePayment() {
  const [loading, setLoading] = useState(false);

  async function makePayment(amount: number) {
    setLoading(true);

    try {
      await paymentService.processPayment(amount);
    } finally {
      setLoading(false);
    }
  }

  return { loading, makePayment };
}
```

Now different payment screens can reuse the payment workflow.

**Remember:**

- Components reuse UI.
- Custom hooks reuse React stateful behavior.
- Utility functions reuse calculations and validation.
- Services/repositories reuse API and data-access logic.

# **Quick senior interview revision**

| Principle   | React example                                                          |
| ----------- | ---------------------------------------------------------------------- |
| SRP         | Split a 500-line component into smaller components, hooks and services |
| OCP         | Add payment methods using Strategy Pattern                             |
| LSP         | Ensure interchangeable components honor the same behavioral contract   |
| ISP         | Create smaller, focused TypeScript prop interfaces                     |
| DIP         | Inject API repositories through Context or props                       |
| DRY         | Extract repeated business logic into reusable functions                |
| Reusability | Separate reusable UI from reusable business logic                      |

## **Final interview answer**

In React architecture, I apply SOLID and DRY principles to make applications maintainable and scalable.

For SRP, I split large components into smaller components, custom hooks and services based on their responsibilities.

For OCP, I use patterns like Strategy Pattern when implementing extensible features such as payment methods.

For LSP, I ensure interchangeable implementations follow the same behavioral contracts.

For ISP, I design smaller and focused TypeScript interfaces instead of passing unnecessary props.

For DIP, I use dependency injection through Context API or props so business logic does not depend directly on a particular API implementation.

For DRY, I extract repeated business logic into reusable functions, hooks and services.

I also make a distinction between reusable UI components and reusable business logic because both solve different problems.

My goal is not just to reduce code duplication, but to create an architecture that is easy to extend, test and maintain.

## **Practical senior-level challenge**

Suppose your banking dashboard has 50 React components, and all of them independently implement payment validation, API calls and error handling.

**How would you redesign this architecture using SRP, DRY, DIP and OCP together?**

This is a good scenario to practice because it tests whether you can combine multiple design principles in one real-world solution.

Let's focus on the four most important principles for a Senior React Developer interview: **SRP, OCP, DIP and DRY**.

I'll explain each using a real-world banking application scenario, including implementation and interview answers.

# **1. SRP – Single Responsibility Principle**

**Definition:** A component, function or service should have one clear responsibility and one primary reason to change.

### **Real-world scenario**

You have a `PaymentDashboard` component that handles:

- Fetching payment details.
- Validating payment information.
- Processing payments.
- Managing loading and error states.
- Displaying payment history.
- Rendering the UI.

Putting everything into one component makes maintenance difficult.

### **Recommended architecture**

**PaymentDashboard.tsx**

Coordinates the page UI

**PaymentForm**

Payment inputs and UI

**PaymentHistory**

Transaction history UI

**usePayment**

Payment workflow and state

**paymentService**

Payment API operations

**paymentValidator.ts**

Payment validation rules

### **Example**

```typescript
function PaymentDashboard() {
  const { transactions } = useTransactions();

  return (
    <>
      <PaymentForm />
      <PaymentHistory transactions={transactions} />
    </>
  );
}
```

Validation belongs in a separate module:

```typescript
export function validatePayment(amount: number) {
  if (amount <= 0) {
    throw new Error("Invalid payment amount");
  }
}
```

**Interview answer:**

When I find a large React component, I first identify its different responsibilities. For example, if a component handles API calls, validation, payment processing and UI rendering, I separate these concerns into reusable components, custom hooks, services and utility functions.

This improves maintainability, testability and makes changes easier without affecting unrelated functionality.

# **2. OCP – Open/Closed Principle**

**Definition:** Software should be open for extension but closed for modification.

### **Real-world scenario**

Your banking application supports:

1. UPI
2. Credit Card
3. Net Banking

Now the business requests Wallet and QR Code payments.

A poor implementation uses multiple conditions:

```typescript
function processPayment(type: string, amount: number) {
  if (type === "UPI") {
    // UPI logic
  } else if (type === "CARD") {
    // Card logic
  } else if (type === "NET_BANKING") {
    // Net banking logic
  }
}
```

Every time a new payment method is added, you modify the existing function.

### **Better approach: Strategy Pattern**

**Step 1: Create a common interface.**

```typescript
interface PaymentStrategy {
  pay(amount: number): Promise<void>;
}
```

**Step 2: Implement individual strategies.**

```typescript
class UpiPayment implements PaymentStrategy {
  async pay(amount: number) {
    console.log("UPI:", amount);
  }
}

class CardPayment implements PaymentStrategy {
  async pay(amount: number) {
    console.log("Card:", amount);
  }
}

class WalletPayment implements PaymentStrategy {
  async pay(amount: number) {
    console.log("Wallet:", amount);
  }
}
```

**Step 3: Register strategies.**

```typescript
const paymentMethods: Record<string, PaymentStrategy> = {
  UPI: new UpiPayment(),
  CARD: new CardPayment(),
  WALLET: new WalletPayment()
};
```

**Step 4: Process payments.**

```typescript
async function processPayment(
  type: string,
  amount: number
) {
  const strategy = paymentMethods[type];

  if (!strategy) {
    throw new Error("Unsupported payment method");
  }

  await strategy.pay(amount);
}
```

Now adding a new payment method requires a new implementation and registration, without modifying the payment processor.

**Interview answer:**

I apply OCP when developing extensible features. For example, in a banking application, if we support UPI, Credit Card and Net Banking, and later need to introduce Wallet payments, I would use the Strategy Pattern.

I define a common payment interface and create separate implementations for each payment method. This allows us to introduce new functionality without repeatedly modifying the existing payment-processing logic.

# **3. DIP – Dependency Inversion Principle**

**Definition:** High-level business logic should depend on abstractions, not directly on low-level implementations.

### **Real-world scenario**

Your React component directly calls a backend API.

```typescript
function UserDashboard() {
  useEffect(() => {
    fetch("/api/users")
      .then(res => res.json())
      .then(data => console.log(data));
  }, []);

  return <div>User Dashboard</div>;
}
```

Problem:

- Component is tightly coupled to `fetch`.
- Difficult to mock API responses.
- Difficult to switch API implementations.
- Difficult to test business logic independently.

### **Better approach: Dependency Injection**

**Step 1: Define an abstraction.**

```typescript
interface UserRepository {
  getUsers(): Promise<User[]>;
}
```

**Step 2: Implement the API repository.**

```typescript
class ApiUserRepository implements UserRepository {
  async getUsers(): Promise<User[]> {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("API failed");
    }

    return response.json();
  }
}
```

**Step 3: Inject the dependency.**

```typescript
const UserContext = createContext<UserRepository | null>(null);

function UserProvider({
  repository,
  children
}: {
  repository: UserRepository;
  children: React.ReactNode;
}) {
  return (
    <UserContext.Provider value={repository}>
      {children}
    </UserContext.Provider>
  );
}
```

**Step 4: Consume it in the component.**

```typescript
function UserDashboard() {
  const repository = useContext(UserContext);

  if (!repository) {
    throw new Error("Repository not provided");
  }

  const [users, setUsers] = useState<User[]>([]);

  useEffect(() => {
    repository.getUsers().then(setUsers);
  }, [repository]);

  return (
    <div>
      {users.map(user => (
        <p key={user.id}>{user.name}</p>
      ))}
    </div>
  );
}
```

**Step 5: Inject the implementation.**

```typescript
function App() {
  const repository = new ApiUserRepository();

  return (
    <UserProvider repository={repository}>
      <UserDashboard />
    </UserProvider>
  );
}
```

For testing, you can inject a mock repository instead of calling the actual backend.

**Interview answer:**

I apply DIP by avoiding direct dependencies between React components and concrete API implementations.

For example, instead of calling fetch directly inside every component, I define repository interfaces and implement API services behind those interfaces.

I inject the required repository using Context API or props. This makes the application loosely coupled, easier to test and allows us to change the underlying data source without modifying the UI components.

# **4. DRY – Don't Repeat Yourself**

**Definition:** Avoid duplicating the same business knowledge or logic in multiple places.

### **Real-world scenario**

Imagine 20 components independently implement payment validation.

```typescript
// PaymentForm
if (amount <= 0) {
  throw new Error("Invalid amount");
}

// QuickPayment
if (amount <= 0) {
  throw new Error("Invalid amount");
}

// ScheduledPayment
if (amount <= 0) {
  throw new Error("Invalid amount");
}
```

If the business changes the minimum payment amount, you must update multiple files.

### **Better approach: Reusable utility**

```typescript
export function validatePayment(amount: number) {
  if (amount <= 0) {
    throw new Error("Invalid payment amount");
  }

  if (amount > 100000) {
    throw new Error("Payment limit exceeded");
  }

  return true;
}
```

Now all components reuse the same validation logic.

```typescript
function PaymentForm() {
  function handleSubmit(amount: number) {
    validatePayment(amount);
    // Continue payment workflow
  }

  return <div>Payment Form</div>;
}
```

You can also reuse stateful React behavior through custom hooks:

```typescript
function usePayment() {
  const [loading, setLoading] = useState(false);

  async function makePayment(amount: number) {
    setLoading(true);

    try {
      return await paymentService.processPayment(amount);
    } finally {
      setLoading(false);
    }
  }

  return { loading, makePayment };
}
```

**Important senior-level point:** Don't apply DRY blindly. Two functions may look similar but represent different business rules. Over-abstraction can create complex conditional logic and make changes risky.

**Interview answer:**

I apply DRY by identifying repeated business logic, validation, API operations and UI patterns, and extracting them into reusable utilities, custom hooks, services or components.

For example, if multiple payment screens use the same validation rules, I create a common validation module instead of duplicating the logic.

However, I avoid over-abstraction when two similar implementations represent different business requirements. My goal is to reduce duplicated knowledge while keeping the code easy to understand and maintain.

# **How all four principles work together**

Consider introducing a new Wallet payment feature in your banking application.

| Principle | How you apply it                                                               |
| --------- | ------------------------------------------------------------------------------ |
| SRP       | Separate payment UI, validation, processing and API responsibilities           |
| OCP       | Add Wallet through a new payment strategy                                      |
| DIP       | Inject payment repository instead of directly coupling components to API calls |
| DRY       | Reuse common validation and payment workflow logic                             |

**Complete architecture**

**React Payment UI**

PaymentForm / PaymentDashboard

**Payment Hook / Application Service**

Coordinates payment workflow

**Payment Strategies**

UPI, Card, Wallet

**Shared Utilities**

Validation, formatting

**Injected Payment Repository**

API implementation or test mock

# **Test your senior-level understanding**

**SOLID & DRY quiz**

0/5 answered

**1. You have a 600-line React component handling API calls, validation and UI rendering. Which principle should you apply first?**

OCP

SRP

DIP

DRY

**2. Your application needs a new payment method without changing existing payment-processing logic. Which principle?**

DRY

SRP

OCP

DIP

**3. A React component directly depends on fetch and is difficult to test. What would help most?**

DIP

DRY

OCP

SRP

**4. Twenty components duplicate the same payment validation rules. Which principle?**

LSP

OCP

SRP

DRY

**5. Two functions look similar but represent different business rules. Should you always merge them?**

Yes, always

No, avoid harmful abstraction

Only use a custom hook

Put both in one component

Submit answers

Suppose your banking dashboard has 50 React components, and all of them independently implement payment validation, API calls and error handling.

**How would you redesign this architecture using SRP, DRY, DIP and OCP together?**

I would redesign this using a **centralized payment architecture with reusable business logic, dependency injection and the Strategy Pattern**.

My objective would be to avoid duplicating payment logic across 50 components while keeping each component responsible for its own UI.

Let's approach this as a real-world banking application.

# **1. Identify the problems in the existing architecture**

Suppose 50 React components independently implement:

- Payment validation.
- API calls using `fetch` or Axios.
- Loading and error handling.
- Payment method selection.
- Payment processing.

This creates several problems:

| Problem                 | Impact                             |
| ----------------------- | ---------------------------------- |
| Duplicate validation    | Inconsistent business rules        |
| API calls in components | Tight coupling                     |
| Repeated error handling | Inconsistent error messages        |
| Payment logic in UI     | Difficult maintenance              |
| Adding payment methods  | Changes across multiple components |

# **2. Redesign the architecture**

I would divide the application into separate layers.

**Presentation Layer**

50 React components — PaymentForm, QuickPayment, ScheduledPayment, etc.

**Custom Hook / Application Layer**

usePayment() — coordinates loading, success and error states

**Validation**

Shared payment rules

**Payment Strategies**

UPI, Card, Wallet

**Payment Repository Interface**

Contract between business logic and infrastructure

**API Implementation**

Axios / Fetch / Backend APIs

# **3. Apply all four principles**

## **A. SRP – Single Responsibility Principle**

Separate responsibilities into different files.

```plaintext
src/
 ├── components/
 │    ├── PaymentForm.tsx
 │    ├── PaymentHistory.tsx
 │    └── QuickPayment.tsx
 │
 ├── hooks/
 │    └── usePayment.ts
 │
 ├── services/
 │    └── PaymentService.ts
 │
 ├── repositories/
 │    ├── PaymentRepository.ts
 │    └── ApiPaymentRepository.ts
 │
 ├── strategies/
 │    ├── UpiPayment.ts
 │    ├── CardPayment.ts
 │    └── WalletPayment.ts
 │
 ├── validators/
 │    └── paymentValidator.ts
 │
 └── utils/
      └── paymentErrorHandler.ts
```

Each module has one clear responsibility.

For example:

- Component: displays payment UI.
- Hook: manages payment-related React state.
- Validator: validates payment details.
- Service: coordinates payment business logic.
- Repository: communicates with backend APIs.
- Strategy: implements payment-method-specific behavior.

This is SRP.

## **B. DRY – Don't Repeat Yourself**

Instead of implementing payment validation in 50 components, create one shared validator.

```typescript
// validators/paymentValidator.ts

export function validatePayment(amount: number) {
  if (!Number.isFinite(amount) || amount <= 0) {
    throw new Error("Invalid payment amount");
  }

  if (amount > 100000) {
    throw new Error("Payment limit exceeded");
  }
}
```

All components use the same validation logic.

```typescript
validatePayment(amount);
```

Similarly, common error handling can be centralized.

```typescript
// utils/paymentErrorHandler.ts

export function handlePaymentError(error: unknown): string {
  if (error instanceof Error) {
    return error.message;
  }

  return "Something went wrong. Please try again.";
}
```

This is DRY.

## **C. DIP – Dependency Inversion Principle**

I would avoid directly calling APIs from React components or business logic.

First, define a repository contract.

```typescript
// repositories/PaymentRepository.ts

interface PaymentRepository {
  processPayment(data: PaymentRequest): Promise<PaymentResult>;
}
```

Then implement it using Axios or Fetch.

```typescript
// repositories/ApiPaymentRepository.ts

class ApiPaymentRepository implements PaymentRepository {
  async processPayment(data: PaymentRequest) {
    const response = await fetch("/api/payments", {
      method: "POST",
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify(data)
    });

    if (!response.ok) {
      throw new Error("Payment API failed");
    }

    return response.json();
  }
}
```

Now the payment service depends on the interface rather than a specific API implementation.

```typescript
class PaymentService {
  constructor(
    private repository: PaymentRepository
  ) {}

  async process(data: PaymentRequest) {
    validatePayment(data.amount);

    return this.repository.processPayment(data);
  }
}
```

I can inject a real API repository in production and a mock repository in unit tests.

This is DIP.

## **D. OCP – Open/Closed Principle**

Suppose the banking application currently supports:

- UPI
- Credit Card
- Net Banking

Tomorrow, the business introduces Wallet payments.

Instead of modifying existing payment-processing logic, I would use the Strategy Pattern.

```typescript
interface PaymentStrategy {
  execute(amount: number): Promise<void>;
}
```

Individual implementations:

```typescript
class UpiStrategy implements PaymentStrategy {
  async execute(amount: number) {
    // UPI-specific processing
  }
}

class CardStrategy implements PaymentStrategy {
  async execute(amount: number) {
    // Card-specific processing
  }
}

class WalletStrategy implements PaymentStrategy {
  async execute(amount: number) {
    // Wallet-specific processing
  }
}
```

Register the strategies:

```typescript
const strategies: Record<string, PaymentStrategy> = {
  UPI: new UpiStrategy(),
  CARD: new CardStrategy(),
  WALLET: new WalletStrategy()
};
```

Now a new payment method can be introduced by adding a new strategy and registering it, without rewriting the payment service.

This is OCP.

# **4. How would React components consume this architecture?**

Create a reusable custom hook.

```typescript
function usePayment(paymentService: PaymentService) {
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const makePayment = async (data: PaymentRequest) => {
    setLoading(true);
    setError("");

    try {
      return await paymentService.process(data);
    } catch (err) {
      setError(handlePaymentError(err));
      throw err;
    } finally {
      setLoading(false);
    }
  };

  return { makePayment, loading, error };
}
```

Now different components can reuse the same payment workflow.

```typescript
function QuickPayment() {
  const { makePayment, loading, error } =
    usePayment(paymentService);

  return (
    <div>
      <button
        disabled={loading}
        onClick={() =>
          makePayment({
            amount: 500,
            paymentMethod: "UPI"
          })
        }
      >
        {loading ? "Processing..." : "Pay Now"}
      </button>

      {error && <p>{error}</p>}
    </div>
  );
}
```

`ScheduledPayment`, `QuickPayment` and `PaymentForm` can all use the same hook.

In production, I would provide `paymentService` through Context or a composition root rather than constructing it separately inside every component. I would also handle duplicate submissions, cancellation where appropriate, API timeouts, and payment idempotency.

# **5. Final mapping: Which principle solves what?**

| Principle | My implementation                                     | Benefit                        |
| --------- | ----------------------------------------------------- | ------------------------------ |
| SRP       | Separate components, hooks, services and repositories | Clear responsibilities         |
| DRY       | Shared validation and error handling                  | No duplicated business rules   |
| DIP       | Repository interface and dependency injection         | Loose coupling and testability |
| OCP       | Strategy Pattern                                      | Easy to extend payment methods |

# **6. Senior React Developer – Interview answer**

If I have a banking dashboard with 50 React components independently implementing payment validation, API calls and error handling, I would first identify the duplicated responsibilities and redesign the architecture into separate layers.

I would apply SRP by separating UI components, custom hooks, validation utilities, payment services and API repositories.

I would apply DRY by centralizing common payment validation, error handling and reusable business logic so all components follow consistent rules.

For DIP, I would introduce repository interfaces and dependency injection. Instead of components directly depending on Axios or Fetch, they would depend on an abstraction. This also makes unit testing easier because I can inject mock implementations.

For OCP, I would use the Strategy Pattern for different payment methods such as UPI, Credit Card, Net Banking and Wallet. Adding a new payment method would require a new strategy implementation rather than modifying existing payment-processing logic.

Finally, all 50 components would consume the shared payment functionality through reusable hooks or application services.

This approach reduces code duplication, improves testability, maintains consistency and makes the banking application easier to extend.

**One important senior-level point:** I would not immediately refactor all 50 components in one release. I would first build the shared architecture, migrate one payment flow, add regression tests, validate the behavior and then migrate the remaining components incrementally. Payment processing also needs server-side validation and idempotency; frontend validation alone is never sufficient.
