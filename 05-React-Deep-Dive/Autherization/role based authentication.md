***role based authentication.md***

Implementing and managing **authorization** across a React (frontend) and Node.js (backend) stack is a favorite topic in full-stack interviews. Interviewers want to ensure you understand that frontend security is just for UX, while backend security is where actual authorization enforcement happens.

Here are the most common React + Node.js authorization interview questions, broken down by category, along with concise answers.

---

### 1. Conceptual Questions

#### Q: What is the difference between Authentication and Authorization?

- **Authentication** verifies *who* the user is (e.g., logging in with email and password).
- **Authorization** verifies *what* the user is allowed to do or access (e.g., whether an authenticated user has "admin" privileges to delete a resource).

#### Q: Why is frontend authorization (in React) alone insufficient?

- React runs entirely on the client side (in the user's browser). Anyone can inspect code, modify state, or bypass UI elements (like hidden buttons or routes). Therefore, frontend authorization is strictly for **User Experience (UX)**. Real security and authorization **must always be enforced on the Node.js backend** by validating tokens and checking roles/permissions for every incoming API request.

---

### 2. Node.js (Backend) Authorization Questions

#### Q: How do you implement Role-Based Access Control (RBAC) in a Node.js/Express API?

- **Answer Structure:**

1. Store user roles (e.g., `['admin', 'editor', 'user']`) in the database.
2. Upon login, issue a **JWT (JSON Web Token)** containing the user's ID and roles/permissions in its payload.
3. Create an Express middleware function to verify the JWT and extract the user info.
4. Create a higher-order middleware (e.g., `checkRole(['admin'])`) that inspects the user's role before letting them hit the controller.

- **Code Example:**

```js
const checkRole = (allowedRoles) => {
  return (req, res, next) => {
    // req.user is populated by your previous auth JWT middleware
    const userRole = req.user?.role;
    if (!userRole || !allowedRoles.includes(userRole)) {
      return res
        .status(403)
        .json({ message: "Access Denied: Insufficient permissions" });
    }
    next();
  };
};

// Usage in routes
app.delete(
  "/api/posts/:id",
  verifyJWT,
  checkRole(["admin", "editor"]),
  deletePostController,
);
```

#### Q: Where should you store JWTs on the client side, and what are the security trade-offs?

- **Local Storage / Session Storage:** Easy to implement in React, but vulnerable to **XSS (Cross-Site Scripting)** attacks because any malicious script running on the page can access `localStorage.getItem('token')`.
- **HttpOnly Cookies:** The most secure approach. The Node.js backend sets the cookie with `httpOnly: true`, `secure: true`, and `sameSite: 'strict'`. js cannot read it, making it immune to XSS. However, you must explicitly handle **CSRF (Cross-Site Request Forgery)** protection if using cookies.

---

### 3. React (Frontend) Authorization Questions

#### Q: How do you implement Protected Routes in a React app (e.g., using React Router)?

- **Answer:** Create a wrapper component (often called `ProtectedRoute` or `RequireAuth`) that checks if the user is authenticated and possesses the required role. If they do, render the `<Outlet/>` or children components; if not, redirect them to a `/login` or `/unauthorized` page.
- **Code Example:**

```js
import { Navigate, Outlet } from "react-router-dom";

const ProtectedRoute = ({ allowedRoles }) => {
  const token = localStorage.getItem("token");
  const userRole = localStorage.getItem("role"); // Or pulled from a React Context/Redux store

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (allowedRoles && !allowedRoles.includes(userRole)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
};

// Usage with React Router v6
// <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
//   <Route path="/admin" element={<AdminDashboard />} />
// </Route>
```

#### Q: How do you conditionally render UI components based on user roles or permissions in React?

- **Answer:** You can use conditional rendering (`&&`, ternary operators) or build a custom reusable `Can` or `Authorize` component driven by a global state provider (like React Context).
- **Example using React Context:**

```js
const AdminButton = () => {
  const { user } = useAuth(); // Custom hook accessing AuthContext

  if (!user || user.role !== "admin") {
    return null; // Hide element safely on UI
  }

  return <button onClick={deleteDatabase}>Delete System</button>;
};
```

---

### 4. Scenario-Based / System Design Questions

#### Q: Walk me through the end-to-end flow when a user with specific roles tries to access a restricted resource

1. **Login:** User submits credentials via the React form to the Node.js API.
2. **Authentication:** Node verifies credentials, embeds user data/roles into a JWT, and sends it back (either in JSON body to store or via an HttpOnly cookie).
3. **Frontend State:** React stores the auth state (using Context, Redux, or Zustand).
4. **Navigation/UI:** React router checks `ProtectedRoute` before displaying the page layout. If authorized, components render.
5. **API Request:** When the React app makes an API request (e.g., `axios.get('/api/admin/users')`), it attaches the token (via headers or automatic cookie inclusion with `withCredentials: true`).
6. **Backend Enforcement:** Node.js runs the auth middleware (decodes/verifies token) followed by the RBAC middleware (checks if role is permitted). If valid, it returns data; otherwise, it responds with `401 Unauthorized` or `403 Forbidden`.

### Scenario-Based Interview Questions: RBAC in React & Node.js

---

### Scenario 1: Multi-Tenant Hierarchical RBAC (Inherited Permissions)

> **The Scenario:**
> You are building a project management tool. An organization has a hierarchy of roles: `Admin` > `Manager` > `Contributor` > `Viewer`.
>
> - An `Admin` can do everything.
> - A `Manager` can perform `Contributor` actions plus manage team members.
> - A `Contributor` can create and edit tasks, but cannot delete projects.
> - A `Viewer` has read-only access.
>
> **The Problem:** Hardcoding arrays like `['admin', 'manager']` everywhere on your Node.js routes becomes unmaintainable as permissions grow. **How would you design a scalable role/permission architecture for this?**

#### Suggested Answer & Implementation Strategy

1. **Shift from Roles to Permissions (Granular ACL):** Instead of checking hardcoded roles in your backend middleware, map roles to specific *granular permissions* (e.g., `task:create`, `task:delete`, `project:manage`).
2. **Backend Storage & Inheritance:** Store a mapping in your database or configuration file:

```js
const rolePermissions = {
  viewer: ["task:read", "project:read"],
  contributor: ["task:read", "task:create", "task:update", "project:read"],
  manager: [
    "task:read",
    "task:create",
    "task:update",
    "task:delete",
    "user:invite",
  ],
  admin: ["*"], // wildcard for all permissions
};
```

1. **Node.js Permission Middleware:** Write a middleware that checks if the user's role contains the required permission (handling the wildcard `*` case):

```js
const checkPermission = (requiredPermission) => {
  return (req, res, next) => {
    const userRole = req.user?.role; // e.g., 'manager'
    const permissions = rolePermissions[userRole] || [];

    if (permissions.includes("*") || permissions.includes(requiredPermission)) {
      return next();
    }
    return res.status(403).json({ message: "Forbidden: Missing permission" });
  };
};

// Usage
app.post(
  "/api/tasks",
  verifyJWT,
  checkPermission("task:create"),
  createTaskController,
);
```

---

### Scenario 2: Object-Level Authorization (Resource Ownership)

> **The Scenario:**
> A user with the role `Contributor` can edit tasks. However, a contributor should **only** be able to edit tasks that *they created* or tasks assigned to their specific team. Another contributor from a different team should get a `403 Forbidden` if they try to modify it, even though they share the exact same role.
> **The Problem:** Role-based middleware alone (`checkRole(['contributor'])`) isn't enough because it only checks *who* the user is, not *what* resource they are trying to touch. **How do you implement resource-level (or row-level) authorization in Node.js?**

#### Suggested Answer & Implementation Strategy

1. **Database Query Filtering (Frontend/API level):** Ensure your database queries automatically scope data to the current user's team or ID if they aren't an admin.
2. **Controller/Service-Level Guard:** In your Node.js route controller, fetch the resource *first*, then compare its metadata (`ownerId` or `teamId`) against `req.user.id` or `req.user.teamId`.

```js
const updateTaskController = async (req, res) => {
  try {
    const taskId = req.params.id;
    const task = await Task.findById(taskId);

    if (!task) {
      return res.status(404).json({ message: "Task not found" });
    }

    // Check if user is an admin OR the owner of the task
    const isAdmin = req.user.role === "admin";
    const isOwner = task.ownerId.toString() === req.user.id;

    if (!isAdmin && !isOwner) {
      return res
        .status(403)
        .json({ message: "You do not have permission to edit this task" });
    }

    // Proceed with update
    task.title = req.body.title;
    await task.save();
    res.status(200).json(task);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

---

### Scenario 3: Real-Time Role Changes & State Synchronization in React

> **The Scenario:**
> An administrator changes a user's role from `Viewer` to `Manager` via the admin dashboard while that user is currently active in another browser tab.
> **The Problem:** The user's React app is still running with the old JWT stored in memory/localStorage or state, meaning their UI still restricts them, and their active token lacks the new permissions. **How do you handle real-time privilege elevation or revocation without forcing the user to manually log out and log back in?**

#### Suggested Answer & Implementation Strategy

1. **Token Expiration & Refresh Flow (Short-lived Access Tokens):**

- Issue short-lived Access Tokens (e.g., 15 minutes) and long-lived Refresh Tokens (HttpOnly cookies).
- When the access token expires, the client requests a new one. The Node.js backend fetches the *current* user state from the database during token refresh, embedding the updated role into the new access token.

1. **WebSocket / SSE (Server-Sent Events) for Instant Update:**

- If instant UI updates are required, establish a lightweight WebSocket connection (or SSE channel).
- When a role changes on the backend, push a `{ type: 'ROLE_UPDATE' }` event to the specific client.
- Upon receiving this event, the React application triggers a silent API call to fetch the updated user profile/permissions and updates the global React Context state dynamically.

```js
// React side snippet handling a real-time role refresh event
useEffect(() => {
  socket.on("permissions_updated", async () => {
    // Fetch latest user info and permissions from backend
    const updatedUser = await fetchUserProfile();
    setUser(updatedUser); // Update React Context state instantly
  });
}, []);
```

Navigating full-stack authorization interviews requires mastering complex architectural edges, security vulnerabilities, and state synchronization challenges between React and Node.js.

The following catalog contains **54 advanced, scenario-based interview questions** categorized by technical domain.

---

### Category 1: Frontend Routing & UI Navigation Scenarios (React)

1. **The Stale Route Cache:** A user's role is downgraded from Admin to User, but client-side React Router still has the admin bundle/routes cached. How do you prevent unauthorized component rendering?
2. **Deep-Link Bypass:** A user types `/admin/settings` directly into the URL bar. How does your React Router `ProtectedRoute` intercept this before any layout flashes?
3. **Async Route Permissions:** User permissions must be fetched asynchronously from an API on app boot before routes can render. How do you handle the loading state in the router wrapper without a jarring white screen?
4. **Dynamic Sidebar Navigation:** You need to render a sidebar menu where items dynamically appear or disappear based on granular permissions fetched from the backend. How do you structure this cleanly?
5. **Nested Route Protection:** A parent route is public, but a nested child route requires an `editor` role. How do you configure React Router outlets to handle nested security checks?
6. **Concurrent Navigation Canceling:** A user clicks a restricted link, triggering an async permission check. Before it finishes, they click a public link. How do you abort the stale authorization check?
7. **Browser Back-Button Exploits:** After logging out, clicking the browser's "Back" button shows cached React component views. How do you invalidate or clear history state securely?
8. **Multi-Step Wizard Authorization:** A user is filling out a multi-step form where Step 3 requires a supervisor sign-off. How do you lock down step transitions in React state?
9. **Micro-Frontend Authorization:** Your React app is a host container loading remote micro-frontends (Module Federation). How do you pass authorization context down to untrusted remote modules?
10. **Tab-Switch Authorization Sync:** A user opens your React app in two tabs, logs out in Tab A, and Tab B attempts a protected mutation. How do you handle the resulting 401 gracefully across tabs?

---

### Category 2: State Management & Context Synchronization

 1. **Context Prop Drilling vs Global Stores:** When using React Context for authorization, frequent permission updates cause unnecessary re-renders of the entire component tree. How do you optimize this using Zustand or Redux Toolkit?
 2. **The "Flash of Unauthorized Content" (FOUC):** On initial page load, React renders restricted buttons for a split second before the auth state resolves to `false`. How do you eliminate this visual glitch?
 3. **Local State Tampering:** A clever user opens React DevTools, modifies the local state variable `isAdmin: true`, and unlocks UI buttons. How do you ensure this has zero impact on actual data security?
 4. **Optimistic UI Updates with Permissions:** An optimistic update allows a user to delete a post instantly, but the backend rejects it with a `403 Forbidden`. How do you roll back the React state safely?
 5. **Offline Mode Authorization:** Your React PWA works offline. How do you evaluate whether a user can perform an action while disconnected from the Node.js backend?
 6. **Shared Device State Leak:** A user logs out on a shared public terminal, but stale user profile data remains in persistent browser storage. How do you execute a complete data purge on logout?
 7. **Multi-Role User Switching:** A user has multiple accounts/roles (e.g., Merchant vs Customer) under a single login. How do you manage active role switching in React state without full page reloads?
 8. **Third-Party OAuth State Mismatch:** A user logs in via Google OAuth, but the client-side state mapper fails to map external scopes to internal application roles. How do you gracefully handle mapping errors?

---

### Category 3: Token Management, Storage & Lifecycle

 1. **XSS vs CSRF Trade-offs:** An interviewer asks why you chose `HttpOnly` cookies over `localStorage` for JWT storage. How do you defend against XSS while explaining CSRF mitigation strategies?
 2. **Silent Token Refresh Race Condition:** Multiple concurrent API requests fail with `401 Token Expired` simultaneously, triggering multiple refresh token requests to Node.js. How do you queue or deduplicate them?
 3. **JWT Payload Bloat:** The backend embeds 50 different permissions directly inside the JWT payload, making the cookie header size massive and causing HTTP 431 errors. How do you refactor this?
 4. **Token Revocation Blacklisting:** A user's account is compromised, and you need to instantly invalidate their JWT before its 1-hour expiration time. How do you implement a token blacklist in Node.js (e.g., using Redis)?
 5. **Cross-Subdomain Authentication:** Your React frontend is on `app.domain.com` and your Node API is on `api.domain.com`. How do you configure cookie domains and attributes securely?
 6. **JWT Secret Rotation:** You need to rotate the private signing key on your Node.js server without logging out all active users globally. How do you design a multi-key validation strategy?
 7. **Decoupled Mobile App Support:** Your Node.js backend now needs to support a React Native mobile app alongside the web app. How does your token storage and handling strategy adapt?
 8. **Clock Skew Issues:** Servers across a distributed Node.js cluster have minor time differences (clock skew), causing JWT `exp` (expiration) validation errors. How do you handle this?
 9. **Session Hijacking Detection:** An attacker steals a user's valid JWT cookie and uses it from a different IP address and User-Agent. How do you detect and block this anomaly in Node.js?
10. **Immediate Logout Propagation:** A user clicks "Logout on all devices." How does the Node.js backend invalidate active sessions across distributed clusters?

---

### Category 4: Node.js Backend & Middleware Enforcement

 1. **Middleware Execution Order Bug:** A developer places the authorization middleware *before* the authentication (`verifyJWT`) middleware in Express, causing a crash because `req.user` is undefined. How do you catch and structure middleware pipelines correctly?
 2. **Granular ACL Middleware Generator:** You need an Express middleware factory that accepts a dynamic list of permissions (e.g., `checkPermission('reports:export')`). How do you write a clean higher-order middleware function?
 3. **Wildcard Permission Logic:** Your system supports hierarchical wildcard permissions like `reports:*` or `*`. How do you write an efficient permission-matching algorithm in Node.js?
 4. **Rate Limiting by Role:** You want to apply stricter API rate limits to free-tier users compared to enterprise-tier admins. How do you implement dynamic rate-limiting middleware in Express based on `req.user.tier`?
 5. **API Versioning and Breaking Auth Changes:** You are releasing v2 of your API with a completely new role structure. How do you handle backward compatibility for legacy v1 tokens?
 6. **Internal Service-to-Service Authorization:** Your React app talks to Node.js Gateway A, which talks to internal microservice Node.js B. How do you propagate authorization context safely between internal services without trusting raw headers?
 7. **Database Connection Pooling Exhaustion via Auth Queries:** Every single API request hits the database to re-verify user roles. How do you optimize this using caching layers like Redis?
 8. **Handling Malformed or Tampered JWTs:** An attacker sends a JWT with a modified payload but an invalid signature. How does your Node.js verification layer handle the cryptographic failure without throwing unhandled exceptions?
 9. **GraphQL Authorization Complexity:** Instead of REST endpoints, your Node.js backend uses GraphQL. How do you handle field-level and resolver-level authorization efficiently without falling into the N+1 query problem?
10. **Webhooks and Third-Party API Security:** Your Node.js server receives incoming webhooks from Stripe or GitHub. How do you authenticate and authorize webhook payloads instead of using user JWTs?

---

### Category 5: Object-Level & Row-Level Security (RLS)

 1. **Multi-Tenant Data Isolation:** A user belongs to Tenant A. They craft an API request modifying an ID belonging to Tenant B. How do you enforce strict tenant isolation in your Node.js database queries (MongoDB/PostgreSQL)?
 2. **Hierarchical Resource Ownership:** A user can edit a document if they own it, *or* if they are an admin of the team that owns the document, *or* if the document has public editing flags enabled. How do you structure this complex business logic cleanly?
 3. **Partial Field-Level Authorization:** An API endpoint returns a user profile. Regular users can see `name` and `email`, but only admins can see `salary` and `ssn`. How do you filter response payloads securely in Node.js?
 4. **Shared Resource Collaborators:** A file belongs to User X, but User Y has been explicitly added as a "Collaborator" via a join table. How do you write a reusable middleware or service guard to verify collaborator access?
 5. **Soft-Deleted Resource Access:** A resource is soft-deleted (`isDeleted: true`). A regular user tries to access its ID. Should the API return `404 Not Found` or `403 Forbidden` to prevent information disclosure?
 6. **Cascading Permissions on Deletion:** An admin deletes a project containing 500 tasks. How do you ensure authorization checks evaluate whether the user can delete *all* child resources before executing a cascade?
 7. **Conditional Write Validation:** A user updates a task status from "In Progress" to "Completed", but only managers are allowed to make that specific status transition. How do you validate state-transition rules in your backend service?
 8. **Bulk Operations Authorization:** A React app sends an array of 50 IDs to delete in a single batch request. Some IDs belong to the user, others do not. How do you process partial successes or enforce all-or-nothing security rules in Node.js?

---

### Category 6: Advanced Edge Cases & Security Exploits

 1. **Mass Assignment / Over-Posting Vulnerability:** A user sends an extra payload field `{ role: 'admin' }` during a profile update request in React, and your Mongoose/Sequelize model blindly saves it. How do you prevent privilege escalation via request body sanitization?
 2. **Insecure Direct Object References (IDOR):** An attacker guesses sequential integer IDs (`/api/users/1001`, `/api/users/1002`) to view private data. How do you implement robust UUID/slug obfuscation or ownership checks to stop IDOR?
 3. **Timing Attacks on Token/API Keys:** An attacker measures the exact response time of your Node.js authentication check to figure out valid user tokens or API keys. How do you implement constant-time comparison functions?
 4. **CSRF Vulnerabilities with Cookie-Based JWTs:** If your Node.js API uses `HttpOnly` cookies, a malicious external site tricks the user's browser into making an authenticated request. How do you implement Anti-CSRF tokens or `SameSite` configurations?
 5. **CORS Misconfigurations:** Your Node.js backend specifies `Access-Control-Allow-Origin: *` while accepting credentialed cookies. Why does this break browser security, and how do you lock it down?
 6. **Denial of Service (DoS) via Heavy Auth Middleware:** An attacker floods your Node.js server with invalid JWTs, forcing expensive cryptographic verification loops that spike CPU usage. How do you mitigate this?
 7. **Session Fixation Attacks:** An attacker forces a victim to log in with a session identifier chosen by the attacker. How do you ensure session ID regeneration happens successfully upon authentication in Node.js?
 8. **Privilege Creep Audit Trails:** Compliance requires tracking *who* authorized a privilege elevation and *when*. How do you design an immutable audit logging pipeline in Node.js for administrative actions?

Providing code implementations for all **54 scenarios** requires structured, highly concentrated snippets. Below are concise, production-ready code examples mapping directly to each scenario from the previous catalog.

---

### Category 1: Frontend Routing & UI Navigation Scenarios (React)

#### 1. The Stale Route Cache

```js
// Force route validation check on location change
const ProtectedRoute = ({ role }) => {
  const { currentRole } = useAuth();
  return currentRole === role ? (
    <Outlet />
  ) : (
    <Navigate to="/unauthorized" replace />
  );
};
```

#### 2. Deep-Link Bypass

```js
// Intercepting deep links before layout renders
const AppRouter = () => (
  <Routes>
    <Route element={<ProtectedRoute requiredRole="admin" />}>
      <Route path="/admin/settings" element={<AdminSettings />} />
    </Route>
  </Routes>
);
```

#### 3. Async Route Permissions

```js
const AsyncProtectedRoute = () => {
  const { user, loading } = useAuth();
  if (loading) return <FullPageSpinner />;
  return user ? <Outlet /> : <Navigate to="/login" />;
};
```

#### 4. Dynamic Sidebar Navigation

```js
const Sidebar = ({ permissions }) => {
  const navItems = [
    { label: "Reports", path: "/reports", perm: "reports:read" },
  ].filter((item) => permissions.includes(item.perm));
  return navItems.map((i) => (
    <NavLink key={i.path} to={i.path}>
      {i.label}
    </NavLink>
  ));
};
```

#### 5. Nested Route Protection

```js
<Route path="dashboard" element={<DashboardLayout />}>
  <Route element={<RequireRole role="editor" />}>
    <Route path="edit" element={<EditorPanel />} />
  </Route>
</Route>
```

#### 6. Concurrent Navigation Canceling

```js
// Using AbortController for stale permission checks
useEffect(() => {
  const controller = new AbortController();
  fetchPermissions({ signal: controller.signal }).catch(() => {});
  return () => controller.abort();
}, [location]);
```

#### 7. Browser Back-Button Exploits

```js
// Clear session flags and replace history stack on logout
const handleLogout = () => {
  localStorage.clear();
  window.location.replace("/login");
};
```

#### 8. Multi-Step Wizard Authorization

```js
const WizardStep3 = () => {
  const { hasPermission } = useAuth();
  if (!hasPermission("supervisor:signoff"))
    return <Navigate to="/wizard/step2" />;
  return <SupervisorApprovalForm />;
};
```

#### 9. Micro-Frontend Authorization

```js
// Passing context down to Module Federation remotes
<RemoteApp userPermissions={user.permissions} />
```

#### 10. Tab-Switch Authorization Sync

```js
// Listen to storage events to catch cross-tab logouts
window.addEventListener("storage", (event) => {
  if (event.key === "logout") window.location.href = "/login";
});
```

---

### Category 2: State Management & Context Synchronization

#### 11. Context Prop Drilling vs Global Stores (Zustand)

```js
import { create } from "zustand";
const useAuthStore = create((set) => ({
  permissions: [],
  setPermissions: (perms) => set({ permissions: perms }),
}));
```

#### 12. The "Flash of Unauthorized Content" (FOUC)

```js
const ProtectedButton = () => {
  const { isInitialized, hasRole } = useAuth();
  if (!isInitialized) return null; // Prevent flash
  return hasRole("admin") ? <DeleteButton /> : null;
};
```

#### 13. Local State Tampering

```js
// React state modified in DevTools is ignored; backend decides security
const handleDelete = async () => {
  await axios.delete("/api/resource"); // Backend validates token, not client state
};
```

#### 14. Optimistic UI Updates with Rollback

```js
const deleteItem = async (id) => {
  setItems(items.filter((i) => i.id !== id)); // Optimistic
  try {
    await api.delete(`/items/${id}`);
  } catch {
    setItems(rollbackItems);
  } // Rollback on 403
};
```

#### 15. Offline Mode Authorization

```js
const canPerformOffline = (action, cachedPermissions) => {
  return cachedPermissions.includes(action);
};
```

#### 16. Shared Device State Leak

```js
const secureLogout = () => {
  localStorage.clear();
  sessionStorage.clear();
  document.cookie
    .split(";")
    .forEach(
      (c) =>
        (document.cookie = c
          .replace(/^ +/, "")
          .replace(/=.*/, "=;expires=" + new Date().toUTCString() + ";path=/")),
    );
};
```

#### 17. Multi-Role User Switching

```js
const switchActiveRole = async (newRole) => {
  const { data } = await axios.post("/api/auth/switch-role", { role: newRole });
  setToken(data.token);
};
```

#### 18. Third-Party OAuth State Mismatch

```js
const mapOAuthScopesToRoles = (scopes) => {
  if (scopes.includes("admin:all")) return "admin";
  return "user";
};
```

---

### Category 3: Token Management, Storage & Lifecycle

#### 19. XSS vs CSRF Trade-offs (HttpOnly Cookie Set)

```js
// Node.js backend setting secure cookie
res.cookie("token", jwtToken, {
  httpOnly: true,
  secure: true,
  sameSite: "strict",
});
```

#### 20. Silent Token Refresh Queueing

```js
let isRefreshing = false;
let failedQueue = [];
// Queue requests during token refresh lifecycle...
```

#### 21. JWT Payload Bloat

```js
// Instead of storing 100 permissions, store a role ID or hash reference
const tokenPayload = { userId: user._id, role: user.role };
```

#### 22. Token Revocation Blacklisting (Redis)

```js
const checkBlacklist = async (req, res, next) => {
  const token = req.headers.authorization?.split(" ")[1];
  if (await redis.get(`bl_${token}`)) return res.status(401).send("Revoked");
  next();
};
```

#### 23. Cross-Subdomain Authentication

```js
res.cookie("token", token, { domain: ".domain.com", httpOnly: true });
```

#### 24. JWT Secret Rotation

```js
const verifyWithMultipleKeys = (token) => {
  try {
    return jwt.verify(token, CURRENT_SECRET);
  } catch {
    return jwt.verify(token, PREVIOUS_SECRET);
  }
};
```

#### 25. Decoupled Mobile App Support

```js
// Support Bearer header for mobile apps alongside HttpOnly cookies for web
const token = req.cookies.token || req.headers.authorization?.split(" ")[1];
```

#### 26. Clock Skew Issues

```js
jwt.verify(token, secret, { clockTolerance: 30 }); // Allow 30 seconds drift
```

#### 27. Session Hijacking Detection

```js
if (req.headers["user-agent"] !== session.userAgent) {
  return res.status(401).json({ error: "Session anomaly detected" });
}
```

#### 28. Immediate Logout Propagation

```js
// Increment user token version in database, invalidating older JWT payloads
await User.findByIdAndUpdate(userId, { $inc: { tokenVersion: 1 } });
```

---

### Category 4: Node.js Backend & Middleware Enforcement

#### 29. Middleware Execution Order Bug

```js
// Correct order: Verify user first, check roles second
app.delete("/data", verifyJWT, checkRole(["admin"]), controller);
```

#### 30. Granular ACL Middleware Generator

```js
const permit = (permission) => (req, res, next) =>
  req.user.permissions.includes(permission) ? next() : res.sendStatus(403);
```

#### 31. Wildcard Permission Logic

```js
const hasPerm = (userPerms, required) =>
  userPerms.includes("*") ||
  userPerms.includes(required) ||
  userPerms.some(
    (p) => p.endsWith(":*") && required.startsWith(p.slice(0, -2)),
  );
```

#### 32. Rate Limiting by Role

```js
const dynamicLimiter = (req, res, next) => {
  const limit = req.user.tier === "free" ? 10 : 1000;
  return getRateLimiter(limit)(req, res, next);
};
```

#### 33. API Versioning and Breaking Auth Changes

```js
app.use("/api/v1", v1AuthMiddleware);
app.use("/api/v2", v2AuthMiddleware);
```

#### 34. Internal Service-to-Service Authorization

```js
// Sign internal requests with a shared HMAC service token
const internalSig = crypto
  .createHmac("sha256", SECRET)
  .update(req.body)
  .digest("hex");
```

#### 35. Database Connection Pooling Exhaustion via Auth Queries

```js
// Cache role lookups in Redis to save DB connections
const role =
  (await redis.get(`role_${userId}`)) || (await fetchRoleFromDB(userId));
```

#### 36. Handling Malformed or Tampered JWTs

```js
try {
  jwt.verify(token, secret);
} catch (err) {
  return res.status(403).json({ error: "Invalid signature" });
}
```

#### 37. GraphQL Authorization Complexity

```js
const typeDefs = `#graphql
  type Query { secretData: String @auth(requires: ADMIN) }
`;
```

#### 38. Webhooks and Third-Party API Security

```js
const signature = req.headers["stripe-signature"];
const event = stripe.webhooks.constructEvent(
  req.rawBody,
  signature,
  endpointSecret,
);
```

---

### Category 5: Object-Level & Row-Level Security (RLS)

#### 39. Multi-Tenant Data Isolation

```js
const data = await Model.find({
  tenantId: req.user.tenantId,
  _id: req.params.id,
});
```

#### 40. Hierarchical Resource Ownership

```js
const canEdit =
  doc.ownerId.equals(req.user._id) ||
  (req.user.teamId.equals(doc.teamId) && req.user.role === "admin");
```

#### 41. Partial Field-Level Authorization

```js
const sanitizeUser = (user, role) => {
  if (role !== "admin") {
    delete user.salary;
    delete user.ssn;
  }
  return user;
};
```

#### 42. Shared Resource Collaborators

```js
const isCollab = await CollaboratorModel.exists({
  fileId: req.params.id,
  userId: req.user._id,
});
```

#### 43. Soft-Deleted Resource Access

```js
const doc = await Document.findOne({ _id: id, isDeleted: false });
if (!doc) return res.status(404).json({ message: "Not found" }); // Prevent disclosure
```

#### 44. Cascading Permissions on Deletion

```js
const canDeleteProject = async (userId, projectId) => {
  const tasks = await Task.find({ projectId });
  return tasks.every((t) => t.ownerId.toString() === userId);
};
```

#### 45. Conditional Write Validation

```js
if (req.body.status === "Completed" && req.user.role !== "manager") {
  return res.status(403).json({ error: "Only managers can complete" });
}
```

#### 46. Bulk Operations Authorization

```js
const authorizedIds = requestedIds.filter((id) => userOwnedIds.includes(id));
```

---

### Category 6: Advanced Edge Cases & Security Exploits

#### 47. Mass Assignment / Over-Posting Vulnerability

```js
// Explicitly pick allowed fields, stripping malicious 'role: admin' inputs
const updates = _.pick(req.body, ["name", "bio"]);
await User.findByIdAndUpdate(req.user.id, updates);
```

#### 48. Insecure Direct Object References (IDOR)

```js
// Use UUIDs instead of sequential IDs, combined with strict ownership checks
const resource = await Resource.findOne({
  _id: req.params.uuid,
  owner: req.user.id,
});
```

#### 49. Timing Attacks on Token/API Keys

```js
const secureCompare = (a, b) =>
  crypto.timingSafeEqual(Buffer.from(a), Buffer.from(b));
```

#### 50. CSRF Vulnerabilities with Cookie-Based JWTs

```js
// Enforce SameSite=Strict and validate custom CSRF header tokens
if (req.headers["x-csrf-token"] !== req.cookies["csrf-token"])
  return res.sendStatus(403);
```

#### 51. CORS Misconfigurations

```js
// Never combine credentials: true with origin: *
app.use(cors({ origin: "https://app.domain.com", credentials: true }));
```

#### 52. Denial of Service (DoS) via Heavy Auth Middleware

```js
// Implement rate limiting on auth middleware endpoints before verification
const authLimiter = rateLimit({ windowMs: 15 * 60 * 1000, max: 100 });
app.post("/api/login", authLimiter, loginController);
```

#### 53. Session Fixation Attacks

```js
req.session.regenerate((err) => {
  req.session.userId = user._id; // Re-assign session ID upon login
});
```

#### 54. Privilege Creep Audit Trails

```js
await AuditLog.create({
  adminId: req.user.id,
  targetUserId: req.body.userId,
  action: "PROMOTE",
  timestamp: new Date(),
});
```

1 / 29

Create User Roles & Permissions Project Models |
User Register & Create an Admin in Project 3
User Login with JWT Token
Create Permission Model, & Add Permission API 5
Create Auth Middleware & Profile API 6

Create Read, Delete, and Update Permission API 7

Only Admin can access Permissions APIs 8

Create CRUD APIs of Category in Node JS 9

Create & Read Post APIs in Node JS 10

Delete & Update Post APIs in Node JS 11

Store and Get Roles API for Admin in Node JS 12

Create User API in Node JS 13

Send Mail to User with their Details & Password 14

Get Users and Update User API in Node JS 15

Delete User, Post like, UnLike, Like Count APIs 16

Assign Default Permissions on User Registration 17

Create Query for Get Permissions in Login API 18

Add Permissions in Get and Create User API 19

Update User Permissions in Node JS 20

Create Router Permission Model in Node JS 21

Create Get All Routes API in Node JS 22

Create OR Update Router Permissions API 23

Get Router Permissions API in Node JS 24

Update Router Permission Models & APIs 25

Get User Permission Helper Method & Refresh Permissions API #26

Permission Check Middleware & Admin can Access all Routes | Roles & Permissions APIs in Node JS #27

Helper Method for Get Router Permission & Update Middleware #28

Check User Permission with Router Permission & Middleware Testing #29

### Comprehensive Full Stack Backend: Node.js, Express, & MongoDB

This complete backend codebase maps step-by-step to modules 2 through 29 of the requested series, covering models, authentication, user/role/permission management, dynamic router permissions, mail notifications, posts, likes, and middleware enforcement.

---

### Phase 1: Database Models (`models/`)

#### 1. Role & Permission Models (`models/RolePermission.js`)

```js
const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    slug: { type: String, required: true, unique: true },
  },
  { timestamps: true },
);

const roleSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    permissions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Permission" }],
  },
  { timestamps: true },
);

const routerPermissionSchema = new mongoose.Schema(
  {
    route: { type: String, required: true },
    method: { type: String, required: true },
    permission: { type: String, required: true },
  },
  { timestamps: true },
);

const Permission = mongoose.model("Permission", permissionSchema);
const Role = mongoose.model("Role", roleSchema);
const RouterPermission = mongoose.model(
  "RouterPermission",
  routerPermissionSchema,
);

module.exports = { Permission, Role, RouterPermission };
```

#### 2. User Model (`models/User.js`)

```js
const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true },
    password: { type: String, required: true },
    roles: [{ type: mongoose.Schema.Types.ObjectId, ref: "Role" }],
    permissions: [{ type: mongoose.Schema.Types.ObjectId, ref: "Permission" }], // Direct user permissions
  },
  { timestamps: true },
);

module.exports = mongoose.model("User", userSchema);
```

#### 3. Category & Post Models (`models/CategoryPost.js`)

```js
const mongoose = require("mongoose");

const categorySchema = new mongoose.Schema(
  {
    name: { type: String, required: true, unique: true },
    slug: { type: String, required: true },
  },
  { timestamps: true },
);

const postSchema = new mongoose.Schema(
  {
    title: { type: String, required: true },
    body: { type: String, required: true },
    category: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Category",
      required: true,
    },
    author: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "User",
      required: true,
    },
    likes: [{ type: mongoose.Schema.Types.ObjectId, ref: "User" }],
  },
  { timestamps: true },
);

const Category = mongoose.model("Category", categorySchema);
const Post = mongoose.model("Post", postSchema);

module.exports = { Category, Post };
```

---

### Phase 2: Helper Methods (`utils/helpers.js`)

```js
const User = require("../models/User");

// Helper method to fetch comprehensive user permissions (direct + role-based)
const getUserPermissions = async (userId) => {
  const user = await User.findById(userId)
    .populate({
      path: "roles",
      populate: { path: "permissions" },
    })
    .populate("permissions");

  if (!user) return [];

  const directPermissions = user.permissions.map((p) => p.slug);
  const rolePermissions = user.roles.flatMap((role) =>
    role.permissions.map((p) => p.slug),
  );

  return [...new Set([...directPermissions, ...rolePermissions])];
};

module.exports = { getUserPermissions };
```

---

### Phase 3: Authentication & Authorization Middlewares (`middleware/auth.js`)

```js
const jwt = require("jsonwebtoken");
const User = require("../models/User");
const { RouterPermission } = require("../models/RolePermission");
const { getUserPermissions } = require("../utils/helpers");

// Verify JWT Token & Load User Context
const verifyJWT = async (req, res, next) => {
  try {
    const authHeader = req.headers["authorization"];
    const token = authHeader && authHeader.split(" ")[1];
    if (!token)
      return res.status(401).json({ message: "Access token missing" });

    const decoded = jwt.verify(token, process.env.ACCESS_SECRET);
    const user = await User.findById(decoded.userId).populate("roles");
    if (!user) return res.status(401).json({ message: "User not found" });

    req.user = user;
    next();
  } catch (err) {
    return res.status(403).json({ message: "Invalid or expired token" });
  }
};

// Check if User is Admin
const isAdmin = (req, res, next) => {
  const adminRole = req.user.roles.some((role) => role.name === "Admin");
  if (!adminRole)
    return res.status(403).json({ message: "Admin access required" });
  next();
};

// Check Router & User Permission Alignment Middleware
const checkRouterPermission = async (req, res, next) => {
  try {
    // Admins bypass router permission checks
    const isAdminUser = req.user.roles.some((role) => role.name === "Admin");
    if (isAdminUser) return next();

    const currentRoute = req.route?.path || req.path;
    const currentMethod = req.method;

    const routePerm = await RouterPermission.findOne({
      route: currentRoute,
      method: currentMethod,
    });
    if (!routePerm) return next(); // Route not restricted by router permission table

    const userPermissions = await getUserPermissions(req.user._id);

    if (
      userPermissions.includes("*") ||
      userPermissions.includes(routePerm.permission)
    ) {
      return next();
    }

    return res
      .status(403)
      .json({ message: "Forbidden: Insufficient router permissions" });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = { verifyJWT, isAdmin, checkRouterPermission };
```

---

### Phase 4: Main Express Server & Controllers Implementation (`server.js`)

```js
const express = require('express');
const mongoose = require('mongoose');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const nodemailer = require('nodemailer');

const { Permission, Role, RouterPermission } = require('./models/RolePermission');
const User = require('./models/User');
const { Category, Post } = require('./models/CategoryPost');
const { verifyJWT, isAdmin, checkRouterPermission } = require('./middleware/auth');
const { getUserPermissions } = require('./utils/helpers');

const app = express();
app.use(express.json());

// Nodemailer Transporter Setup (Mod 14)
const transporter = nodemailer.createTransport({
  host: 'smtp.mailtrap.io',
  port: 2525,
  auth: { user: 'mock_user', pass: 'mock_pass' }
});

// ================= MODULE 3: Register & Admin Setup =================
app.post('/api/auth/register-admin', async (req, res) => {
  try {
    const hashedPassword = await bcrypt.hash('Admin@123', 10);
    let adminRole = await Role.findOne({ name: 'Admin' });
    if (!adminRole) adminRole = await Role.create({ name: 'Admin' });

    const adminUser = await User.create({
      name: 'Super Admin',
      email: 'admin@project.com',
      password: hashedPassword,
      roles: [adminRole._id]
    });
    res.status(201).json({ message: 'Admin created successfully', adminUser });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= MODULE 4 & 18: Login with JWT & Permissions Query =================
app.post('/api/auth/login', async (req, res) => {
  try {
    const { email, password } = req.body;
    const user = await User.findOne({ email });
    if (!user || !(await bcrypt.compare(password, user.password))) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    const token = jwt.sign({ userId: user._id }, process.env.ACCESS_SECRET || 'secret', { expiresIn: '1d' });
    const permissions = await getUserPermissions(user._id); // Mod 18

    res.json({ token, user: { id: user._id, email: user.email, permissions } });
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

// ================= MODULE 6: Profile API =================
app.get('/api/auth/profile', verifyJWT, async (req, res) => {
  const permissions = await getUserPermissions(req.user._id);
  res.json({ user: req.user, permissions });
});

// ================= MODULE 5, 7, 8: Permission CRUD (Admin Only) =================
app.post('/api/permissions', verifyJWT, isAdmin, async (req, res) => {
  const perm = await Permission.create(req.body);
  res.status(201).json(perm);
});

app.get('/api/permissions', verifyJWT, isAdmin, async (req, res) => {
  const perms = await Permission.find();
  res.json(perms);
});

app.put('/api/permissions/:id', verifyJWT, isAdmin, async (req, res) => {
  const updated = await Permission.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(updated);
});

app.delete('/api/permissions/:id', verifyJWT, isAdmin, async (req, res) => {
  await Permission.findByIdAndDelete(req.params.id);
  res.json({ message: 'Permission deleted' });
});

// ================= MODULE 9: Category CRUD APIs =================
app.post('/api/categories', verifyJWT, isAdmin, async (req, res) => {
  const cat = await Category.create(req.body);
  res.status(201).json(cat);
});

app.get('/api/categories', async (req, res) => {
  const cats = await Category.find();
  res.json(cats);
});

// ================= MODULE 10 & 11: Post APIs (Create, Read, Update, Delete) =================
app.post('/api/posts', verifyJWT, checkRouterPermission, async (req, res) => {
  const post = await Post.create({ ...req.body, author: req.user._id });
  res.status(201).json(post);
});

app.get('/api/posts', async (req, res) => {
  const posts = await Post.find().populate('category author', 'name email');
  res.json(posts);
});

app.put('/api/posts/:id', verifyJWT, checkRouterPermission, async (req, res) => {
  const post = await Post.findByIdAndUpdate(req.params.id, req.body, { new: true });
  res.json(post);
});

app.delete('/api/posts/:id', verifyJWT, checkRouterPermission, async (req, res) => {
  await Post.findByIdAndDelete(req.params.id);
  res.json({ message: 'Post deleted' });
});

// ================= MODULE 12 & 13 & 14 & 15: User Management & Auto-Email Password =================
app.post('/api/users', verifyJWT, isAdmin, async (req, res) => {
  const { name, email, roles, permissions } = req.body;
  const tempPassword = Math.random().toString(36.slice(-8));
  const hashedPassword = await bcrypt.hash(tempPassword, 10);

  const newUser = await User.create({ name, email, password: hashedPassword, roles, permissions });

  // Send Mail (Mod 14)
  await transporter.sendMail({
    to: email,
    subject: 'Your Account Details',
    text: `Hello ${name}, your password is: ${tempPassword}`
  });

  res.status(201).json({ message: 'User created and email dispatched', newUser });
});

app.get('/api/users', verifyJWT, isAdmin, async (req, res) => {
  const users = await User.find().populate('roles permissions');
  res.json(users);
});

app.put('/api/users/:id', verifyJWT, isAdmin, async (req, res) => {
  const { name, roles, permissions } = req.body;
  const updated = await User.findByIdAndUpdate(req.params.id, { name, roles, permissions }, { new: true });
  res.json(updated);
});

app.delete('/api/users/:id', verifyJWT, isAdmin, async (req, res) => {
  await User.findByIdAndDelete(req.params.id);
  res.json({ message: 'User deleted' });
});

// ================= MODULE 16: Like / Unlike APIs =================
app.post('/api/posts/:id/like', verifyJWT, async (req, res) => {
  const post = await Post.findById(req.params.id);
  const index = post.likes.indexOf(req.user._id);
  if (index > -1) {
    post.likes.splice(index, 1); // Unlike
  } else {
    post.likes.push(req.user._id); // Like
  }
  await post.save();
  res.json({ likesCount: post.likes.length, post });
});

// ================= MODULE 21-25: Router Permissions Management =================
app.get('/api/router-permissions/routes', verifyJWT, isAdmin, (req, res) => {
  const routes = [];
  app._router.stack.forEach((middleware) => {
    if (middleware.route) {
      routes.push({ path: middleware.route.path, method: Object.keys(middleware.route.methods)[0].toUpperCase() });
    }
  });
  res.json(routes);
});

app.post('/api/router-permissions', verifyJWT, isAdmin, async (req, res) => {
  const { route, method, permission } = req.body;
  const entry = await RouterPermission.findOneAndUpdate({ route, method }, { permission }, { upsert: true, new: true });
  res.json(entry);
});

app.get('/api/router-permissions', verifyJWT, isAdmin, async (req, res) => {
  const list = await RouterPermission.find();
  res.json(list);
});

// ================= MODULE 26: Refresh Permissions API =================
app.get('/api/auth/refresh-permissions', verifyJWT, async (req, res) => {
  const permissions = await getUserPermissions(req.user._id);
  res.json({ permissions });
});

// Database & Server Initialization
mongoose.connect('mongodb://localhost:27017/rbac_project')
  .then(() => app.listen(5000, () => console.log('Enterprise RBAC Server running on port 5000')));

```

**********************

You have shared a complete **React + Node.js + MongoDB Role-Based Access Control (RBAC) project**, covering authentication, roles, permissions, dynamic route permissions, middleware, and CRUD APIs.

Before extending it, there are several important issues worth correcting:

### **Critical issues in the current implementation**

| Area                | Problem                                                                                                  |
| ------------------- | -------------------------------------------------------------------------------------------------------- |
| Admin registration  | Public `register-admin` endpoint allows unauthorized admin creation.                                     |
| Password generation | `Math.random()` is unsuitable for passwords; the provided expression also has a syntax error.            |
| Password delivery   | Sending temporary passwords through email is unsafe. Use a password setup link.                          |
| Authorization       | Missing router-permission records currently allow access (`return next()`), which is a fail-open design. |
| Resource ownership  | Post update/delete APIs don't verify post ownership or team permissions.                                 |
| User updates        | Role and permission updates need validation and privilege-escalation protection.                         |
| JWT                 | One-day access tokens and embedded authorization assumptions make revocation difficult.                  |
| Tenant isolation    | Queries are not tenant-scoped if this project is intended for multi-tenant use.                          |
| Permission changes  | Existing sessions need a reliable way to detect permission revocation.                                   |
| Audit logging       | Administrative permission changes should be auditable.                                                   |

### **What should we work on first?**

**Do you want me to review and rebuild this project step by step, correcting the security issues while preserving your 1–29 module sequence?**

Great. We'll rebuild the project **module by module, following your original 1–29 sequence**, but with production-oriented security practices.

We'll use:

- **Frontend:** React, React Router, Axios, Context API or Redux Toolkit.
- **Backend:** Node.js, Express.js.
- **Database:** MongoDB with Mongoose.
- **Authentication:** JWT access tokens and secure refresh-token sessions.
- **Authorization:** RBAC + granular permissions + resource-level authorization.

I'll explain each module with implementation, API endpoints, security considerations, and senior-level interview questions.

# **Project roadmap**

**Phase 1 – Foundation**

Starting now

1. Create User, Role and Permission models.
2. Register users and securely initialize the first admin.
3. Login with JWT.
4. Create Permission model and APIs.
5. Create authentication middleware and Profile API.

   **Phase 2 – Permissions and CRUD**

- Permission CRUD and admin protection.
- Category and Post APIs.
- User and Role management.
- Default permissions and permission assignment.

  **Phase 3 – Dynamic Authorization**
- Router Permission model.
- Dynamic route-permission management.
- Permission refresh and helper methods.
- Centralized permission middleware.

  **Phase 4 – React Integration**
- Auth Context / Redux.
- Protected routes.
- Permission-based components.
- Dynamic sidebar.
- Permission refresh and cross-tab synchronization.

  **Phase 5 – Production Security**
- Resource ownership and tenant isolation.
- Refresh-token rotation and revocation.
- Audit logging.
- Rate limiting, CSRF, XSS and security testing.

# **Module 1 – Create User, Role and Permission models**

First, let's establish the correct database structure.

## **1. Recommended project structure**

```plaintext
rbac-project/
│
├── config/
│   └── database.js
│
├── models/
│   ├── User.js
│   ├── Role.js
│   ├── Permission.js
│   ├── Category.js
│   ├── Post.js
│   ├── RouterPermission.js
│   └── AuditLog.js
│
├── controllers/
├── middleware/
├── routes/
├── services/
├── utils/
├── validators/
├── app.js
└── server.js
```

## **2. Permission model**

A permission represents one specific action in the application.

Examples:

- `user:create`
- `user:read`
- `user:update`
- `user:delete`
- `post:create`
- `post:update`
- `post:delete`
- `permission:manage`

`models/Permission.js`

```javascript

const mongoose = require("mongoose");

const permissionSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    resource: {
      type: String,
      required: true,
    },

    action: {
      type: String,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model(
  "Permission",
  permissionSchema
);

```

## **3. Role model**

A role contains multiple permissions.

Example:

**Admin**

All application permissions

Example permissions

`user:create` · `user:update` · `post:delete` · `permission:manage`

**Editor**\
`post:create` · `post:update` · `post:read`

**Viewer**\
`post:read` · `user:read`

`models/Role.js`

```javascript

const mongoose = require("mongoose");

const roleSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      unique: true,
      trim: true,
    },

    slug: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    description: {
      type: String,
      default: "",
    },

    permissions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Permission",
      },
    ],

    isSystemRole: {
      type: Boolean,
      default: false,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("Role", roleSchema);

```

## **4. User model**

A user can have multiple roles and additional direct permissions.

The effective permissions will be calculated by combining role permissions and direct permissions.

`models/User.js`

```javascript

const mongoose = require("mongoose");

const userSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },

    email: {
      type: String,
      required: true,
      unique: true,
      lowercase: true,
      trim: true,
    },

    password: {
      type: String,
      required: true,
      select: false,
    },

    roles: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Role",
      },
    ],

    directPermissions: [
      {
        type: mongoose.Schema.Types.ObjectId,
        ref: "Permission",
      },
    ],

    isActive: {
      type: Boolean,
      default: true,
    },

    authorizationVersion: {
      type: Number,
      default: 1,
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model("User", userSchema);

```

**Why&#x20;**`authorizationVersion`**?**

Suppose an administrator removes the `user:delete` permission from a user.

We increment their authorization version. This helps the backend identify stale authorization claims or cached permission data and force a refresh or reject stale credentials, depending on the authentication design.

## **5. Router Permission model**

This model maps an API route and HTTP method to a required permission.

`models/RouterPermission.js`

```javascript

const mongoose = require("mongoose");

const routerPermissionSchema = new mongoose.Schema(
  {
    route: {
      type: String,
      required: true,
    },

    method: {
      type: String,
      required: true,
      uppercase: true,
      enum: ["GET", "POST", "PUT", "PATCH", "DELETE"],
    },

    permission: {
      type: String,
      required: true,
    },

    isActive: {
      type: Boolean,
      default: true,
    },
  },
  { timestamps: true }
);

routerPermissionSchema.index(
  { route: 1, method: 1 },
  { unique: true }
);

module.exports = mongoose.model(
  "RouterPermission",
  routerPermissionSchema
);

```

For example:

| API              | Method | Permission    |
| ---------------- | ------ | ------------- |
| `/api/users`     | GET    | `user:read`   |
| `/api/users`     | POST   | `user:create` |
| `/api/users/:id` | PUT    | `user:update` |
| `/api/users/:id` | DELETE | `user:delete` |

Important: route permissions should be explicitly configured. An unknown or unmapped protected route must not automatically become accessible.

## **6. How the models relate**

**User**

Roles + direct permissions

**Role**

One or more assigned permissions

**Permission**

Resource + action

**RouterPermission**

Maps an API route and HTTP method to a required permission.

## **7. Important design decisions**

Before moving to registration and login:

1. Never allow public registration to create an Admin.
2. Never trust roles or permissions submitted by React.
3. Never return password hashes in API responses.
4. Protect role and permission changes with backend authorization.
5. Increment authorization versions when effective permissions change.
6. Use explicit permission checks for every protected operation.
7. Do not rely on frontend route protection as a security boundary.

**One additional point:** This first version uses a single-organization role model. If you later enable multiple tenants, roles and permission assignments should be scoped to the tenant rather than globally shared.

# **Your first implementation task**

Let's move to Module 2 and 3 after establishing these models.

**Module 2:** User registration with password hashing and default role assignment.

**Module 3:** Secure initial Admin creation without exposing a public Admin registration endpoint.

The next module will include complete Express controller, route, validation and service code, plus the React registration API integration.

# **Module 2 and 3 – User Registration and Secure Admin Creation**

We'll implement both modules with a clear separation:

- **Normal registration:** Anyone can register, but the backend assigns only the default `User` role.
- **Initial Admin creation:** Only an authorized deployment or setup process can create the first Admin. There will be no public Admin registration endpoint.
- **Password security:** Hash passwords using bcrypt. Never email users their actual password.

## **1. Registration flow**

**React Registration Form**

Name, email, password

**POST /api/auth/register**

Validate request data

**Node.js Registration Service**

Hash password + assign default User role

**MongoDB**

Save user with assigned role

## **2. Install dependencies**

```bash
npm install express mongoose bcrypt jsonwebtoken dotenv zod
npm install --save-dev nodemon
```

Example environment configuration:

```env
PORT=5000
MONGO_URI=mongodb://localhost:27017/rbac_project
ACCESS_SECRET=replace_with_a_long_random_secret
```

Keep secrets outside source control. Use a secrets manager in production.

## **3. Registration validation**

Create `validators/authValidator.js`.

```javascript

const { z } = require("zod");

const registerSchema = z.object({
  name: z.string().trim().min(2).max(80),
  email: z.string().trim().email().max(254),
  password: z.string().min(12).max(128),
});

module.exports = { registerSchema };

```

This validates incoming data before it reaches the database. Password length is enforced without imposing arbitrary composition rules.

## **4. Registration service**

Create `services/authService.js`.

```javascript

const bcrypt = require("bcrypt");
const User = require("../models/User");
const Role = require("../models/Role");

const registerUser = async ({ name, email, password }) => {
  const normalizedEmail = email.toLowerCase().trim();

  const existingUser = await User.findOne({
    email: normalizedEmail,
  });

  if (existingUser) {
    const error = new Error("Email is already registered");
    error.statusCode = 409;
    throw error;
  }

  // The role is selected by the server, never by the client.
  const defaultRole = await Role.findOne({
    slug: "user",
    isActive: true,
  });

  if (!defaultRole) {
    const error = new Error("Default role is not configured");
    error.statusCode = 500;
    throw error;
  }

  const hashedPassword = await bcrypt.hash(password, 12);

  const user = await User.create({
    name,
    email: normalizedEmail,
    password: hashedPassword,
    roles: [defaultRole._id],
    directPermissions: [],
  });

  return {
    id: user._id,
    name: user.name,
    email: user.email,
    roles: [defaultRole.name],
  };
};

module.exports = { registerUser };

```

**Important:** The database's unique email index is the final protection against concurrent duplicate registrations. The initial `findOne()` check improves the error message but cannot prevent a race by itself.

## **5. Registration controller**

Create `controllers/authController.js`.

```javascript

const { registerSchema } = require("../validators/authValidator");
const { registerUser } = require("../services/authService");

const register = async (req, res, next) => {
  try {
    const validation = registerSchema.safeParse(req.body);

    if (!validation.success) {
      return res.status(400).json({
        message: "Invalid registration data",
        errors: validation.error.flatten().fieldErrors,
      });
    }

    const user = await registerUser(validation.data);

    return res.status(201).json({
      message: "Registration successful",
      user,
    });
  } catch (error) {
    if (error.code === 11000) {
      return res.status(409).json({
        message: "Email is already registered",
      });
    }

    next(error);
  }
};

module.exports = { register };

```

## **6. Registration route**

Create `routes/authRoutes.js`.

```javascript

const express = require("express");
const { register } = require("../controllers/authController");

const router = express.Router();

router.post("/register", register);

module.exports = router;

```

In `app.js`:

```javascript

const express = require("express");
const authRoutes = require("./routes/authRoutes");

const app = express();

app.use(express.json({ limit: "20kb" }));

app.use("/api/auth", authRoutes);

app.use((err, req, res, next) => {
  console.error(err);

  res.status(err.statusCode || 500).json({
    message:
      err.statusCode && err.statusCode < 500
        ? err.message
        : "Internal server error",
  });
});

module.exports = app;

```

## **7. Seed the default User role**

Before registration can work, create the default role.

Create `scripts/seedRoles.js`.

```javascript

require("dotenv").config();

const mongoose = require("mongoose");
const Role = require("../models/Role");

async function seedRoles() {
  await mongoose.connect(process.env.MONGO_URI);

  await Role.updateOne(
    { slug: "user" },
    {
      $setOnInsert: {
        name: "User",
        slug: "user",
        description: "Default registered user",
        permissions: [],
        isSystemRole: true,
        isActive: true,
      },
    },
    { upsert: true }
  );

  console.log("Default User role is ready");

  await mongoose.disconnect();
}

seedRoles().catch(async (error) => {
  console.error(error);
  await mongoose.disconnect();
  process.exitCode = 1;
});

```

Run:

```bash
node scripts/seedRoles.js
```

## **8. Module 3 – Secure initial Admin creation**

Do not expose an endpoint such as:

```javascript
POST /api/auth/register-admin
```

Instead, create a command-line bootstrap script that an authorized operator runs during deployment.

Create `scripts/bootstrapAdmin.js`.

```javascript

require("dotenv").config();

const mongoose = require("mongoose");
const bcrypt = require("bcrypt");

const User = require("../models/User");
const Role = require("../models/Role");

async function bootstrapAdmin() {
  const { MONGO_URI, ADMIN_EMAIL, ADMIN_PASSWORD } = process.env;

  if (!MONGO_URI || !ADMIN_EMAIL || !ADMIN_PASSWORD) {
    throw new Error("Missing bootstrap environment variables");
  }

  await mongoose.connect(MONGO_URI);

  const email = ADMIN_EMAIL.toLowerCase().trim();

  // Never silently replace an existing administrator.
  const existingAdmin = await User.findOne({
    email,
  }).populate("roles");

  if (existingAdmin) {
    throw new Error("Admin account already exists");
  }

  let adminRole = await Role.findOne({
    slug: "admin",
  });

  if (!adminRole) {
    adminRole = await Role.create({
      name: "Admin",
      slug: "admin",
      description: "System administrator",
      permissions: [],
      isSystemRole: true,
      isActive: true,
    });
  }

  const hashedPassword = await bcrypt.hash(
    ADMIN_PASSWORD,
    12
  );

  await User.create({
    name: "System Administrator",
    email,
    password: hashedPassword,
    roles: [adminRole._id],
    directPermissions: [],
  });

  console.log("Initial Admin account created");
}

bootstrapAdmin()
  .catch(console.error)
  .finally(async () => {
    await mongoose.disconnect();
  });

```

Run this script only in a controlled environment with securely supplied environment variables:

```bash
ADMIN_EMAIL=admin@example.com \
ADMIN_PASSWORD='your-strong-unique-password' \
node scripts/bootstrapAdmin.js
```

For production, also protect this process with deployment access controls, and avoid keeping the password in shell history or logs. The script should be run once; subsequent administrator creation should go through an authenticated, audited administrative workflow.

## **9. React registration integration**

Install Axios:

```bash
npm install axios
```

Create `services/api.js`:

```javascript
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:5000/api",
  timeout: 10000,
});

export default api;
```

Create `Register.jsx`:

```javascript

import { useState } from "react";
import api from "./services/api";

export default function Register() {
  const [form, setForm] = useState({
    name: "",
    email: "",
    password: "",
  });

  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState("");

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    try {
      const response = await api.post(
        "/auth/register",
        form
      );

      setMessage(response.data.message);

      setForm({
        name: "",
        email: "",
        password: "",
      });
    } catch (error) {
      setMessage(
        error.response?.data?.message ||
        "Registration failed"
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit}>
      <input
        name="name"
        placeholder="Name"
        value={form.name}
        onChange={handleChange}
        required
      />

      <input
        name="email"
        type="email"
        placeholder="Email"
        value={form.email}
        onChange={handleChange}
        required
      />

      <input
        name="password"
        type="password"
        placeholder="Password"
        value={form.password}
        onChange={handleChange}
        minLength={12}
        required
      />

      <button disabled={loading}>
        {loading ? "Registering..." : "Register"}
      </button>

      {message && <p>{message}</p>}
    </form>
  );
}

```

## **10. Test the registration API**

Expected result

**Request**

```http
POST /api/auth/register
Content-Type: application/json
```

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "StrongPassword123"
}
```

**Response – 201 Created**

```json
{
  "message": "Registration successful",
  "user": {
    "id": "675abc123",
    "name": "John",
    "email": "john@example.com",
    "roles": ["User"]
  }
}
```

The client cannot choose `Admin` by sending this:

```json
{
  "name": "John",
  "email": "john@example.com",
  "password": "StrongPassword123",
  "roles": ["Admin"],
  "permissions": ["*"]
}
```

The backend ignores those extra fields because the validation schema accepts only the registration fields.

## **11. Senior-level security checklist**

Before moving on, remember these additional production requirements:

- Rate-limit registration and login endpoints.
- Add email verification and account activation.
- Use generic authentication errors where appropriate.
- Use HTTPS.
- Add CSRF protection if authentication uses cookies.
- Never return password hashes or sensitive user fields.
- Protect the initial admin bootstrap process.
- Add monitoring for repeated registration attempts.

## **Module 2 and 3 – Interview questions**

1. Why should the backend assign the default role instead of accepting a role from React?
2. Why is checking whether an email exists before inserting insufficient to prevent duplicates?
3. Why should initial Admin creation be a deployment operation rather than a public API?
4. How would you prevent two administrators from simultaneously creating conflicting role assignments?
5. What happens if the default User role is deleted while registration requests are running?

**Next: Module 4 – User Login with JWT Token.**

We'll implement password verification, access-token generation, refresh-token handling, secure cookies, and login response design.

# **Module 2 and 3 – Interview Answers**

These are senior-level answers you can use in a Full Stack Developer interview.

## **1. Why should the backend assign the default role instead of accepting a role from React?**

**Answer:**

React runs on the client side, so users can modify request payloads using browser DevTools or tools such as Postman.

If the backend accepts roles directly from React, a user could modify the request:

```json
{
  "name": "John",
  "email": "john@example.com",
  "role": "Admin"
}
```

This could result in privilege escalation.

**Solution:**

- Accept only name, email and password during public registration.
- Backend independently assigns the default `User` role.
- Only authorized administrative APIs can change roles.
- Validate role assignments on the backend.

```javascript
const user = await User.create({
  name,
  email,
  password: hashedPassword,
  roles: [defaultUserRole._id],
});
```

**Interview conclusion:** The frontend can request an operation, but the backend must decide whether that operation is authorized.

## **2. Why is checking whether an email exists before inserting insufficient to prevent duplicates?**

**Answer:**

This is a database concurrency problem called a race condition.

Imagine two registration requests arrive simultaneously.

**Request A and Request B**

**Request A**

1. Check email
2. Email not found
3. Insert user

**Request B**

1. Check email
2. Email not found
3. Insert user

Potential duplicate registration

Both requests can pass the initial check before either inserts the record.

**Solution: Database unique index**

```javascript
email: {
  type: String,
  required: true,
  unique: true,
  lowercase: true,
  trim: true,
}
```

Handle MongoDB duplicate-key error:

```javascript
if (error.code === 11000) {
  return res.status(409).json({
    message: "Email already registered",
  });
}
```

**Interview conclusion:** Application-level validation improves user experience, but database constraints guarantee uniqueness under concurrent requests.

## **3. Why should initial Admin creation be a deployment operation rather than a public API?**

**Answer:**

A public Admin registration endpoint creates a critical security vulnerability.

An attacker could call:

```http
POST /api/auth/register-admin
```

If the endpoint is not properly protected, they could create an administrator account.

**Solution:**

Use a controlled bootstrap script.

```javascript
const bootstrapAdmin = async () => {
  const adminExists = await User.exists({
    roles: adminRole._id,
  });

  if (adminExists) {
    throw new Error("Initial Admin already exists");
  }

  await User.create({
    name: "System Admin",
    email: process.env.ADMIN_EMAIL,
    password: await bcrypt.hash(
      process.env.ADMIN_PASSWORD,
      12
    ),
    roles: [adminRole._id],
  });
};
```

For production, make bootstrap execution atomic or serialize it, and restrict execution to authorized deployment operators.

After initialization, Admin creation should happen through an authenticated and audited administrative workflow.

**Interview conclusion:** Privileged account initialization must be controlled, auditable and unavailable to anonymous users.

## **4. How would you prevent two administrators from simultaneously creating conflicting role assignments?**

**Answer:**

This is another concurrency problem.

Suppose two administrators simultaneously assign different roles to the same user:

- Admin A assigns `Manager`.
- Admin B assigns `Viewer`.

If both perform read-modify-write operations, one update could overwrite the other.

**Solution depends on the business requirement.**

**Approach A – Atomic MongoDB update**

If roles should be added without replacing existing roles:

```javascript
await User.updateOne(
  { _id: userId },
  {
    $addToSet: {
      roles: roleId,
    },
    $inc: {
      authorizationVersion: 1,
    },
  }
);
```

`$addToSet` prevents duplicate role IDs.

**Approach B – Optimistic concurrency control**

If administrators are replacing the entire role list, use a version field.

```javascript
const result = await User.updateOne(
  {
    _id: userId,
    __v: expectedVersion,
  },
  {
    $set: {
      roles: newRoles,
    },
    $inc: {
      __v: 1,
      authorizationVersion: 1,
    },
  }
);

if (result.modifiedCount === 0) {
  return res.status(409).json({
    message: "User roles changed. Reload and retry.",
  });
}
```

This prevents silent overwrites.

For more complex operations involving multiple documents, use MongoDB transactions.

**Interview conclusion:** Use atomic database operations for simple updates and optimistic concurrency or transactions for conflicting multi-document operations.

## **5. What happens if the default User role is deleted while registration requests are running?**

**Answer:**

A registration request might fail because the default role no longer exists.

This could create inconsistent behavior, especially if role deletion and registration happen concurrently.

**Solution:**

1. Mark system roles as protected.
2. Prevent normal Admin APIs from deleting system roles.
3. Validate the default role is active before registration.
4. Use a database transaction when role assignment requires multiple writes.
5. If the default role is unavailable, fail registration safely instead of creating a user without the required role.

Example:

```javascript
const defaultRole = await Role.findOne({
  slug: "user",
  isSystemRole: true,
  isActive: true,
});

if (!defaultRole) {
  throw new Error(
    "Registration is temporarily unavailable"
  );
}
```

For stronger guarantees, coordinate role deactivation and registration using a transaction or an appropriate database locking/versioning strategy.

**Interview conclusion:** System roles should be protected configuration, not ordinary records that administrators can accidentally delete.

# **Module 4 – User Login with JWT**

Now let's implement the login architecture.

## **1. Login architecture**

**React Login**

Email + Password

**POST /api/auth/login**

**Backend Authentication**

Find user + verify password + account status

**Access token**

Short-lived, held in frontend memory

**Refresh token**

HttpOnly Secure cookie

**React Auth State**

User profile + permissions + authentication status

## **2. Login request**

```http
POST /api/auth/login
Content-Type: application/json
```

```json
{
  "email": "john@example.com",
  "password": "StrongPassword123"
}
```

## **3. Login service**

The backend should:

1. Find the user.
2. Verify the password hash.
3. Check whether the account is active.
4. Load current roles and permissions.
5. Create a short-lived access token.
6. Create a refresh-token session.
7. Return the access token and set the refresh cookie.

A production implementation should store only a hash of the refresh token in the database and rotate it on refresh.

**Token design:**

| Property   | Access token           | Refresh token                  |
| ---------- | ---------------------- | ------------------------------ |
| Lifetime   | 5–15 minutes           | Longer, e.g. days              |
| Storage    | Frontend memory        | HttpOnly cookie                |
| Purpose    | API authorization      | Obtain new access token        |
| Rotation   | Usually no             | Yes                            |
| Revocation | Session/version checks | Server-side session revocation |

The refresh-token endpoint must also implement CSRF protection when using cookies. Use a token-family/session model to detect refresh-token reuse.

I suggest implementing the login controller and refresh-token service next, with the exact database session model and Axios refresh interceptor.

## **Your next interview challenge**

**Scenario: Simultaneous login refresh**

A user opens the application in two browser tabs.

1. Both tabs use the same login session.
2. The access token expires.
3. Both tabs make API requests simultaneously.
4. Both receive `401 Unauthorized`.
5. Both attempt to refresh the token.
6. The backend rotates the refresh token.

**Question:** How would you prevent two simultaneous refresh requests from invalidating each other's sessions, while ensuring both tabs continue working without forcing another login?

This tests refresh-token rotation, race conditions, Web Locks, BroadcastChannel and backend idempotency.

# **Senior React + Node.js Interview Answer**

The main problem is a **refresh-token rotation race condition**.

Both browser tabs share the same authentication session and refresh cookie. If both tabs attempt refresh simultaneously, one request may rotate the refresh token while the other request tries to use the old token.

If the backend treats the second request as malicious token reuse, it might revoke the entire session and force the user to log in again.

I would solve this using **three layers: frontend coordination, backend idempotency, and database atomicity.**

## **1. Understand the race condition**

**Browser Tab A**

Refresh request

**Browser Tab B**

Refresh request

**Backend receives both requests**

Both present refresh token R1.

**Tab A**

Success

R1 → R2

**Tab B**

Potential failure

R1 already rotated

The backend must distinguish a legitimate concurrent retry from actual refresh-token theft.

## **2. Frontend solution – Web Locks API**

Use the Web Locks API to ensure only one tab performs the refresh operation at a time.

```javascript
async function refreshAccessToken() {
  return navigator.locks.request(
    "auth-refresh-lock",
    async () => {
      // Check whether another tab already refreshed.
      if (authStore.getAccessToken()) {
        return authStore.getAccessToken();
      }

      const response = await api.post(
        "/auth/refresh",
        {},
        { withCredentials: true }
      );

      const newToken = response.data.accessToken;

      authStore.setAccessToken(newToken);

      return newToken;
    }
  );
}
```

**Important correction:** Checking only whether an access token exists is insufficient. It may still be expired. Maintain an expiry timestamp or token generation/version and verify that another tab has published a newer, valid token since the original request failed.

Also, don't store access tokens in localStorage just to share them between tabs. Each tab can obtain its own access token through the shared refresh cookie.

## **3. Cross-tab communication – BroadcastChannel**

After Tab A successfully refreshes the token, it can notify Tab B.

```javascript
const authChannel = new BroadcastChannel("auth-channel");

authChannel.postMessage({
  type: "TOKEN_REFRESHED",
  tokenVersion: 12,
});
```

Tab B listens:

```javascript
authChannel.onmessage = (event) => {
  if (event.data.type === "TOKEN_REFRESHED") {
    authStore.updateTokenVersion(
      event.data.tokenVersion
    );
  }
};
```

The receiving tab can retry its failed API request after obtaining a valid access token.

**Security rule:** Never broadcast refresh tokens or session cookies. Prefer broadcasting only a token version or notification. If the access token is shared through a message, understand that every same-origin script able to access that channel may receive it.

## **4. Backend solution – Atomic refresh-token rotation**

Frontend locking is helpful, but it is not sufficient.

Consider:

- Web Locks are unavailable in some browsers.
- A tab can crash during refresh.
- Requests can come from multiple devices.
- Network retries can duplicate requests.

Therefore, the backend must handle concurrency safely.

Use a session model:

```javascript
const SessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
  },

  refreshTokenHash: {
    type: String,
    required: true,
  },

  tokenVersion: {
    type: Number,
    default: 1,
  },

  revokedAt: {
    type: Date,
    default: null,
  },

  expiresAt: {
    type: Date,
    required: true,
  },
});
```

### **Atomic rotation**

The backend should conditionally update the session only if the presented token hash is still current.

Conceptually:

```javascript
const session = await Session.findOneAndUpdate(
  {
    _id: sessionId,
    refreshTokenHash: oldTokenHash,
    revokedAt: null,
    expiresAt: { $gt: new Date() },
  },
  {
    $set: {
      refreshTokenHash: newTokenHash,
    },
    $inc: {
      tokenVersion: 1,
    },
  },
  {
    new: true,
  }
);
```

Only one request can successfully rotate the same old token.

However, this alone does not solve the second request. The second request needs a safe way to recover the result of the first rotation.

## **5. Backend solution – Idempotent refresh handling**

I would introduce a short-lived refresh-operation record.

For example:

| Field             | Purpose                      |
| ----------------- | ---------------------------- |
| sessionId         | Identify the session         |
| operationId       | Identify the refresh attempt |
| oldTokenHash      | Identify the previous token  |
| newTokenHash      | Identify the rotated token   |
| encryptedResponse | Recover the same response    |
| expiresAt         | Limit recovery window        |

The backend workflow:

1. Receive refresh request.
2. Validate the refresh token.
3. Check whether this refresh operation was already processed.
4. If processed, return the same rotation result within the permitted retry window.
5. Otherwise, atomically rotate the token and save the operation result.
6. Return the new access token and set the new refresh cookie.

The operation record and session rotation should be committed in the same MongoDB transaction.

**Important:** Don't store raw refresh tokens in the operation record. If a retry needs the original newly issued refresh token, store its encrypted response temporarily with strict access controls and a short expiry. An alternative is a carefully designed token-family grace protocol.

Also, bind retries to the session and operation identity. Do not treat every presentation of an old token as a legitimate retry.

## **6. Axios interceptor – Retry failed API requests**

The React application should coordinate refresh and retry requests.

```javascript
api.interceptors.response.use(
  (response) => response,

  async (error) => {
    const originalRequest = error.config;

    if (
      error.response?.status === 401 &&
      !originalRequest._retry &&
      !originalRequest.url?.includes("/auth/refresh")
    ) {
      originalRequest._retry = true;

      try {
        const token = await refreshAccessToken();

        originalRequest.headers.Authorization =
          `Bearer ${token}`;

        return api(originalRequest);
      } catch (refreshError) {
        authStore.clearAuth();

        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
```

For a production implementation, also:

- Avoid retrying indefinitely.
- Exclude login and refresh endpoints.
- Don't automatically retry non-idempotent mutations unless they use an idempotency key.
- Handle refresh failure consistently across tabs.
- Ensure the refresh operation itself is never intercepted recursively.

## **7. Complete architecture**

**Tab A + Tab B**

Both receive 401

**Web Locks**

One tab performs refresh

**Backend atomic rotation**

Session update + idempotency record

**New access token + rotated refresh cookie**

**BroadcastChannel notification**

Other tab learns that authentication changed

Both tabs retry their API requests

## **8. Interview-ready conclusion**

I would implement Web Locks to coordinate refresh requests across tabs, BroadcastChannel to notify other tabs, and atomic refresh-token rotation with backend idempotency to handle duplicate requests safely.

The backend remains the source of truth. Frontend coordination improves efficiency, but security must never depend on browser locking.

## **Next senior-level challenge**

**Scenario: Refresh token theft detection**

A legitimate user logs in from their laptop. The refresh token is stolen by an attacker.

1. The legitimate user refreshes and receives a new token.
2. The attacker later presents the old refresh token.
3. The backend detects that the token has already been rotated.
4. The legitimate user is still actively using the application.

**Question:** How would you detect token reuse, revoke the compromised session safely, and avoid unnecessarily logging the user out from their other devices?

This tests refresh-token families, reuse detection, session revocation, device-level sessions and security auditing.

# **Senior-Level Answer: Refresh Token Theft Detection**

I would implement **refresh-token rotation with token-family tracking, reuse detection, device-level session revocation, and security auditing**.

The most important design decision is:

**Revoke the compromised device session, not every session belonging to the user.**

For example, if the user's laptop session is compromised, their mobile-device session should remain active unless there is evidence of broader account compromise.

## **1. Understand refresh-token families**

Every login session gets its own refresh-token family.

Example:

**Laptop – Session A**

1. **R1 issued**

   Active
2. **R1 rotated to R2**

   R1 becomes invalid.
3. **R2 rotated to R3**

   R2 becomes invalid.
4. **Attacker presents R1**

   Reuse detected
5. **Revoke Laptop Session A**

   R3 can no longer refresh.

**Mobile – Session B**

Independent session

Still active

The backend must associate each refresh token with its session and token family.

## **2. Database design**

I would maintain a separate session record for each device login.

**Session model**

```javascript
const SessionSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "User",
    required: true,
    index: true,
  },

  familyId: {
    type: String,
    required: true,
    unique: true,
  },

  refreshTokenHash: {
    type: String,
    required: true,
  },

  tokenVersion: {
    type: Number,
    default: 1,
  },

  revokedAt: {
    type: Date,
    default: null,
  },

  revokeReason: String,

  expiresAt: {
    type: Date,
    required: true,
  },

  lastUsedAt: Date,
  deviceName: String,
  createdAt: {
    type: Date,
    default: Date.now,
  },
});
```

For a production implementation, I would also maintain a refresh-token history or token-family record so that previously rotated token hashes can be recognized.

Never store raw refresh tokens in this history.

## **3. How to detect token reuse**

Suppose the legitimate user has already rotated:

```plaintext
R1 → R2 → R3
```

The database stores the current hash of R3, while the history records that R1 and R2 were previously used.

The attacker presents R1.

Backend checks:

1. Is the refresh token cryptographically valid?
2. Which session and token family does it belong to?
3. Is it the current token?
4. Has it already been consumed?
5. Is the session revoked or expired?

If R1 is a known, previously consumed token and the request is not an authorized retry within the concurrency grace protocol, this is a reuse event.

**Important distinction:** An unknown or invalid token is not automatically proof of theft. A known, consumed token provides stronger evidence of reuse.

## **4. Revoke the compromised session atomically**

When reuse is confirmed:

```javascript
await Session.updateOne(
  {
    _id: sessionId,
    revokedAt: null,
  },
  {
    $set: {
      revokedAt: new Date(),
      revokeReason: "REFRESH_TOKEN_REUSE",
    },
  }
);
```

Also:

- Revoke the current refresh token.
- Invalidate access associated with that session.
- Record a security audit event.
- Notify the user through an appropriate security notification channel.

For strong consistency, session revocation and the security event should be committed together using a MongoDB transaction or a transactional outbox.

## **5. How to invalidate the access token immediately**

One important problem remains.

The attacker might already have an access token issued before the refresh-token reuse was detected.

JWTs are normally stateless, so revoking the refresh token alone does not invalidate an already-issued access token.

I would include a session identifier (`sid`) in the access token.

Example JWT claims:

```javascript
const accessToken = jwt.sign(
  {
    sub: user._id.toString(),
    sid: session._id.toString(),
  },
  ACCESS_SECRET,
  {
    expiresIn: "10m",
    issuer: "my-auth-service",
    audience: "my-api",
    algorithm: "HS256",
  }
);
```

For sensitive API operations, middleware checks whether the associated session is still active.

```javascript
const session = await Session.findOne({
  _id: decoded.sid,
  userId: decoded.sub,
  revokedAt: null,
  expiresAt: { $gt: new Date() },
});

if (!session) {
  return res.status(401).json({
    message: "Session expired or revoked",
  });
}
```

For performance, session status can be cached in Redis, but revocation events must invalidate the cache reliably. Sensitive operations should use sufficiently fresh authoritative session state.

## **6. Why not revoke every device session?**

Consider this situation:

| Device | Session   | Status      |
| ------ | --------- | ----------- |
| Laptop | Session A | Compromised |
| Mobile | Session B | Legitimate  |
| Tablet | Session C | Legitimate  |

Revoking every session would unnecessarily disrupt the user's other devices.

Instead:

```javascript
await Session.updateOne(
  {
    _id: compromisedSessionId,
    userId,
  },
  {
    $set: {
      revokedAt: new Date(),
      revokeReason: "REFRESH_TOKEN_REUSE",
    },
  }
);
```

Only the compromised session is revoked.

However, if there is evidence that the account credentials themselves are compromised, I would escalate the response:

- Require password reset.
- Revoke all sessions if justified.
- Require MFA verification.
- Notify the account owner.
- Review recent account activity.

## **7. Audit logging**

Every reuse detection event should be recorded.

Example:

```javascript
await AuditLog.create({
  userId,
  sessionId,
  event: "REFRESH_TOKEN_REUSE",
  severity: "HIGH",
  timestamp: new Date(),
  metadata: {
    deviceName: session.deviceName,
    reason: "Previously rotated token presented",
  },
});
```

Never log raw refresh tokens, passwords, or complete authentication headers.

An audit event should help security teams answer:

- Which session was compromised?
- When was reuse detected?
- Which device was associated with the session?
- Was the session revoked?
- Were any sensitive operations performed?

## **8. Important production consideration: concurrency versus theft**

There is one tricky edge case.

A legitimate browser can accidentally submit the same old refresh token twice because of:

- Simultaneous browser tabs.
- Network retries.
- Request timeouts.
- Lost responses.

Therefore, **every old-token presentation must not automatically trigger session revocation**.

I would distinguish:

| Situation                                                    | Backend behavior                  |
| ------------------------------------------------------------ | --------------------------------- |
| Duplicate request with same operation ID within retry window | Return the original result safely |
| Previously rotated token outside permitted retry conditions  | Treat as suspected reuse          |
| Unknown or malformed token                                   | Reject and log appropriately      |
| Revoked session token                                        | Reject and monitor                |

The idempotency protocol must be designed so that a duplicate legitimate request can recover the original result without allowing an attacker to use a stolen token indefinitely.

## **9. Complete architecture**

**Refresh request received**

**Validate token + identify session family**

**Current token**

Valid

Rotate token.

**Previously consumed token**

Reuse detected

Check retry protocol.

**Revoke compromised session**

Invalidate session-bound access tokens and record audit event

Other device sessions remain active

## **Interview-ready conclusion**

"I would implement refresh-token rotation with token-family tracking and store only hashed refresh tokens. When a previously consumed token is presented outside the legitimate retry protocol, I would identify and revoke its specific device session atomically.

I would bind access tokens to session IDs and validate session status for sensitive APIs, ensuring that already-issued access tokens cannot continue operating after revocation. Other device sessions would remain active unless there is evidence of broader account compromise. Finally, I would record security audit events and notify the user."

# **Next challenge – Senior-level authentication architecture**

**Scenario: Administrator changes a user's role while the user is logged in.**

A user logs in with the `Manager` role.

Their access token contains:

```json
{
  "sub": "user123",
  "role": "Manager",
  "permissions": [
    "users:read",
    "users:update",
    "reports:read"
  ]
}
```

An administrator changes their role from `Manager` to `Viewer`.

However:

- The user's browser is still open.
- The existing access token is not expired.
- React still displays Manager-only buttons.
- The user attempts to call `PUT /api/users/456`.

**Question:** How would you immediately enforce the new permissions without requiring the user to log out and log in again?

This tests authorization versioning, permission caching, JWT claims, real-time updates and backend enforcement.

# **Senior-Level Answer: Immediate Role and Permission Revocation**

I would implement **authorization versioning, server-side permission validation, cache invalidation, and real-time frontend synchronization**.

The most important principle:

**A JWT proves authentication, but its permission claims must not be treated as permanently authoritative.**

When an administrator changes a user's role, the backend must immediately enforce the new permissions—even if the existing access token has not expired.

## **1. Understand the problem**

Initially, the user has:

```json
{
  "sub": "user123",
  "role": "Manager",
  "authVersion": 5
}
```

The administrator changes the role:

```plaintext
Manager → Viewer
```

But the existing JWT still contains the old permissions.

If the backend trusts those old permissions, the user can continue performing Manager operations.

We need a mechanism to invalidate stale authorization information.

## **2. Solution – Authorization versioning**

Add an `authorizationVersion` field to the User model.

```javascript
const UserSchema = new mongoose.Schema({
  name: String,
  email: String,

  roles: [{
    type: mongoose.Schema.Types.ObjectId,
    ref: "Role",
  }],

  authorizationVersion: {
    type: Number,
    default: 1,
  },
});
```

When the user logs in, include the current version in the access token.

```javascript
const accessToken = jwt.sign(
  {
    sub: user._id.toString(),
    sid: session._id.toString(),
    authVersion: user.authorizationVersion,
  },
  ACCESS_SECRET,
  {
    expiresIn: "10m",
    issuer: "auth-service",
    audience: "my-api",
    algorithm: "HS256",
  }
);
```

Notice that I would avoid putting a large, authoritative permission list inside the JWT.

The backend can retrieve current permissions from the database or a properly invalidated cache.

## **3. Administrator changes the role**

When an administrator changes the user's role, update the role assignment and increment the authorization version atomically.

```javascript
await User.updateOne(
  {
    _id: userId,
  },
  {
    $set: {
      roles: [viewerRoleId],
    },
    $inc: {
      authorizationVersion: 1,
    },
  }
);
```

Now:

| Property                 | Before  | After  |
| ------------------------ | ------- | ------ |
| Role                     | Manager | Viewer |
| Authorization version    | 5       | 6      |
| Existing JWT version     | 5       | 5      |
| Current database version | 5       | 6      |

The existing JWT is now stale.

For production, role assignment changes, version increments and the corresponding audit/outbox event should be committed atomically.

## **4. Backend authorization middleware**

Every protected request must validate the current authorization version.

Example:

```javascript
const authorize = async (req, res, next) => {
  try {
    const token = req.headers.authorization?.split(" ")[1];

    if (!token) {
      return res.status(401).json({
        message: "Authentication required",
      });
    }

    const decoded = jwt.verify(token, ACCESS_SECRET, {
      algorithms: ["HS256"],
      issuer: "auth-service",
      audience: "my-api",
    });

    const user = await User.findById(decoded.sub)
      .populate("roles");

    if (!user || !user.isActive) {
      return res.status(401).json({
        message: "Invalid user session",
      });
    }

    if (
      decoded.authVersion !== user.authorizationVersion
    ) {
      return res.status(401).json({
        code: "AUTHORIZATION_CHANGED",
        message: "Your permissions have changed",
      });
    }

    req.user = user;

    next();
  } catch (error) {
    return res.status(401).json({
      message: "Unauthorized",
    });
  }
};
```

**Important distinction:** A stale authorization version does not mean the user is unauthenticated. In a production API, I would preferably return `403 Forbidden` with a specific machine-readable code such as `AUTHORIZATION_CHANGED`, or use a dedicated authorization-context refresh response. The client should refresh its permissions, not necessarily log out.

The permission check itself must use current server-side permissions.

## **5. Backend checks actual permissions**

After validating the authorization context, check the required permission.

```javascript
const requirePermission = (permission) => {
  return async (req, res, next) => {
    const permissions = await getCurrentPermissions(
      req.user._id
    );

    if (!permissions.includes(permission)) {
      return res.status(403).json({
        code: "FORBIDDEN",
        message: "Insufficient permissions",
      });
    }

    next();
  };
};
```

Apply it to the API:

```javascript
router.put(
  "/users/:id",
  authenticate,
  requirePermission("users:update"),
  updateUser
);
```

The important part is that `getCurrentPermissions()` must not return stale cached data.

Also, the controller must check resource-level authorization. Having `users:update` does not automatically mean the user can update every user record.

## **6. Permission cache invalidation**

In an enterprise application, checking MongoDB on every API request can be expensive.

I would use Redis for permission caching.

Example cache key:

```plaintext
user:123:permissions:version:6
```

When the administrator changes the role:

1. Increment `authorizationVersion`.
2. Publish an authorization-changed event through a transactional outbox.
3. Invalidate old permission cache entries.
4. Update or rebuild the current permission cache.
5. Notify connected application instances.

Even if an invalidation message is missed, the cache lookup must validate the current authorization version. For strict immediate revocation, use an authoritative version check or strongly consistent mechanism rather than relying exclusively on asynchronous Pub/Sub.

## **7. React – Real-time permission updates**

The backend can notify the browser using WebSockets or Server-Sent Events.

Example event:

```json
{
  "type": "AUTHORIZATION_CHANGED",
  "authorizationVersion": 6
}
```

React listens:

```javascript
useEffect(() => {
  const socket = new WebSocket(
    "wss://api.example.com/auth-events"
  );

  socket.onmessage = async (event) => {
    const message = JSON.parse(event.data);

    if (message.type === "AUTHORIZATION_CHANGED") {
      await refreshAuthorizationContext();
    }
  };

  return () => socket.close();
}, []);
```

The event should identify the affected session or user securely, and the server must authenticate and authorize the WebSocket connection.

Do not send sensitive permission data unnecessarily through the notification.

## **8. React refreshes its permission state**

After receiving the notification, React requests the latest authorization context.

```javascript
const refreshAuthorizationContext = async () => {
  const response = await api.get("/auth/me");

  setAuthState((previous) => ({
    ...previous,
    user: response.data.user,
    permissions: response.data.permissions,
    authorizationVersion:
      response.data.authorizationVersion,
  }));
};
```

The UI automatically updates:

```javascript
{permissions.includes("users:update") && (
  <button onClick={updateUser}>
    Update User
  </button>
)}
```

The Manager-only button disappears after the updated permission state is received.

However, hiding the button is only a user-experience improvement. The backend still enforces the permission independently.

## **9. What if the WebSocket notification is missed?**

This is an important senior-level consideration.

Real-time notifications are not guaranteed delivery.

I would use multiple safeguards:

- Validate authorization on every protected backend request.
- Refresh authorization context when the API reports `AUTHORIZATION_CHANGED`.
- Revalidate when the browser tab becomes active.
- Periodically refresh the authorization context where appropriate.
- Reconnect WebSockets and fetch the latest authorization context after reconnecting.

Therefore, even if React continues displaying an outdated button, the backend rejects the unauthorized operation.

## **10. Complete architecture**

**Administrator changes Manager → Viewer**

**MongoDB transaction**

Update role + increment authorizationVersion

**Cache invalidation + authorization event**

**Backend**\
Reject stale authorization and enforce current permissions.

**React**\
Receive notification and refresh permissions.

User remains logged in as Viewer

## **11. Important banking-level consideration: In-flight requests**

There is one more issue.

Suppose the user starts a sensitive operation while still a Manager, and an administrator revokes that permission before the operation commits.

Checking permissions only when the HTTP request first arrives may not be sufficient.

For sensitive operations, authorization must be validated at the transaction's commit boundary, or coordinated with revocation using an appropriate locking/versioning strategy.

For example, a financial transfer should not commit using an authorization decision that became invalid before its commit point.

## **Interview-ready conclusion**

"I would use authorization versioning to detect stale JWT authorization context. Every role or permission change increments the user's authorization version. Backend middleware validates that version and retrieves current permissions rather than trusting old JWT claims.

I would combine this with Redis cache invalidation and WebSocket notifications so React can refresh its permission state immediately. If a notification is missed, backend validation still protects the API. The user remains authenticated, but their newly restricted permissions take effect."

# **Next challenge – Advanced RBAC and distributed authorization**

**Scenario: Permission revoked during an API request**

A Manager starts an API request to update a sensitive banking record.

At the same time:

1. The administrator revokes `records:update`.
2. The authorization service updates the user's permission version.
3. The API request has already passed authentication middleware.
4. The database update has not yet committed.
5. The permission-revocation event reaches the API service after a delay.

**Question:** How would you guarantee that the database update cannot commit using an authorization decision that was revoked before the transaction committed?

This tests transaction isolation, authorization consistency, distributed locking, version checks and time-of-check-to-time-of-use (TOCTOU) vulnerabilities.

# **Senior-Level Answer: Permission Revocation During an API Request**

This is a **TOCTOU (Time-of-Check to Time-of-Use) vulnerability**.

The API checks whether the user has permission at request time, but that permission can be revoked before the database transaction commits.

For a banking application, checking permissions only in authentication middleware is insufficient.

My approach would be:

**Make authorization validation and the sensitive database update participate in the same consistency boundary.**

There is an important distinction: a delayed event, Redis cache invalidation, or WebSocket notification cannot independently guarantee immediate revocation.

## **1. Understand the race condition**

**API Service**

Request A

**Admin Service**

Request B

1. API verifies `records:update`.
2. Admin revokes `records:update`.
3. Authorization version changes from 5 to 6.
4. API continues using its previous authorization decision.
5. API commits the database update.

Unauthorized update committed

The problem is that the API's initial authorization decision became stale.

## **2. Solution A – Authorization versioning**

Maintain an authorization version for each user.

```javascript
{
  _id: "user123",
  roles: ["Manager"],
  authorizationVersion: 5
}
```

The API reads version 5 when authorization succeeds.

When the administrator revokes the permission:

```javascript
await User.updateOne(
  { _id: userId },
  {
    $inc: {
      authorizationVersion: 1
    }
  }
);
```

The current version becomes 6.

However, simply checking the version once at the beginning of the request does not solve the race condition.

We must validate it at the database transaction boundary.

## **3. Solution B – Transactional authorization validation**

If authorization data and the sensitive resource are stored in the same MongoDB deployment, use a transaction.

Conceptually:

```javascript
const session = await mongoose.startSession();

try {
  await session.withTransaction(async () => {
    const user = await User.findOne({
      _id: userId,
      authorizationVersion: expectedVersion,
      isActive: true,
    }).session(session);

    if (!user) {
      throw new Error("AUTHORIZATION_CHANGED");
    }

    const permissions = await getCurrentPermissions(
      userId,
      session
    );

    if (!permissions.includes("records:update")) {
      throw new Error("FORBIDDEN");
    }

    await BankingRecord.updateOne(
      {
        _id: recordId,
        tenantId,
      },
      {
        $set: {
          status: "UPDATED",
        },
      },
      { session }
    );
  });
} finally {
  await session.endSession();
}
```

This is a useful starting point, but there is a subtle issue:

**MongoDB snapshot transactions alone do not guarantee that a concurrent permission revocation conflicts with an already-running transaction.**

If the transaction only reads the user record and writes a different banking record, both operations might succeed using different snapshots.

We need an actual serialization mechanism.

## **4. Solution C – Shared authorization guard with write conflict**

For strict revocation ordering, both the authorization revocation and sensitive operation must contend on the same database record.

For example, introduce an authorization guard:

```javascript
{
  _id: "user123",
  authorizationVersion: 5,
  active: true
}
```

The sensitive operation performs a conditional write to this guard inside its transaction:

```javascript
const guard = await AuthorizationGuard.updateOne(
  {
    _id: userId,
    authorizationVersion: expectedVersion,
    active: true,
  },
  {
    $inc: {
      operationSequence: 1,
    },
  },
  { session }
);

if (guard.modifiedCount !== 1) {
  throw new Error("AUTHORIZATION_CHANGED");
}
```

The administrator's revocation must update that same guard record:

```javascript
await AuthorizationGuard.updateOne(
  {
    _id: userId,
    authorizationVersion: currentVersion,
  },
  {
    $inc: {
      authorizationVersion: 1,
    },
  }
);
```

Now both operations write the same document.

**Shared authorization guard**

**Sensitive API**

Conditional guard write + record update

**Admin revocation**

Increment authorization version

**Database write conflict / serialization**

Only one transaction can win the conflicting update

**Possible outcomes**

- API wins first: its operation serializes before revocation.
- Revocation wins first: API's version check fails.

If the API transaction loses a write conflict, retry it from the beginning. It must revalidate authorization; never reuse the previous decision.

### **Important guarantee**

This establishes a linearization order.

If revocation commits first, the sensitive operation cannot subsequently commit using the old authorization version.

If the sensitive operation commits first, it is considered authorized before revocation.

This is the practical way to define "immediate" revocation in a concurrent distributed system.

## **5. What if Authorization Service and Banking Service use different databases?**

This is the most challenging enterprise architecture variation.

Suppose:

- Authorization Service owns MongoDB A.
- Banking Service owns PostgreSQL B.
- Permission revocation updates MongoDB A.
- Banking updates PostgreSQL B.

A MongoDB transaction cannot atomically coordinate a PostgreSQL transaction.

Redis Pub/Sub or Kafka events alone cannot provide the strict guarantee because delivery is asynchronous.

I would introduce a centralized authorization coordination mechanism.

Possible approaches:

| Approach                                 | Guarantee                                                |
| ---------------------------------------- | -------------------------------------------------------- |
| Delayed event / Pub/Sub                  | Eventual consistency only                                |
| Short-lived permission cache             | Bounded staleness, not immediate                         |
| Central authorization check              | Fresh decision at check time, but still TOCTOU           |
| Distributed lock / lease                 | Ordering if both operations obey the same protocol       |
| Shared transactional authorization guard | Strong ordering within one database transaction boundary |

For a high-value banking operation, I would favor a strongly consistent authorization decision or coordination service that both revocation and transaction execution must use.

## **6. Distributed lock approach**

Another option is a distributed lock keyed by user or authorization scope.

For example:

```plaintext
authorization:user123
```

The sensitive operation:

1. Acquires the authorization lock.
2. Checks the latest permission version.
3. Executes the banking database transaction.
4. Commits.
5. Releases the lock.

The revocation process:

1. Acquires the same lock.
2. Updates authorization state.
3. Commits the revocation.
4. Releases the lock.

This establishes ordering, provided both paths follow the protocol.

However, a Redis lock alone is not sufficient for a strict guarantee. Lock expiry, network partitions and stale lock holders can create problems.

Use fencing tokens or a strongly consistent coordinator, and ensure the resource database rejects stale fencing tokens. For many systems, a database-backed guard is easier to reason about.

## **7. Handling retries and failures**

This is particularly important in financial applications.

Suppose the banking transaction receives a write conflict.

I would:

- Abort the transaction.
- Re-read authorization state.
- Recalculate current permissions.
- Reject if the version has changed.
- Retry only transient database conflicts.
- Use an idempotency key for financial mutations.
- Never commit using a cached, previous authorization decision.

For a financial transfer, authorization and business transaction state must also be coordinated with the transfer's idempotency and ledger rules.

## **8. Interview-ready architecture**

**Administrator revokes permission**

**Update authorization guard**

Increment authorization version

**Sensitive API transaction**

Conditionally write same guard record

**Version mismatch**

Abort

**Valid authorization**

Commit

## **9. Interview-ready conclusion**

"I would not rely on JWT claims, Redis invalidation or asynchronous events to guarantee immediate permission revocation.

For sensitive banking operations, I would use authorization versioning and a shared transactional authorization guard. Both the permission revocation and the sensitive transaction would conditionally write the same guard record.

This creates a serialization point. If revocation commits first, the old authorization version cannot commit the banking operation. If the transaction commits first, it is ordered before revocation.

For distributed services with separate databases, I would introduce a strongly consistent coordination mechanism with fencing or an equivalent transactional authorization protocol."

## **Next challenge – Even deeper distributed authorization**

**Scenario: Authorization Service becomes unavailable**

A banking API receives a request to update a sensitive financial record.

- The user's JWT is valid.
- Redis contains a cached permission allowing the update.
- Authorization Service is temporarily unavailable.
- The cached permission was valid five minutes ago.
- An administrator might have revoked the permission during those five minutes.

**Question:** Should the banking API allow the operation, reject it, or wait?

Explain how you would design the system for:

1. Security versus availability.
2. Fail-open versus fail-closed.
3. Cached authorization decisions.
4. High availability of the authorization service.
5. Sensitive banking operations versus ordinary read-only APIs.

# **Senior-Level Answer: Authorization Service Unavailable**

For a banking application, my default decision would be:

**Reject or temporarily defer sensitive financial operations when authorization cannot be verified reliably. Do not trust a five-minute-old permission cache for a high-risk transaction.**

However, I would not apply the same policy to every API. Authorization availability should be designed according to the risk of each operation.

This is a classic distributed-systems trade-off between **security, consistency and availability**.

## **1. Should the API allow, reject or wait?**

Consider three possible strategies:

| Strategy     | Behavior                                   | Risk                              |
| ------------ | ------------------------------------------ | --------------------------------- |
| Fail-open    | Allow using cached permission              | Revoked permission may still work |
| Fail-closed  | Reject if authorization cannot be verified | Reduced availability              |
| Bounded wait | Wait briefly for authorization service     | Increased latency; may still fail |

For a sensitive banking update, I would choose fail-closed after a short timeout.

For example:

```plaintext
Authorization timeout: 300 ms

If authorization succeeds:
    Continue transaction.

If authorization service is unavailable:
    Return 503 Service Unavailable.

Do not use stale permission for the sensitive operation.
```

I would return `503`, not `403`, because the system could not determine whether the user is authorized. A `403` means authorization was evaluated and denied.

## **2. Fail-open versus fail-closed**

**Fail-open**

Higher security risk

Authorization unavailable → use cached permission → allow request.

Useful only for carefully approved, low-risk operations.

**Fail-closed**

Stronger security

Authorization unavailable → reject or defer request → no sensitive operation.

Appropriate for financial writes and privileged administrative operations.

I would classify endpoints by risk rather than choosing one global policy.

## **3. Cached authorization decisions**

Redis can reduce authorization-service traffic, but a cache introduces stale-permission risk.

For example:

```plaintext
User permission:
records:update = true

Authorization version = 5

Redis cache:
version = 5

Administrator revokes permission:
version = 6

Authorization Service becomes unavailable.
```

Redis still has the old permission.

A simple cache lookup would incorrectly allow the operation.

### **Better cache design**

Use versioned permission cache keys:

```plaintext
user:123:permissions:version:6
```

Store metadata alongside the cached permissions:

```javascript
{
  userId: "123",
  authorizationVersion: 6,
  permissions: [
    "records:read"
  ],
  cachedAt: "2026-12-27T10:00:00Z"
}
```

The API should validate the authorization version against a sufficiently current, trusted source.

**Important:** Versioned cache keys alone do not solve the problem. If the API cannot determine the current version because the authorization service is unavailable, it cannot safely assume the cached version is still current.

### **Cache policy by operation**

| Operation                   | Cache policy during outage               |
| --------------------------- | ---------------------------------------- |
| View public information     | Allow                                    |
| Read ordinary profile data  | Bounded stale policy, if approved        |
| View sensitive account data | Require sufficiently fresh authorization |
| Update banking records      | Fail-closed                              |
| Transfer money              | Fail-closed                              |
| Change roles or permissions | Fail-closed                              |

The exact freshness window should be defined by the security requirements and risk assessment.

## **4. High availability of Authorization Service**

I would avoid making one authorization server a single point of failure.

A production architecture could look like this:

**Banking API instances**

**Load balancer**

**Authorization A**

Instance 1

**Authorization B**

Instance 2

**Highly available authorization data**

Replicated database + controlled permission versioning

**Redis permission cache**

Fast lookup, with explicit invalidation and freshness policy.

I would also implement:

- Multiple authorization service instances.
- Health checks and load balancing.
- Database replication with appropriate consistency guarantees.
- Circuit breakers.
- Strict request timeouts.
- Retry with exponential backoff and jitter for safe operations.
- Monitoring of authorization latency and failures.
- Transactional outbox for reliable permission-change events.

One important detail: database replicas can lag. A read from a lagging replica must not be treated as proof that a permission has not been revoked.

## **5. Circuit breaker pattern**

If Authorization Service is unavailable, continuously calling it can make the outage worse.

I would use a circuit breaker.

```javascript
async function checkPermission(userId, permission) {
  try {
    return await authorizationClient.check({
      userId,
      permission,
      timeout: 300,
    });
  } catch (error) {
    if (error.code === "AUTH_SERVICE_UNAVAILABLE") {
      throw new Error("AUTHORIZATION_UNAVAILABLE");
    }

    throw error;
  }
}
```

Conceptually:

| Circuit state | Behavior                             |
| ------------- | ------------------------------------ |
| Closed        | Requests reach authorization service |
| Open          | Requests fail fast                   |
| Half-open     | Limited test requests are allowed    |

The circuit breaker protects infrastructure, but it must not convert an authorization failure into permission approval.

## **6. Different policies for different operations**

This is where senior-level architecture decisions matter.

I would classify operations into risk levels.

| Risk level | Example                       | Authorization outage                      |
| ---------- | ----------------------------- | ----------------------------------------- |
| Low        | Public content                | Allow                                     |
| Medium     | Ordinary profile read         | Carefully bounded stale authorization     |
| High       | Sensitive account information | Reject if freshness cannot be established |
| Critical   | Money transfer, role changes  | Fail-closed                               |

For financial operations, I would additionally enforce:

- Idempotency keys.
- Transactional authorization checks.
- Account ownership and tenant isolation.
- Audit logging.
- Reconciliation for operations with ambiguous outcomes.

If a transaction is rejected because authorization is unavailable, the user can retry later using the same idempotency key where the business operation supports it.

## **7. An advanced alternative: Short-lived authorization leases**

A useful additional concept is an authorization lease.

The authorization service can issue a signed authorization decision with:

```json
{
  "userId": "123",
  "permission": "records:read",
  "authorizationVersion": 6,
  "issuedAt": "2026-12-27T10:00:00Z",
  "expiresAt": "2026-12-27T10:00:30Z"
}
```

The API can validate this decision locally during a short period.

However, there is a crucial limitation:

**A lease does not provide immediate revocation.**

If the permission is revoked immediately after the lease is issued, the API may still accept it until the lease expires.

Therefore:

- Leases can improve availability for low-risk operations.
- Sensitive operations need stronger revocation coordination.
- Lease duration must be chosen according to acceptable security exposure.

## **8. My recommended production policy**

## **Authorization outage policy**

**Money transfer**

Fail-closed

**Sensitive record update**

Fail-closed

**Role / permission changes**

Fail-closed

**Ordinary profile read**

Bounded stale policy

**Public information**

Allow

## **9. Interview-ready conclusion**

"I would implement risk-based authorization availability.

For sensitive banking operations, I would fail closed if the authorization service is unavailable and the permission decision cannot be verified with sufficient freshness. I would not blindly trust a five-minute-old Redis permission cache.

For less sensitive read operations, I could use a bounded stale authorization policy where the security requirements explicitly permit it.

To improve availability, I would deploy multiple authorization instances, use circuit breakers, monitor service health and maintain reliable cache invalidation. However, high availability must never weaken authorization correctness for financial operations."

# **Next challenge – Senior Distributed Systems + Banking Security**

**Scenario: Authorization succeeds, but the transaction outcome is unknown.**

A user initiates a ₹50,000 bank transfer.

1. Authorization Service confirms `transfer:create`.
2. Banking Service starts the transaction.
3. The database commits the debit.
4. The Banking Service crashes before returning the response.
5. The client times out and retries.
6. During the retry, the user's transfer permission has been revoked.

**Question:** How would you handle this situation?

Consider:

- Idempotency keys.
- Transaction status reconciliation.
- Authorization at initial execution versus retry.
- Whether the original transaction should be completed or rejected.
- Avoiding duplicate debits.
- Audit and ledger correctness.

This tests whether you can distinguish **authorization of a new operation** from **retrieval of an existing operation's result**.

# **Senior-Level Answer: Authorization Succeeds, but Transaction Outcome Is Unknown**

This scenario tests an important banking principle:

**A retry of an existing transaction is not the same as initiating a new transaction.**

If the original ₹50,000 debit has already committed, revoking the user's transfer permission must not cause the system to execute the debit again or incorrectly report that the original transaction never happened.

My design would combine:

1. Idempotency keys.
2. Durable transaction state.
3. Atomic database operations.
4. Authorization checks for new operations.
5. Transaction status reconciliation.
6. Immutable financial ledger entries.

## **1. Understand the problem**

Consider this sequence:

1. **Authorization succeeds**

   User has `transfer:create`.
2. **Banking transaction starts**

   Transfer amount: ₹50,000.
3. **Database commits debit**

   Debit committed
4. **Banking Service crashes**

   Client receives no response.
5. **Admin revokes transfer permission**

   User becomes unauthorized for new transfers.
6. **Client retries original request**

   Same transfer, same idempotency key.

The key question is whether the retry represents a new transaction or an attempt to discover the outcome of an existing transaction.

It is the latter.

## **2. Solution – Idempotency key**

When React initiates a transfer, generate a unique idempotency key.

```javascript
const idempotencyKey = crypto.randomUUID();

await api.post(
  "/transfers",
  {
    fromAccount: "ACC100",
    toAccount: "ACC200",
    amount: 50000,
  },
  {
    headers: {
      "Idempotency-Key": idempotencyKey,
    },
  }
);
```

The key must be generated once for the logical transfer and reused for retries.

Do not generate a new key every time the HTTP request is retried.

### **Backend idempotency record**

```javascript
{
  _id: ObjectId,
  userId: ObjectId,
  operation: "TRANSFER",
  idempotencyKey: "abc-123",
  requestHash: "sha256-hash",
  transferId: ObjectId,
  status: "COMPLETED",
  response: {
    transferId: "TRX1001",
    amount: 50000,
    status: "SUCCESS"
  }
}
```

Create a unique compound index:

```javascript
IdempotencySchema.index(
  {
    userId: 1,
    operation: 1,
    idempotencyKey: 1,
  },
  {
    unique: true,
  }
);
```

This prevents concurrent requests with the same key from creating separate transfer operations.

Also calculate a canonical request hash.

If the same key is reused with a different amount or destination, return `409 Conflict`.

## **3. Solution – Separate new execution from retry**

This is the most important part of the design.

I would structure the backend workflow like this:

```plaintext
POST /api/transfers
        |
        v
Validate request and idempotency key
        |
        v
Find existing idempotency record
        |
        +---- Existing record found
        |           |
        |           v
        |     Validate request hash
        |           |
        |           v
        |     Return existing status/result
        |
        +---- No existing record
                    |
                    v
          Check current authorization
                    |
                    v
          Create new transfer operation
                    |
                    v
          Execute financial transaction
```

The critical ordering is:

**Check whether the operation already exists before requiring permission to initiate a new transfer.**

For an existing operation, the user is retrieving the outcome of an earlier authorized operation, not requesting a new transfer.

However, the backend must still authenticate the user and verify ownership or access to the existing transfer.

## **4. What happens when permission is revoked?**

Let's compare two situations.

| Situation                                        | Authorization behavior                     |
| ------------------------------------------------ | ------------------------------------------ |
| User initiates a new ₹50,000 transfer            | Check current `transfer:create` permission |
| User retries an already committed transfer       | Return existing transaction result         |
| User submits same key with different amount      | Reject with 409                            |
| User requests another user's transfer            | Check resource-level access                |
| User retries a transfer that is still processing | Return current processing status           |

Permission revocation prevents new transfers.

It does not erase or undo a previously committed financial operation.

If the original transaction is still processing, its workflow should continue according to the authorization decision and business rules established when it was accepted. Revocation may prevent new operations or further user-initiated actions, but it should not silently abandon an accepted financial workflow.

## **5. Solution – Atomic financial transaction**

For a single-database transfer, the debit, ledger entry, transfer record and idempotency record should be committed atomically.

Conceptual example:

```javascript
await mongoose.connection.transaction(
  async (session) => {

    // 1. Create transfer record.
    const [transfer] = await Transfer.create(
      [{
        fromAccount,
        toAccount,
        amount: 50000,
        status: "COMPLETED",
      }],
      { session }
    );

    // 2. Debit account conditionally.
    const debit = await Account.updateOne(
      {
        _id: fromAccount,
        balance: { $gte: 50000 },
      },
      {
        $inc: {
          balance: -50000,
        },
      },
      { session }
    );

    if (debit.modifiedCount !== 1) {
      throw new Error("INSUFFICIENT_FUNDS");
    }

    // 3. Create immutable debit ledger entry.
    await Ledger.create(
      [{
        transferId: transfer._id,
        accountId: fromAccount,
        amount: -50000,
        type: "TRANSFER_DEBIT",
      }],
      { session }
    );

    // 4. Save idempotency result.
    await Idempotency.create(
      [{
        userId,
        operation: "TRANSFER",
        idempotencyKey,
        requestHash,
        transferId: transfer._id,
        status: "COMPLETED",
      }],
      { session }
    );
  }
);
```

This is illustrative pseudocode; a production implementation also needs to credit the destination, create the corresponding ledger entry, enforce currency and account constraints, and handle unique-index races.

The important guarantee is that the debit and its idempotency record cannot commit independently.

If the process crashes after the transaction commits, the retry finds the existing idempotency record.

## **6. What if the transfer involves external banking services?**

A MongoDB transaction cannot atomically commit an external payment provider operation.

For distributed transfers, I would use a durable state machine and transactional outbox.

**Transfer state machine**

1. `INITIATED`

   Request accepted and uniquely identified.
2. `AUTHORIZED`

   Initial authorization decision recorded.
3. `PROCESSING`

   Transfer workflow started.
4. `DEBIT_COMMITTED`

   Debit and ledger entry committed.
5. `CREDIT_PENDING`

   Destination credit is being completed.
6. `COMPLETED`

   All required financial effects confirmed.

The transaction record and outbox event are written in the same local database transaction.

A background worker publishes the event and performs the next workflow step.

Consumers use idempotency keys or unique event IDs to avoid duplicate processing.

If the service crashes, another worker can resume the workflow from its durable state.

## **7. Transaction status reconciliation**

Suppose the Banking Service crashes after committing the debit but before returning the response.

The retry must not assume failure.

It should query the durable transfer record:

```javascript
const transfer = await Transfer.findOne({
  userId,
  idempotencyKey,
});

if (transfer) {
  return res.status(200).json({
    transferId: transfer._id,
    status: transfer.status,
    message: "Existing transfer status",
  });
}
```

If the transaction is still processing, return `202 Accepted` with a status reference.

If completed, return the existing result.

If definitively failed, return the recorded failure.

If the outcome is genuinely unknown because an external provider timed out, reconcile with that provider using the original provider reference and idempotency key. Never create a fresh transfer with a new key merely because the response was lost.

## **8. What about authorization at initial execution versus retry?**

This distinction is particularly important in senior interviews.

| Check                       | Initial request | Existing operation retry                 |
| --------------------------- | --------------- | ---------------------------------------- |
| Authentication              | Required        | Required                                 |
| Current transfer permission | Required        | Not required to retrieve existing result |
| User ownership              | Required        | Required                                 |
| Idempotency validation      | Required        | Required                                 |
| Duplicate debit prevention  | Required        | Required                                 |
| Transaction status lookup   | Optional        | Required                                 |

There is one more nuance.

If the original request was authorized but had not yet committed when permission was revoked, whether it may continue depends on the system's defined authorization ordering.

For a sensitive financial operation, I would record the authorization decision and coordinate it with the transaction commit boundary. A transaction must not use a stale authorization decision if revocation was ordered before its commit.

But once the debit has committed, the system must preserve and reconcile that financial fact.

## **9. Audit and ledger correctness**

I would record:

- Original authorization decision and version.
- User and session identifiers.
- Transfer ID and idempotency key.
- Debit and credit ledger references.
- Permission revocation timestamp.
- Retry attempts.
- Final transaction status.
- Reconciliation actions.

The ledger should be immutable.

If a completed debit must be reversed, create a separate compensating ledger entry. Never delete or overwrite the original debit to make the history appear as though it never happened.

## **10. Complete architecture**

**React sends transfer request**

Same idempotency key for retries

**Idempotency lookup**

**Existing transfer**

Verify ownership and request hash. Return recorded status.

**New transfer**

Check current permission and authorize execution.

**Atomic transaction**

Debit + ledger + transfer + idempotency record

**Durable status + reconciliation**

No duplicate debit; accurate transaction history

## **11. Interview-ready conclusion**

"I would distinguish new transfer execution from retrieval of an existing transfer result.

For every logical transfer, I would generate an idempotency key and enforce uniqueness at the database level. The initial request must pass current authorization checks. Once accepted, the financial workflow is durable and independently reconciled.

If the debit committed but the response was lost, the retry retrieves the existing transfer result without performing another debit or requiring permission to initiate a new transfer.

For distributed transfers, I would use a state machine, transactional outbox, idempotent consumers and reconciliation. The ledger remains immutable, and any required reversal is recorded as a compensating entry."

# **Next challenge – Distributed transaction meets permission revocation**

**Scenario: Permission revoked after debit but before credit**

A customer initiates a ₹50,000 transfer.

1. Authorization Service approves `transfer:create`.
2. Banking Service commits the debit.
3. The destination credit service is temporarily unavailable.
4. Administrator revokes the user's `transfer:create` permission.
5. The credit service becomes available again.
6. The transfer workflow resumes.

**Question:** Should the system complete the destination credit or compensate the original debit?

Explain how you would design:

- Authorization snapshots versus live authorization.
- Durable saga execution.
- Permission revocation during an accepted transaction.
- Compensation and refund idempotency.
- Ledger consistency and reconciliation.
- Preventing an accepted transfer from becoming permanently stuck.

This is a particularly important senior-level banking architecture question: **revoking permission to initiate new transactions should not automatically invalidate an already accepted financial obligation.**
