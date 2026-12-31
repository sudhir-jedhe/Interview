# **React Error Handling Architecture**

**Topics:** Error Boundaries, try/catch, API Error Handling, Global Error Handling, Suspense, Fallback UI, Logging, Monitoring, and Production Error Recovery.

Error handling is a critical part of enterprise React applications. A production application should not crash completely because one API fails, one component throws an exception, or one background operation times out.

Consider a banking application with these modules:

- Customer dashboard
- Account balances
- Transaction history
- Fund transfers
- Investment portfolio
- KYC documents
- Notifications

Suppose the transaction API fails while the account balance API succeeds. Ideally, the customer should still be able to view the dashboard and account balance.

This is the goal of a good error-handling architecture: **contain failures, provide meaningful feedback, recover safely, and make failures observable.**

## **1. Types of errors in React applications**

First, understand where errors can occur.

| Error category          | Example                           | Recommended handling              |
| ----------------------- | --------------------------------- | --------------------------------- |
| Rendering error         | Component throws during rendering | Error Boundary                    |
| Event-handler error     | Exception inside button click     | try/catch                         |
| API error               | Backend returns HTTP 500          | API error handling                |
| Network error           | Internet disconnected             | Network fallback                  |
| Validation error        | Invalid customer input            | Form validation                   |
| Async error             | Rejected Promise                  | Promise catch / try/catch         |
| Resource loading error  | Lazy-loaded component fails       | Error Boundary and retry strategy |
| Unexpected global error | Unhandled JavaScript exception    | Global monitoring                 |
| Unhandled rejection     | Promise rejection without handler | Global rejection monitoring       |
| Business error          | Insufficient account balance      | Business error handling           |

An important distinction:

- Error Boundaries handle errors during React rendering and certain React-managed lifecycle operations.
- They do not automatically catch errors from event handlers, ordinary asynchronous callbacks, or arbitrary Promise rejections.

## **2. Error Boundaries**

An Error Boundary is a React component that catches errors in its descendant component tree and displays fallback UI instead of allowing the affected tree to crash.

### **Real-world scenario**

Consider this component:

```js
function TransactionHistory() {
  throw new Error("Unable to load transactions");

  return <div>Transaction History</div>;
}
```

Without an Error Boundary, this rendering failure can affect the surrounding React tree.

### **Creating an Error Boundary**

React's built-in Error Boundary mechanism currently uses class components.

```js
import React from "react";

class ErrorBoundary extends React.Component {
  constructor(props) {
    super(props);

    this.state = {
      hasError: false
    };
  }

  static getDerivedStateFromError(error) {
    return {
      hasError: true
    };
  }

  componentDidCatch(error, errorInfo) {
    console.error("React Error:", error);

    console.error(
      "Component Stack:",
      errorInfo.componentStack
    );
  }

  render() {
    if (this.state.hasError) {
      return (
        <div>
          <h2>Something went wrong.</h2>
          <p>Please try again later.</p>
        </div>
      );
    }

    return this.props.children;
  }
}

export default ErrorBoundary;
```

### **Using the Error Boundary**

```jsx
function App() {
  return (
    <div>
      <h1>Banking Dashboard</h1>

      <ErrorBoundary>
        <TransactionHistory />
      </ErrorBoundary>

      <AccountBalance />
    </div>
  );
}
```

If `TransactionHistory` throws during rendering, its boundary displays fallback UI while the rest of the application can continue rendering.

### **Important Error Boundary methods**

| Method                       | Purpose                                               |
| ---------------------------- | ----------------------------------------------------- |
| `getDerivedStateFromError()` | Updates state to display fallback UI                  |
| `componentDidCatch()`        | Receives error information for logging and monitoring |
| `render()`                   | Displays children or fallback UI                      |

### **Why do we need both methods?**

`getDerivedStateFromError()` is used to update state during the render process.

`componentDidCatch()` is used for side effects such as reporting the error to a monitoring service.

Do not perform logging or other side effects inside `getDerivedStateFromError()`.

## **3. What errors do Error Boundaries NOT catch?**

This is a very common senior React interview question.

Error Boundaries generally do not catch:

1. Errors inside event handlers.
2. Errors inside `setTimeout` or `setInterval` callbacks.
3. Errors from ordinary asynchronous Promise callbacks.
4. Errors during server-side rendering.
5. Errors thrown by the Error Boundary itself.

### **Example: Event-handler error**

```jsx
function PaymentButton() {
  function handlePayment() {
    throw new Error("Payment failed");
  }

  return (
    <button onClick={handlePayment}>
      Pay Now
    </button>
  );
}
```

An Error Boundary surrounding `PaymentButton` will not catch this event-handler error.

Use try/catch:

```jsx
function PaymentButton() {
  function handlePayment() {
    try {
      throw new Error("Payment failed");
    } catch (error) {
      console.error(error);
    }
  }

  return (
    <button onClick={handlePayment}>
      Pay Now
    </button>
  );
}
```

### **Example: Async error**

```js
async function loadAccount() {
  throw new Error("Account API failed");
}

async function handleClick() {
  try {
    await loadAccount();
  } catch (error) {
    console.error("Unable to load account:", error);
  }
}
```

**Interview takeaway:** Error Boundaries handle React rendering failures; try/catch handles errors in imperative code and asynchronous operations.

## **4. Error Boundary at different application levels**

In enterprise applications, a single global Error Boundary is not always sufficient.

Suppose the investment portfolio crashes. We may want to show an error only in the investment section instead of replacing the entire dashboard.

A good strategy is to use multiple boundaries.

### **Recommended architecture**

```jsx
function App() {
  return (
    <ErrorBoundary>
      <AppLayout>
        <ErrorBoundary>
          <Dashboard />
        </ErrorBoundary>

        <ErrorBoundary>
          <InvestmentPortfolio />
        </ErrorBoundary>

        <ErrorBoundary>
          <TransactionHistory />
        </ErrorBoundary>
      </AppLayout>
    </ErrorBoundary>
  );
}
```

### **Error Boundary levels**

| Level             | Responsibility                                | Fallback                    |
| ----------------- | --------------------------------------------- | --------------------------- |
| Application level | Unexpected application-wide rendering failure | Full-page recovery screen   |
| Page level        | Failure in a particular route                 | Page-level error screen     |
| Feature level     | Failure in a dashboard section                | Section-level error message |
| Component level   | Failure in an isolated widget                 | Small component fallback    |

### **When should we use multiple boundaries?**

Consider this banking dashboard:

**Customer dashboard**

**Account Balance**

Available

