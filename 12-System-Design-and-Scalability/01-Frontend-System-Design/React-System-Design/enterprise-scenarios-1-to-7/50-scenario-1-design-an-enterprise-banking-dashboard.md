# **Scenario 1: Design an Enterprise Banking Dashboard**

High-priority interview scenario

[FinSight — Investment Dashboard & Portfolio Management UI Design by Trakshym LLP on Dribbble](https://images.openai.com/static-rsc-4/LR-XEsC1kV34RbkBUZEHYmCE8hqaG8b0cJXpYLwkAnMEfoq-X0CEufjBeTe2m-dS_ZCYZ7y4ibOjjqJiG0dC_BObqilVLaHkS30ch-q8_Itf2HAgxxDaogbNV1cb3s2XMXzJNFgDVB4yZZCdkHo03R_4ZF_BRWavnGcZAZK99Ro?purpose=inline)

[dribbble.com](https://dribbble.com/shots/27344116-FinSight-Investment-Dashboard-Portfolio-Management-UI-Design?utm_source=chatgpt.com)

## **1.1 Business requirements**

Imagine you are designing a banking dashboard used by customers to manage their finances.

The application should support:

- Customer profile.
- Account balances.
- Portfolio summary.
- Investment details.
- Transaction history.
- Fund transfers.
- Insurance information.
- Financial planning.
- Notifications.

### **Functional requirements**

| Feature       | Description                    |
| ------------- | ------------------------------ |
| Dashboard     | Show financial overview        |
| Accounts      | Display account balances       |
| Portfolio     | Show investment allocation     |
| Transactions  | Search and filter transactions |
| Transfers     | Initiate money transfers       |
| Reports       | Generate financial reports     |
| Notifications | Show account activities        |

### **Non-functional requirements**

- Secure access to financial information.
- Responsive design.
- Fast initial page load.
- High availability.
- Accessible UI.
- Consistent user experience.
- Reliable transaction workflows.

## **1.2 High-level architecture**

**React Banking Application**

Dashboard · Accounts · Portfolio · Transactions · Transfers

**Frontend Application Layer**

Router · Components · Hooks · State · API client

**BFF / API Gateway**

Authentication · Aggregation · Routing · Rate limiting

Customer Service

Account Service

Investment Service

Transaction Service

## **1.3 React folder structure**

```text
src/
├── app/
│   ├── App.jsx
│   ├── router.jsx
│   ├── providers/
│   └── store/
│
├── features/
│   ├── dashboard/
│   ├── accounts/
│   ├── portfolio/
│   ├── transactions/
│   ├── transfers/
│   ├── insurance/
│   └── notifications/
│
├── shared/
│   ├── components/
│   ├── hooks/
│   ├── layouts/
│   └── utilities/
│
├── services/
│   ├── apiClient.js
│   └── authService.js
│
└── styles/
```

## **1.4 Component architecture**

```text
BankingApplication
│
├── AuthenticationProvider
│
├── DashboardLayout
│   ├── Header
│   ├── Sidebar
│   ├── NotificationPanel
│   │
│   └── DashboardPage
│       ├── AccountSummary
│       ├── PortfolioSummary
│       ├── InvestmentChart
│       ├── RecentTransactions
│       └── FinancialInsights
│
└── GlobalErrorBoundary
```

## **1.5 API integration**

A dashboard may need multiple API responses.

```js
async function getDashboardData(signal) {
  const response = await fetch("/api/dashboard", { signal });

  if (!response.ok) {
    throw new Error("Dashboard request failed");
  }

  return response.json();
}
```

Alternatively, use a BFF endpoint to aggregate account, portfolio, and transaction summaries.

For independent data sections, consider separate queries so that failure in one section does not necessarily prevent other sections from rendering.

### **State management**

| State               | Recommended approach       |
| ------------------- | -------------------------- |
| Login/session       | Authentication provider    |
| Portfolio data      | TanStack Query / RTK Query |
| Selected account    | Shared client state        |
| Transaction filters | URL search params          |
| Modal visibility    | Local `useState`           |
| Theme               | Context or global state    |

## **1.6 Performance optimization**

- Lazy-load routes.
- Use server-side pagination for transactions.
- Virtualize large tables.
- Cache appropriate API responses.
- Avoid unnecessary React re-renders.
- Optimize charts and expensive calculations.
- Measure Core Web Vitals.

## **1.7 Security considerations**

For banking applications:

- Use secure authentication and session handling.
- Enforce authorization on the backend.
- Validate account ownership for every sensitive operation.
- Protect cookie-authenticated requests against CSRF.
- Prevent XSS.
- Avoid exposing sensitive data in logs.
- Require step-up authentication for high-risk actions when appropriate.
- Use server-side transaction limits and validation.

**Important:** A React button being disabled does not prevent an unauthorized transaction. The backend must enforce every financial permission and business rule.

## **1.8 Interview question**

**Q: How would you design a banking dashboard that displays account balance, portfolio, and recent transactions?**

**Answer:** I would use a feature-based React architecture. Each domain would have its own components, hooks, and API services. I would use a BFF to aggregate dashboard information where that reduces network complexity. Server-state libraries would handle caching and refetching. For transactions, I would use server-side pagination and virtualization if needed. Security would be enforced by backend authorization, secure session handling, and appropriate protection for financial operations.

