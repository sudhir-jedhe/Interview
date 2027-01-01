# Solution 1: Context API

### **Solution 1: Context API**

Use Context when multiple components need shared information, such as authentication, theme, or user preferences.

```typescript
import {
  createContext,
  useContext
} from "react";

type User = {
  name: string;
  role: string;
};

const UserContext = createContext<User | null>(null);

function UserProvider({
  children
}: {
  children: React.ReactNode;
}) {
  const user = {
    name: "Sudhir",
    role: "ADMIN"
  };

  return (
    <UserContext.Provider value={user}>
      {children}
    </UserContext.Provider>
  );
}

function UserProfile() {
  const user = useContext(UserContext);

  if (!user) return null;

  return <h2>Welcome {user.name}</h2>;
}
```

