# Clean Folder Structure Strategies

A solid React architecture is essential for building scalable, maintainable, and high-performance applications. As applications grow, poor structure can lead to prop drilling, bloated components, spaghetti state management, and low testability.

Here is a comprehensive overview of modern React architecture best practices, folder structures, state management strategies, and design patterns.

---

## 1. Clean Folder Structure Strategies

Choosing a structured folder hierarchy keeps components modular and easy to find.

### Option A: Feature-Based Architecture (Recommended for Medium to Large Apps)

Instead of grouping files by technical type (`/components`, `/hooks`, `/services`), group files by **domain feature**. Everything required for a feature lives inside its own self-contained folder.

```text
src/
├── assets/                  # Static assets (images, fonts, global styles)
├── components/              # Shared / Atomic UI components (Button, Modal, Input)
├── config/                  # Global configuration (constants, env vars)
├── features/                # Feature-based modules
│   ├── auth/                # Auth Feature
│   │   ├── api/             # API calls related to auth (e.g., login, register)
│   │   ├── components/      # Auth-specific UI (LoginForm, SignupCard)
│   │   ├── hooks/           # Auth-specific custom hooks (useAuth)
│   │   ├── types/           # TypeScript types/interfaces for auth
│   │   └── index.ts         # Public API / Barrel file for the auth feature
│   ├── dashboard/           # Dashboard Feature
│   └── products/            # Products Feature
├── hooks/                   # Global / Shared custom hooks (useDebounce, useWindowSize)
├── layouts/                 # Page layouts (SidebarLayout, AuthLayout)
├── routes/                  # App routing configuration (React Router setup)
├── store/                   # Global state management setup (Zustand / Redux)
├── types/                   # Global shared TypeScript definitions
└── utils/                   # Helper functions (date formatting, string helpers)

```

**Why this works:** It keeps code localized. When you delete or modify a feature (e.g., `products`), you don't have to hunt across 5 different global folders.

---

## 2. Component Design & Separation of Concerns

A core principle of React architecture is keeping components lightweight and single-purposed.

### The Container / Presentational Pattern (Modern Approach)

Separate **UI Rendering** from **Business Logic**.

- **Presentational Components (UI Only):** Dumb components that receive data via props and render JSX. They don't know *where* the data comes from or *how* state changes.
- **Custom Hooks / Containers (Logic Only):** Encapsulate fetch calls, state management, and event handlers inside custom hooks.

#### Example

```tsx
// 1. Logic Layer (Custom Hook)
function useUserProfile(userId: string) {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchUser(userId)
      .then(setUser)
      .finally(() => setLoading(false));
  }, [userId]);

  return { user, loading };
}

// 2. UI Layer (Presentational Component)
export function UserProfileCard({ userId }: { userId: string }) {
  const { user, loading } = useUserProfile(userId);

  if (loading) return <Spinner />;
  if (!user) return <NotFound />;

  return (
    <div className="card">
      <img src={user.avatar} alt={user.name} />
      <h2>{user.name}</h2>
    </div>
  );
}
```

---

## 3. Tiered State Management Strategy

Not all state belongs in a global store. A well-architected React app separates state into 4 distinct categories:

```text
┌─────────────────────────────────────────────────────────┐
│                    1. Local State                       │
│        (useState, useReducer - Form inputs, toggles)    │
├─────────────────────────────────────────────────────────┤
│                    2. Server State                      │
│        (TanStack Query, RTK Query - API caching)        │
├─────────────────────────────────────────────────────────┤
│                    3. Global UI State                   │
│        (Zustand, Context - Theme, Auth token, Sidebar)  │
├─────────────────────────────────────────────────────────┤
│                    4. URL / Router State                │
│      (useSearchParams - Filters, Pagination, Search)    │
└─────────────────────────────────────────────────────────┘

```

1. **Local State (`useState`, `useReducer`):** Kept strictly inside the component where it's needed (e.g., `isModalOpen`, text input field values).
2. **Server State (TanStack Query / RTK Query):** Avoid storing raw API response data in global Redux/Zustand stores. Use a dedicated data-fetching library that handles caching, revalidation, loading states, and deduplication out of the box.
3. **Global UI State (Zustand / Redux Toolkit / Context):** Used sparingly for app-wide UI settings (e.g., active user profile, theme settings, notifications queue).
4. **URL State (`useSearchParams`):** Store search queries, active tab IDs, and pagination numbers directly in the URL query string (`?page=2&sort=asc`). This makes pages easily shareable via deep links.

---

## 4. API & Network Layer Architecture

Isolate all API logic from components using a centralized HTTP client.

```tsx
// src/services/apiClient.ts
import axios from "axios";

export const apiClient = axios.create({
  baseURL: process.env.REACT_APP_API_URL,
  timeout: 10000,
});

// Centralized Interceptors (Auth headers, Token Refresh, Error Handling)
apiClient.interceptors.request.use((config) => {
  const token = localStorage.getItem("token");
  if (token) config.headers.Authorization = `Bearer ${token}`;
  return config;
});
```

- **Service Layer:** Define explicit functions for each endpoint (`getUser()`, `updateProduct()`).
- **Query Hooks Layer:** Wrap those services inside React Query hooks (`useQuery`, `useMutation`).

---

## 5. Performance & Scalability Architecture

- **Code Splitting (Lazy Loading):** Break large bundle sizes using React's `lazy` and `Suspense` for routes:

```tsx
const Dashboard = lazy(() => import("./features/dashboard"));

function AppRoutes() {
  return (
    <Suspense fallback={<PageLoader />}>
      <Routes>
        <Route path="/dashboard" element={<Dashboard />} />
      </Routes>
    </Suspense>
  );
}
```

- **Boundary Isolations:** Wrap major feature boundaries or routes in **React Error Boundaries** so an unhandled JavaScript runtime error in one widget doesn't crash the entire page.
- **Strict Compound Components:** Build complex UI components (like Accordions, Tabs, or Select Dropdowns) using the Compound Component pattern to give consumers flexible layout choices without prop drilling.

---

## Summary Checklist for React Architecture

- [ ] **Folder Structure:** Are files grouped by feature/domain rather than file type?
- [ ] **State Separation:** Is server data managed by React Query / RTK Query instead of manually synchronized global stores?
- [ ] **Component Sizing:** Are components small, single-responsibility, and presentational?
- [ ] **Prop Drilling:** Are deep prop trees eliminated using Context or global stores like Zustand?
- [ ] **Type Safety:** Is TypeScript used with explicit types for component props, API request/responses, and state?
- [ ] **Error Handling:** Are there Error Boundaries around asynchronous routes and complex feature blocks?
