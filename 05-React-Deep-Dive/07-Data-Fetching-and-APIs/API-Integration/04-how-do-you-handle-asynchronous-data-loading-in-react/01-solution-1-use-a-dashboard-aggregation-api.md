# Solution 1: Use a dashboard aggregation API

### **Solution 1: Use a dashboard aggregation API**

Instead of calling 100 individual endpoints, ask the backend to provide a consolidated dashboard response.

```javascript
function Dashboard() {
  const {
    data,
    loading,
    error
  } = useFetch("/api/dashboard/summary");

  if (loading) return <p>Loading dashboard...</p>;
  if (error) return <p>{error.message}</p>;

  return (
    <div>
      <PortfolioWidget data={data.portfolio} />

      <InvestmentWidget data={data.investments} />

      <TransactionWidget data={data.transactions} />

      <InsuranceWidget data={data.insurance} />
    </div>
  );
}
```

The backend can aggregate data from multiple services and return a single response.

