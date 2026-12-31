# **5. Dependency Injection (DI)**

## **What is Dependency Injection?**

Dependency Injection is a technique in which an object or function receives its dependencies from outside instead of creating those dependencies internally.

It reduces tight coupling and makes code easier to test and maintain.

### **Real-world scenario**

Imagine a React application that needs to communicate with a backend API.

A component directly creates its API client:

```js
function UserService() {
  const apiClient = new ApiClient();

  return apiClient.get("/users");
}
```

This creates tight coupling.

What happens if you want to:

- Use a mock API during testing?
- Change the API client?
- Switch between development and production services?
- Use a different implementation?

You need to modify the service itself.

Dependency Injection solves this problem.

### **Example 1: Without Dependency Injection**

```js
class EmailService {
  sendEmail(message) {
    console.log("Sending email:", message);
  }
}

class NotificationService {
  constructor() {
    this.emailService = new EmailService();
  }

  notify(message) {
    this.emailService.sendEmail(message);
  }
}

const notification = new NotificationService();

notification.notify("Your order is confirmed");
```

Here, `NotificationService` creates its own `EmailService`.

This introduces tight coupling.

### **Example 2: With Dependency Injection**

```js
class EmailService {
  sendEmail(message) {
    console.log("Sending email:", message);
  }
}

class NotificationService {
  constructor(emailService) {
    this.emailService = emailService;
  }

  notify(message) {
    this.emailService.sendEmail(message);
  }
}

const emailService = new EmailService();

const notification = new NotificationService(emailService);

notification.notify("Your order is confirmed");
```

Now `NotificationService` does not know how the email service is created.

It only knows that it receives an object with a `sendEmail()` method.

### **Dependency Injection diagram**

**Composition Root**

Creates and wires dependencies

Injects dependency

**NotificationService**

Receives EmailService

**EmailService**

Implements sendEmail()

### **Example 3: React Dependency Injection using Props**

One of the simplest forms of dependency injection in React is passing dependencies through props.

```jsx
function UserList({ userService }) {
  const [users, setUsers] = React.useState([]);

  React.useEffect(() => {
    userService.getUsers().then(setUsers);
  }, [userService]);

  return (
    <ul>
      {users.map(user => (
        <li key={user.id}>{user.name}</li>
      ))}
    </ul>
  );
}
```

Create the service:

```js
// userService.js

const userService = {
  async getUsers() {
    const response = await fetch("/api/users");

    if (!response.ok) {
      throw new Error("Failed to load users");
    }

    return response.json();
  }
};

export default userService;
```

Inject it into the component:

```jsx
import UserList from "./UserList";
import userService from "./userService";

function App() {
  return <UserList userService={userService} />;
}

export default App;
```

### **Example 4: Dependency Injection for unit testing**

Now we can pass a mock service instead of making a real API call.

```js
const mockUserService = {
  async getUsers() {
    return [
      { id: 1, name: "Sudhir" },
      { id: 2, name: "Amit" }
    ];
  }
};
```

```jsx
function UserListTest() {
  return <UserList userService={mockUserService} />;
}
```

The component does not need to know whether it is using a real API service or a mock service.

### **Example 5: Dependency Injection using React Context**

When multiple deeply nested components need the same dependency, Context can provide it.

```jsx
import {
  createContext,
  useContext
} from "react";

const UserServiceContext = createContext(null);

export function UserServiceProvider({ service, children }) {
  return (
    <UserServiceContext.Provider value={service}>
      {children}
    </UserServiceContext.Provider>
  );
}

export function useUserService() {
  const service = useContext(UserServiceContext);

  if (!service) {
    throw new Error("UserServiceProvider is missing");
  }

  return service;
}
```

Consume the injected service:

```js
function UserProfile() {
  const userService = useUserService();

  // Use the injected service here.

  return <h2>User Profile</h2>;
}
```

Provider usage:

```jsx
<UserServiceProvider service={userService}>
  <UserProfile />
</UserServiceProvider>
```

**Important:** React Context is a dependency-provision mechanism, not a complete dependency injection framework. Props and custom hooks can also be used for dependency injection.

