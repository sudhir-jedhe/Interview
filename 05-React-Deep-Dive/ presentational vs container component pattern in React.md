***presentational vs container component pattern in React.md***

**The presentational vs container component pattern** (also known as "dumb vs smart components") splits components into two roles: presentational components decide how things look and receive everything via props, while container components decide how things work — they fetch data, hold state, and pass props down. Dan Abramov, who popularized the pattern in 2015, updated his original article in 2019 to say he no longer recommends splitting components this way: hooks (especially custom hooks) cover the same separation of concerns without forcing you to introduce a wrapper component. The vocabulary is still useful for talking about responsibilities, but in modern React the "container" layer is usually a custom hook.

**Presentational vs container component pattern in React**
A note on relevance
This pattern was widely used in the class-component era (2015–2018) and is still common in older codebases — particularly Redux apps that lean on connect. Since hooks landed in React 16.8 (2019), the standard way to encapsulate data-fetching and stateful logic is a custom hook, not a wrapper component. Dan Abramov, who introduced and popularized the pattern, edited his original article to recommend hooks instead.

It is still worth knowing the pattern: the underlying idea — separating "how it looks" from "how it works" — is sound, and a lot of code in the wild is structured this way.

**Presentational components**
Presentational components are concerned with the UI. They receive data and callbacks exclusively via props and rarely own state beyond local UI state (e.g. whether a dropdown is open, whether a tooltip is visible, the current value of an uncontrolled input). They are written as function components.

**Characteristics**
Focus on how things look
Receive data and callbacks via props
Rarely own state beyond local UI state
Written as function components
Do not subscribe directly to external stores (Redux, Zustand, etc.) — they receive the data they need via props
Example

```js
const Button = ({ onClick, label }) => (
  <button onClick={onClick}>{label}</button>
);
```

Container components
Container components are concerned with how things work. They fetch data, manage state, and pass that data down to presentational components as props.

Characteristics
Focus on how things work
Manage state and business logic
Fetch data and handle user interactions
Pass data and callbacks to presentational components
May subscribe to a store (Redux, Zustand, etc.) or call a data-fetching library
Class container example (legacy)
The original 2015 form looked like this — a class component, often connected to a Redux store, that wrapped a presentational component:

```js
import React, { Component } from "react";
import { connect } from "react-redux";
import { fetchData } from "./actions";
import Button from "./Button";

class ButtonContainer extends Component {
  componentDidMount() {
    this.props.fetchData();
  }

  handleClick = () => {
    // Handle button click
  };

  render() {
    return <Button onClick={this.handleClick} label="Click me" />;
  }
}

const mapDispatchToProps = {
  fetchData,
};

export default connect(null, mapDispatchToProps)(ButtonContainer);
```

Modern equivalent with a custom hook
In modern React, the same separation is expressed by extracting the logic into a custom hook and keeping a single function component. The presentational component (Button) does not change

```js
import { useEffect, useCallback } from "react";
import { useDispatch } from "react-redux";
import { fetchData } from "./actions";
import Button from "./Button";

function useButtonContainer() {
  const dispatch = useDispatch();

  useEffect(() => {
    dispatch(fetchData());
  }, [dispatch]);

  const handleClick = useCallback(() => {
    // Handle button click
  }, []);

  return { handleClick };
}

export default function ButtonContainer() {
  const { handleClick } = useButtonContainer();
  return <Button onClick={handleClick} label="Click me" />;
}
```

The custom hook is the "container" — it owns the data and behavior. The component that calls it is just a thin glue layer, and the presentational Button stays pure.

**Benefits**
**Separation of concerns:** By separating the UI from the logic, the codebase becomes more modular and easier to maintain.
**Reusability**: Presentational components can be reused across different parts of the application since they are not tied to specific logic.
**Testability**: Presentational components are easy to test because they are pure functions of their props; custom hooks can be tested in isolation with @testing-library/react's renderHook.

The **Presentational vs. Container component pattern** (often referred to as "Smart vs. Dumb" components) is a classic React architectural pattern that separates a component's **business logic and state management** from its **visual rendering UI**.

---

### 1. Container Components ("Smart" Components)

Container components are concerned with **how things work**.

- **Responsibilities:** Fetching data, managing complex application state, running side effects (like API calls or subscriptions), and defining event handler functions.
- **UI Markup:** They rarely render any direct DOM elements or styling themselves. Instead, they wrap and pass data down to presentational components.
- **Statefulness:** Almost always stateful.

---

### 2. Presentational Components ("Dumb" Components)

Presentational components are concerned with **how things look**.

- **Responsibilities:** Receiving data and callback functions exclusively via `props` and rendering the visual UI markup.
- **Reusability:** Because they don't contain business logic or fetch data directly, they are highly reusable and easy to test across different parts of an application.
- **Statefulness:** Usually stateless (or containing only purely local UI state, like whether a dropdown menu is open).

---

### Example: User List Implementation

#### The Container Component (Logic & Data)

```jsx
import { useState, useEffect } from "react";
import UserListUI from "./UserListUI";

// Container: Manages data fetching and state
export default function UserListContainer() {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch("https://jsonplaceholder.typicode.com/users")
      .then((res) => res.json())
      .then((data) => {
        setUsers(data);
        setLoading(false);
      });
  }, []);

  // Passes data down to the presentational component
  return <UserListUI users={users} loading={loading} />;
}
```

#### The Presentational Component (UI Only)

```jsx
// Presentational: Only cares about rendering what it receives via props
export default function UserListUI({ users, loading }) {
  if (loading) return <p>Loading users...</p>;

  return (
    <ul className="user-list">
      {users.map((user) => (
        <li key={user.id}>
          <strong>{user.name}</strong> ({user.email})
        </li>
      ))}
    </ul>
  );
}
```

---

### Comparison at a Glance

| Feature                     | Container Components                      | Presentational Components                    |
| --------------------------- | ----------------------------------------- | -------------------------------------------- |
| **Primary Focus**           | How things work (Logic, Data, State).     | How things look (UI, Styling, Structure).    |
| **Data Source**             | Fetches data, connects to stores/APIs.    | Receives data via `props`.                   |
| **Reusability**             | Low (usually tied to specific app logic). | High (can be reused across the application). |
| **Awareness of Redux/APIs** | Yes.                                      | No (completely decoupled).                   |

---

### Modern React Context (Hooks Era)

While this pattern originated in the early days of React (especially popular when managing Redux codebases), the rise of **React Hooks** has shifted how developers approach it:

- Instead of creating wrapper container components just to fetch data or manage state, modern React often abstracts that logic into **Custom Hooks** (e.g., `useUsers()`).
- You can then use those custom hooks directly inside your functional components, blending logic and UI more cleanly without needing deep wrapper hierarchies, though the core philosophy of separating logic from markup remains a best practice.

Your explanation is correct. For a **Senior React Developer interview**, the important point is understanding when to use this pattern, how it evolved with Hooks, and how to apply it in a real-world application.

# **1. What is the Presentational vs Container Component pattern?**

It separates a component's responsibilities into two areas:

- **Container component:** Handles data, state, API calls, and business logic.
- **Presentational component:** Handles UI rendering and receives data through props.

Think of an e-commerce application:

- Container: Fetches products, handles filtering, pagination, and sorting.
- Presentational: Displays product cards, product names, prices, and images.

**Component architecture**

**Container Component**

API calls · State · Business logic

Pass data and callbacks through props

**Presentational Component**

UI · Styling · Rendering

# **2. Real-world example: Product listing page**

Imagine you are developing a banking application that displays customer accounts.

The container handles:

- Fetching account information.
- Loading and error states.
- Business logic.
- Account selection.

The presentational component handles:

- Displaying account details.
- Rendering the account list.
- Handling clicks through callback props.

### **Step 1: Presentational component**

`AccountList.jsx`

```javascript
export default function AccountList({
  accounts,
  loading,
  error,
  onAccountSelect
}) {
  if (loading) return <p>Loading accounts...</p>;

  if (error) return <p>{error}</p>;

  if (!accounts.length) {
    return <p>No accounts found.</p>;
  }

  return (
    <div>
      <h2>Customer Accounts</h2>

      {accounts.map(account => (
        <div key={account.id}>
          <span>{account.accountNumber}</span>

          <button
            onClick={() => onAccountSelect(account)}
          >
            View Details
          </button>
        </div>
      ))}
    </div>
  );
}
```

Notice:

- No API calls.
- No external store dependency.
- No business logic.
- All required data comes through props.

### **Step 2: Container component**

`AccountContainer.jsx`

```javascript
import { useEffect, useState } from "react";
import AccountList from "./AccountList";

export default function AccountContainer() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchAccounts() {
      try {
        const response = await fetch("/api/accounts", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch accounts");
        }

        const data = await response.json();
        setAccounts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchAccounts();

    return () => controller.abort();
  }, []);

  const handleAccountSelect = (account) => {
    console.log("Selected account:", account);
  };

  return (
    <AccountList
      accounts={accounts}
      loading={loading}
      error={error}
      onAccountSelect={handleAccountSelect}
    />
  );
}
```

**What is happening?**

The container manages the application logic and passes the required information to the presentational component.

# **3. How has this pattern changed with React Hooks?**

Earlier, developers commonly created separate container classes.

Modern React allows us to extract reusable business logic into custom hooks.

For example:

`useAccounts.js`

```javascript
import { useEffect, useState } from "react";

export function useAccounts() {
  const [accounts, setAccounts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function fetchAccounts() {
      try {
        const response = await fetch("/api/accounts", {
          signal: controller.signal
        });

        if (!response.ok) {
          throw new Error("Failed to fetch accounts");
        }

        const data = await response.json();
        setAccounts(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError(err.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchAccounts();

    return () => controller.abort();
  }, []);

  return { accounts, loading, error };
}
```

Now the UI component can use the custom hook:

```javascript
import { useAccounts } from "./useAccounts";

export default function AccountPage() {
  const { accounts, loading, error } = useAccounts();

  if (loading) return <p>Loading...</p>;
  if (error) return <p>{error}</p>;

  return (
    <div>
      {accounts.map(account => (
        <p key={account.id}>
          {account.accountNumber}
        </p>
      ))}
    </div>
  );
}
```

The custom hook contains reusable stateful logic, while the component focuses on rendering.

**Important:** A custom hook does not replace a container component in every situation. It extracts logic; you can still use a separate container when it improves component composition or architecture.

# **4. Container vs Presentational vs Custom Hook**

| Feature             | Container                    | Presentational          | Custom Hook     |
| ------------------- | ---------------------------- | ----------------------- | --------------- |
| Main responsibility | Orchestration and logic      | UI rendering            | Reusable logic  |
| API calls           | Usually                      | No                      | Can             |
| State management    | Yes                          | Optional local UI state | Yes             |
| UI rendering        | Usually delegates            | Yes                     | No JSX required |
| Reusability         | Usually application-specific | High                    | High            |
| Example             | `AccountContainer`           | `AccountList`           | `useAccounts`   |

# **5. What are the advantages?**

1. **Separation of concerns:** UI and business logic are easier to understand independently.
2. **Reusability:** Presentational components can be reused in different pages.
3. **Testability:** UI can be tested with mock props without making API calls.
4. **Maintainability:** Changes to API logic don't necessarily affect UI components.
5. **Consistency:** Shared UI components can maintain a consistent design.

# **6. What are the disadvantages?**

This is an important senior-level interview discussion.

- Too many wrapper components can create unnecessary component hierarchy.
- Passing many props through multiple layers can cause prop drilling.
- Strictly separating every component can lead to unnecessary abstraction.
- Small components may become unnecessarily complicated if separated without a clear benefit.

**Modern solution:** Use custom hooks, Context, or state-management libraries where appropriate. Keep the architecture as simple as the feature requires.

# **7. When would you use this pattern in a real project?**

| Scenario              | Recommended approach                           |
| --------------------- | ---------------------------------------------- |
| Reusable button       | Presentational component                       |
| Reusable table        | Presentational component                       |
| Customer API fetching | Custom hook or container                       |
| Complex dashboard     | Feature-level container and UI components      |
| Shared business logic | Custom hook                                    |
| Redux-connected page  | Container or feature component using selectors |

# **8. Senior React interview questions**

**Interview practice**

8/8 answered

**1. Can a presentational component use useState?**

Yes. It can maintain local UI state, such as dropdown visibility or selected tabs. The distinction is about responsibility, not whether state exists.

**2. Can a container component render JSX?**

Yes. A container is still a React component. It can render layouts or delegate most UI to child components.

**3. Why did Hooks reduce the need for container components?**

Custom hooks allow stateful logic and side effects to be extracted and reused without introducing extra wrapper components.

**4. How do you avoid prop drilling in this architecture?**

Use composition, Context, or a state-management library when data needs to be shared across distant components.

**5. How would you test a presentational component?**

Render it with mock props and verify displayed content and callback behavior using React Testing Library.

**6. Can a presentational component connect directly to Redux?**

Technically yes, but doing so couples it to the store. If reusability and separation are priorities, pass the required data through props.

**7. Should every React component follow this pattern?**

No. Use it when separation provides a meaningful benefit. Avoid unnecessary abstraction for simple components.

**8. How would you reuse API logic across two different pages?**

Extract the shared behavior into a custom hook or service and let each page render its own UI.

Reset

## **Interview-ready summary**

"Presentational and container components separate UI rendering from business logic. Presentational components receive data and callbacks through props, while containers manage state, API calls, and application behavior. With modern React Hooks, we can extract reusable logic into custom hooks instead of creating unnecessary wrapper components. I use this approach when it improves reusability, testability, and maintainability."

**Senior-level tip:** Don't say that presentational components must always be stateless or that containers are obsolete. The important principle is separation of responsibilities, not rigid component rules.
