# **10. Dependency Injection (DI) in React**

Dependency Injection is a technique where an object or function receives its dependencies from outside rather than creating them internally.

It reduces tight coupling and makes code easier to test.

## **10.1 Without Dependency Injection**

```js
class EmployeeService {
  async getEmployees() {
    const response = await fetch("/api/employees");

    return response.json();
  }
}
```

The service directly depends on the global `fetch` API.

Testing it may require mocking global fetch or introducing other test-specific setup.

## **10.2 With Dependency Injection**

```text
class EmployeeService {
  constructor(httpClient) {
    this.httpClient = httpClient;
  }

  async getEmployees() {
    return this.httpClient.get("/api/employees");
  }
}
```

Now we can inject different HTTP implementations.

Production implementation:

```js
const httpClient = {
  async get(url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("API request failed");
    }

    return response.json();
  }
};

const employeeService = new EmployeeService(httpClient);
```

Test implementation:

```js
const mockHttpClient = {
  get: async () => [
    { id: 1, name: "John" },
    { id: 2, name: "David" }
  ]
};

const employeeService = new EmployeeService(
  mockHttpClient
);
```

Now tests do not need to make real API calls.

## **10.3 Dependency Injection with React Context**

React Context can provide dependencies to a component tree.

Create a service:

```js
export function createEmployeeService(httpClient) {
  return {
    async getEmployees() {
      return httpClient.get("/api/employees");
    }
  };
}
```

Create a dependency provider:

```jsx
import { createContext, useContext } from "react";

const ServicesContext = createContext(null);

export function ServicesProvider({
  services,
  children
}) {
  return (
    <ServicesContext.Provider value={services}>
      {children}
    </ServicesContext.Provider>
  );
}

export function useServices() {
  const services = useContext(ServicesContext);

  if (!services) {
    throw new Error("ServicesProvider is missing");
  }

  return services;
}
```

Configure the application:

```jsx
const httpClient = {
  async get(url) {
    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("Request failed");
    }

    return response.json();
  }
};

const services = {
  employees: createEmployeeService(httpClient)
};

function Root() {
  return (
    <ServicesProvider services={services}>
      <App />
    </ServicesProvider>
  );
}
```

Consume the dependency:

```js
function EmployeeList() {
  const { employees } = useServices();

  // Use employees service here.
  return <h2>Employee List</h2>;
}
```

The example shows service registration and access; a complete component would call the service in an effect or through a data-fetching layer.

## **10.4 Types of Dependency Injection**

| Type                         | Description                               |
| ---------------------------- | ----------------------------------------- |
| Constructor Injection        | Dependency passed through constructor     |
| Setter Injection             | Dependency provided through a setter      |
| Function/Parameter Injection | Dependency passed as function argument    |
| Context-Based Injection      | Dependency provided through React Context |

### **DI vs Dependency Inversion**

These are related but different concepts:

- **Dependency Injection:** A technique for supplying dependencies.
- **Dependency Inversion Principle:** An architectural principle that encourages high-level modules to depend on abstractions.

DI is one way to implement DIP.

### **Benefits of DI**

- Loose coupling.
- Easier unit testing.
- Mock implementations.
- Easier replacement of services.
- Better maintainability.
- Supports Clean Architecture.

**Senior interview answer:** I use dependency injection for services, API clients, repositories, and configuration. In React, Context can provide dependencies to components, while business services can receive their dependencies through constructors or function parameters.

