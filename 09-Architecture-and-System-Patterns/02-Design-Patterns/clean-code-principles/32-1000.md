# **1000**

Total customers

Both components reuse the same layout while supplying different content.

### **Advanced React example: Composition with children and slots**

```js
function DashboardLayout({ sidebar, header, children }) {
  return (
    <div className="dashboard-layout">
      <aside>{sidebar}</aside>

      <main>
        <header>{header}</header>

        <section>{children}</section>
      </main>
    </div>
  );
}
```

Usage:

```js
function Dashboard() {
  return (
    <DashboardLayout sidebar={<Sidebar />} header={<Header />}>
      <RevenueCard />
      <CustomerCard />
      <TransactionCard />
    </DashboardLayout>
  );
}
```

This allows the layout to remain independent of the specific dashboard content.

### **Composition vs Inheritance**

| Composition                                | Inheritance                              |
| ------------------------------------------ | ---------------------------------------- |
| Combines smaller components or functions   | Extends behavior from a parent class     |
| Flexible                                   | Can create rigid hierarchies             |
| Reduces parent-child coupling              | Introduces inheritance dependency        |
| Encouraged in React                        | Less commonly needed in React components |
| Uses props, children, hooks, and functions | Uses `extends` and overriding            |

**Senior-level point:** Composition is preferred, not mandatory. Inheritance still has legitimate uses in JavaScript class-based domain models and framework APIs. The goal is to avoid inheritance where composition provides a simpler design.
