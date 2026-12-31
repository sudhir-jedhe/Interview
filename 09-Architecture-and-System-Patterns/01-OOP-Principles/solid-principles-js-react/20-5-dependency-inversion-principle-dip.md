# **5. Dependency Inversion Principle (DIP)**

## **What is DIP?**

The Dependency Inversion Principle states:

> High-level modules should not depend on low-level modules. Both should depend on abstractions.

In simple words, business logic should not be tightly coupled to specific implementation details such as a particular API client, database, or payment provider.

### **Real-world scenario**

Imagine a wealth management application.

You have a portfolio service that calculates investment performance.

It currently gets data from a REST API.

Later, the company wants to retrieve data from:

- REST API.
- GraphQL API.
- Mock service for testing.
- Local cached service.

If the portfolio calculation logic directly depends on one API implementation, changing the data source becomes difficult.

### **Example 1: Without DIP**

```js
class RestApiService {
  getPortfolio() {
    return fetch("/api/portfolio")
      .then(response => response.json());
  }
}

class PortfolioService {
  constructor() {
    this.api = new RestApiService();
  }

  async calculatePortfolioValue() {
    const portfolio = await this.api.getPortfolio();

    return portfolio.reduce(
      (total, investment) => total + investment.value,
      0
    );
  }
}
```

Problems:

- `PortfolioService` directly creates `RestApiService`.
- Testing requires dealing with the real implementation or replacing internals.
- Switching to GraphQL requires modifying the high-level service.
- Business logic and infrastructure are tightly coupled.

### **Example 2: With DIP**

Define the expected contract and inject its implementation.

```ts
interface PortfolioRepository {
  getPortfolio(): Promise<{
    value: number;
  }[]>;
}
```

REST implementation:

```ts
class RestPortfolioRepository implements PortfolioRepository {
  async getPortfolio() {
    const response = await fetch("/api/portfolio");

    if (!response.ok) {
      throw new Error("Failed to fetch portfolio");
    }

    return response.json();
  }
}
```

High-level business service:

```js
class PortfolioService {
  constructor(
    private repository: PortfolioRepository
  ) {}

  async calculatePortfolioValue() {
    const portfolio = await this.repository.getPortfolio();

    return portfolio.reduce(
      (total, investment) => total + investment.value,
      0
    );
  }
}
```

Composition:

```js
const repository = new RestPortfolioRepository();

const portfolioService = new PortfolioService(repository);

const total = await portfolioService.calculatePortfolioValue();

console.log(total);
```

Now the business service depends on the repository contract rather than the REST implementation.

### **React practical example: Injecting a repository**

```ts
interface PortfolioRepository {
  getPortfolio(): Promise<{ id: number; value: number }[]>;
}

function PortfolioDashboard({
  repository
}: {
  repository: PortfolioRepository;
}) {
  const [total, setTotal] = React.useState(0);

  React.useEffect(() => {
    let active = true;

    repository.getPortfolio().then(data => {
      const result = data.reduce(
        (sum, item) => sum + item.value,
        0
      );

      if (active) {
        setTotal(result);
      }
    });

    return () => {
      active = false;
    };
  }, [repository]);

  return <h2>Portfolio Value: ₹{total}</h2>;
}
```

The component depends on a repository contract.

It does not need to know whether the data comes from REST, GraphQL, or a mock implementation.

### **Testing with a mock repository**

```js
const mockRepository: PortfolioRepository = {
  async getPortfolio() {
    return [
      { id: 1, value: 10000 },
      { id: 2, value: 20000 }
    ];
  }
};
```

```jsx
<PortfolioDashboard repository={mockRepository} />
```

This makes the component easier to test without making an actual API request.

**Senior-level point:** Dependency Injection is a technique for supplying dependencies. Dependency Inversion is the architectural principle that determines the direction of dependency. They are related, but they are not the same thing.

