### **Solution 2: Parallel API calls**

If independent APIs are required, use `Promise.allSettled()` so one failed widget doesn't prevent other widgets from displaying.

```javascript
import { useEffect, useState } from "react";

function Dashboard() {
  const [dashboardData, setDashboardData] = useState({});
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function fetchDashboard() {
      const endpoints = [
        "portfolio",
        "investments",
        "transactions",
        "insurance"
      ];

      try {
        const results = await Promise.allSettled(
          endpoints.map(async (endpoint) => {
            const response = await fetch(
              `/api/${endpoint}`,
              { signal: controller.signal }
            );

            if (!response.ok) {
              throw new Error(`${endpoint} API failed`);
            }

            return response.json();
          })
        );

        if (controller.signal.aborted) return;

        const result = {};

        endpoints.forEach((endpoint, index) => {
          const item = results[index];

          result[endpoint] =
            item.status === "fulfilled"
              ? item.value
              : null;
        });

        setDashboardData(result);

      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    fetchDashboard();

    return () => controller.abort();

  }, []);

  if (loading) return <p>Loading dashboard...</p>;

  return (
    <div>
      {dashboardData.portfolio && (
        <PortfolioWidget data={dashboardData.portfolio} />
      )}

      {dashboardData.investments && (
        <InvestmentWidget data={dashboardData.investments} />
      )}

      {dashboardData.transactions && (
        <TransactionWidget data={dashboardData.transactions} />
      )}

      {dashboardData.insurance && (
        <InsuranceWidget data={dashboardData.insurance} />
      )}
    </div>
  );
}
```

