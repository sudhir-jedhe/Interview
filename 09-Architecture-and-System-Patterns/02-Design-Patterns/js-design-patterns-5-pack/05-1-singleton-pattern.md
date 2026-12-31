# **1. Singleton Pattern**

## **What is the Singleton Pattern?**

The Singleton Pattern ensures that a class or module provides a single shared instance within a defined application context.

Instead of creating multiple independent instances, different parts of the application access the same instance.

### **Real-world scenario**

Imagine an enterprise banking application.

You need a centralized configuration service containing:

- API base URL.
- Application environment.
- Feature flags.
- Common application settings.

You don't want every component to create its own configuration instance.

### **Example 1: Singleton using a JavaScript class**

```js
class AppConfig {
  static instance;

  constructor() {
    if (AppConfig.instance) {
      return AppConfig.instance;
    }

    this.apiUrl = "https://api.example.com";
    this.environment = "production";

    AppConfig.instance = this;
  }

  getConfig() {
    return {
      apiUrl: this.apiUrl,
      environment: this.environment
    };
  }
}

const config1 = new AppConfig();
const config2 = new AppConfig();

console.log(config1 === config2);
// true
```

### **How does it work?**

1. The first `new AppConfig()` creates an instance.
2. The constructor stores that instance in `AppConfig.instance`.
3. The next constructor call checks whether an instance already exists.
4. If it exists, the same instance is returned.

### **Example 2: Singleton using ES Modules**

In modern JavaScript applications, an ES Module can naturally provide shared module-level state.

`logger.js`

```js
class Logger {
  log(message) {
    console.log(`[LOG]: ${message}`);
  }
}

const logger = new Logger();

export default logger;
```

`ComponentA.jsx`

```js
import logger from "./logger.js";

function ComponentA() {
  logger.log("Component A loaded");

  return <h2>Component A</h2>;
}

export default ComponentA;
```

`ComponentB.jsx`

```js
import logger from "./logger.js";

function ComponentB() {
  logger.log("Component B loaded");

  return <h2>Component B</h2>;
}

export default ComponentB;
```

Both components import the same module instance within the same module graph and JavaScript realm.

### **React practical example: Shared API client**

```js
// apiClient.js

class ApiClient {
  constructor() {
    this.baseURL = "https://api.example.com";
  }

  async get(endpoint) {
    const response = await fetch(
      `${this.baseURL}${endpoint}`
    );

    if (!response.ok) {
      throw new Error("API request failed");
    }

    return response.json();
  }
}

const apiClient = new ApiClient();

export default apiClient;
```

```jsx
// UserList.jsx

import { useEffect, useState } from "react";
import apiClient from "./apiClient.js";

function UserList() {
  const [users, setUsers] = useState([]);

  useEffect(() => {
    let active = true;

    apiClient
      .get("/users")
      .then(data => {
        if (active) {
          setUsers(data);
        }
      })
      .catch(error => console.error(error));

    return () => {
      active = false;
    };
  }, []);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}

export default UserList;
```

### **Advantages and disadvantages**

| Advantages                     | Disadvantages                                 |
| ------------------------------ | --------------------------------------------- |
| Centralized shared instance    | Can introduce global coupling                 |
| Avoids repeated initialization | Shared mutable state can cause bugs           |
| Useful for common services     | Can make unit testing difficult               |
| Easy access across modules     | Can complicate multiple application instances |

**Senior-level interview point:** A module-level singleton is shared within its module graph, not necessarily across browser tabs, workers, server requests, or separate JavaScript runtimes.

In server-side rendering, be careful with singleton objects containing user-specific data. They can accidentally share information between requests.

