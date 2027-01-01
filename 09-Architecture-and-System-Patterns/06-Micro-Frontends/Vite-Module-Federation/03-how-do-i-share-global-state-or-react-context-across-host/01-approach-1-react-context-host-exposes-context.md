# Approach 1: React Context (Host Exposes Context & Provider)

### Approach 1: React Context (Host Exposes Context & Provider)

In this setup, the Host defines the `AuthContext` and `AuthProvider`, wraps its application tree with it, and exposes it so the Remote can import and consume the exact same context instance.

#### 1. Configure Singleton Sharing in Both Vite Configs

Both `host/vite.config.ts` and `remote/vite.config.ts` must configure `react` and `react-dom` in `shared`:

```typescript
// host/vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "host_app",
      filename: "remoteEntry.js",
      // Host exposes the AuthContext and Provider
      exposes: {
        "./AuthContext": "./src/context/AuthContext.tsx",
      },
      remotes: {
        remoteApp: "http://localhost:5001/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  build: {
    target: "esnext",
  },
  server: { port: 5000 },
});
```

```typescript
// remote/vite.config.ts
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "remote_app",
      filename: "remoteEntry.js",
      exposes: {
        "./UserProfile": "./src/components/UserProfile.tsx",
      },
      remotes: {
        // Remote references the host to consume the context
        hostApp: "http://localhost:5000/assets/remoteEntry.js",
      },
      shared: ["react", "react-dom"],
    }),
  ],
  build: {
    target: "esnext",
  },
  server: { port: 5001, cors: true },
  preview: { port: 5001, cors: true },
});
```

---

#### 2. Define Context & Provider in Host (`host/src/context/AuthContext.tsx`)

```js
import React, { createContext, useContext, useState, ReactNode } from 'react';

export interface User {
  id: string;
  name: string;
  role: string;
}

export interface AuthContextType {
  user: User | null;
  login: (user: User) => void;
  logout: () => void;
}

export const AuthContext = createContext<AuthContextType | null>(null);

export const AuthProvider = ({ children }: { children: ReactNode }) => {
  const [user, setUser] = useState<User | null>({
    id: 'usr_101',
    name: 'Sarah Connor',
    role: 'Admin',
  });

  const login = (newUser: User) => setUser(newUser);
  const logout = () => setUser(null);

  return (
    <AuthContext.Provider value={{ user, login, logout }}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

```

---

#### 3. Wrap Host Root with Provider (`host/src/App.tsx`)

```js
import React, { Suspense, lazy } from "react";
import { AuthProvider, useAuth } from "./context/AuthContext";

const RemoteUserProfile = lazy(() => import("remoteApp/UserProfile"));

function HostContent() {
  const { user, logout, login } = useAuth();

  return (
    <div style={{ padding: "24px", fontFamily: "sans-serif" }}>
      <h2>Host Shell</h2>
      <p>
        Current User in Host: <strong>{user ? user.name : "Logged out"}</strong>
      </p>

      {user ? (
        <button onClick={logout}>Log Out (from Host)</button>
      ) : (
        <button
          onClick={() => login({ id: "1", name: "John Doe", role: "User" })}
        >
          Log In
        </button>
      )}

      <hr style={{ margin: "20px 0" }} />

      <Suspense fallback={<div>Loading Remote Component...</div>}>
        <RemoteUserProfile />
      </Suspense>
    </div>
  );
}

export function App() {
  return (
    <AuthProvider>
      <HostContent />
    </AuthProvider>
  );
}

export default App;
```

---

#### 4. Consume the Context inside Remote Component (`remote/src/components/UserProfile.tsx`)

```js
import React from "react";
// Import context hook exposed from Host
import { useAuth } from "hostApp/AuthContext";

export const UserProfile = () => {
  const { user, logout } = useAuth();

  return (
    <div
      style={{
        padding: "16px",
        border: "1px solid #7c3aed",
        borderRadius: "8px",
      }}
    >
      <h3 style={{ color: "#7c3aed", margin: "0 0 10px 0" }}>
        Remote User Profile
      </h3>
      {user ? (
        <div>
          <p>
            Name: <strong>{user.name}</strong>
          </p>
          <p>
            Role: <code>{user.role}</code>
          </p>
          <button
            onClick={logout}
            style={{
              background: "#ef4444",
              color: "#fff",
              border: "none",
              padding: "6px 12px",
              borderRadius: "4px",
              cursor: "pointer",
            }}
          >
            Logout from inside Remote
          </button>
        </div>
      ) : (
        <p>No user authenticated.</p>
      )}
    </div>
  );
};

export default UserProfile;
```

---
