This is an advanced architectural topic. In a frontend interview, building a Multi-Tenant app tests your knowledge of **System Design, Routing, Security, and State Management**.

A Multi-Tenant application is a single codebase that serves multiple clients (tenants). Each tenant usually gets their own custom branding, feature flags, and isolated data, often accessed via a subdomain (`companyA.yourapp.com`) or URL path (`[yourapp.com/companyA](https://yourapp.com/companyA)`).

> **Repo Organization Tip:** Save this comprehensive guide inside `09-System-Design-Concepts/scenario-problems/multi-tenant-react-architecture.md`.

Here is the complete architectural blueprint and implementation for a Multi-Tenant React App.

---

# Architecture: Multi-Tenant React Application

## The Core Pillars

To build a scalable multi-tenant app, you must solve four specific problems in a strict order:

1. **Tenant Resolution:** Figuring out *who* the tenant is before the app loads.
2. **State & Config Management:** Loading the tenant's specific theme and feature flags.
3. **Authentication & Authorization:** Securing routes based on the user's role *within that specific tenant*.
4. **Routing:** Structuring the router to handle tenant-specific paths.

---

1. **Tenant Resolution (The Entry Point):**
Before React renders the main app, you must determine the tenant. This is usually done by reading the URL (subdomain or path).

```javascript
// utils/tenantResolver.js
export function getTenantId() {
  // Example 1: Subdomain strategy (e.g., apple.myapp.com)
  const hostname = window.location.hostname;
  const subdomain = hostname.split('.')[0];
  
  // Example 2: Path strategy (e.g., myapp.com/apple)
  const pathname = window.location.pathname;
  const pathTenant = pathname.split('/')[1];

  // Assuming we use path strategy for this example
  return pathTenant || 'default'; 
}

```

1. **Tenant State Management (Context + Zustand/Redux):**
Once you know the tenant, fetch their configuration (logos, colors, enabled features) and store it globally. We use a React Context Provider to block the app from rendering until this data loads.

```jsx
// context/TenantContext.jsx
import React, { createContext, useContext, useEffect, useState } from 'react';
import { getTenantId } from '../utils/tenantResolver';

const TenantContext = createContext(null);

export function TenantProvider({ children }) {
  const [tenantConfig, setTenantConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const tenantId = getTenantId();

  useEffect(() => {
    // Fetch specific config from your API
    fetch(`/api/tenants/${tenantId}/config`)
      .then(res => res.json())
      .then(data => {
        setTenantConfig(data);
        // Apply dynamic theme (CSS Variables)
        document.documentElement.style.setProperty('--primary-color', data.primaryColor);
        setLoading(false);
      });
  }, [tenantId]);

  if (loading) return <div>Loading Tenant Workspace...</div>;

  return (
    <TenantContext.Provider value={{ tenantId, config: tenantConfig }}>
      {children}
    </TenantContext.Provider>
  );
}

export const useTenant = () => useContext(TenantContext);

```

1. **Authentication & Role-Based Authorization (RBAC):**
In a multi-tenant app, a user might be an `Admin` in Tenant A, but only a `Viewer` in Tenant B. Your authentication token (JWT) should contain tenant-specific roles.

```jsx
// components/ProtectedRoute.jsx
import { Navigate, Outlet } from 'react-router-dom';
import { useAuth } from '../hooks/useAuth';
import { useTenant } from '../context/TenantContext';

export default function ProtectedRoute({ allowedRoles }) {
  const { user, isAuthenticated } = useAuth();
  const { tenantId } = useTenant();

  if (!isAuthenticated) {
    return <Navigate to={`/${tenantId}/login`} replace />;
  }

  // Check if user has the required role FOR THIS SPECIFIC TENANT
  const userRoleInTenant = user.tenantRoles[tenantId]; 
  
  if (!allowedRoles.includes(userRoleInTenant)) {
    return <Navigate to={`/${tenantId}/unauthorized`} replace />;
  }

  return <Outlet />; // Render the protected component
}

```

1. **Dynamic Routing Configuration:**
Tie it all together using React Router v6. All routes are prefixed with the `:tenantId` or wrapped in the `TenantProvider` if using subdomains.

```jsx
// App.jsx
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { TenantProvider } from './context/TenantContext';
import ProtectedRoute from './components/ProtectedRoute';

// Pages
import Dashboard from './pages/Dashboard';
import Settings from './pages/Settings';
import Login from './pages/Login';

export default function App() {
  return (
    <BrowserRouter>
      <TenantProvider>
        <Routes>
          {/* Public Routes */}
          <Route path="/:tenantId/login" element={<Login />} />
          
          {/* Protected Routes: Require 'Admin' or 'Editor' */}
          <Route element={<ProtectedRoute allowedRoles={['Admin', 'Editor']} />}>
            <Route path="/:tenantId/dashboard" element={<Dashboard />} />
          </Route>

          {/* Protected Routes: Require 'Admin' only */}
          <Route element={<ProtectedRoute allowedRoles={['Admin']} />}>
            <Route path="/:tenantId/settings" element={<Settings />} />
          </Route>
        </Routes>
      </TenantProvider>
    </BrowserRouter>
  );
}

```

1. **API Interceptors (Axios):**
Every time the app makes an API call, the backend needs to know which tenant the data belongs to. Configure Axios to inject the `X-Tenant-ID` into every outgoing request automatically.

```javascript
// api/axiosClient.js
import axios from 'axios';
import { getTenantId } from '../utils/tenantResolver';

const axiosClient = axios.create({
  baseURL: 'https://api.yourdomain.com',
});

// Inject Tenant ID into headers automatically
axiosClient.interceptors.request.use((config) => {
  const tenantId = getTenantId();
  if (tenantId) {
    config.headers['X-Tenant-ID'] = tenantId;
  }
  
  // Also attach Auth token here
  const token = localStorage.getItem('token');
  if (token) {
    config.headers['Authorization'] = `Bearer ${token}`;
  }
  
  return config;
});

export default axiosClient;

```

---

### Interview Talking Points for this Architecture

* **Data Isolation:** By enforcing `X-Tenant-ID` in the Axios interceptor, we ensure the frontend never accidentally requests or leaks data from another workspace.
* **Performance:** We load the `TenantConfig` (colors, logos) before the app mounts, meaning the user won't see a "flash" of the wrong theme.
* **Scalability:** Because the React router paths and API calls are dynamic based on the URL, onboarding a new tenant requires *zero* frontend code changes.

**Show me how to dynamically apply branding, themes, and CSS variables for different tenants in a React app.**

This is a perfect addition to your System Design folder. In interviews, when asked about multi-tenant theming, the absolute best approach to discuss is **CSS Variables (Custom Properties)**.

Unlike loading separate `.css` files (which bloats your bundle and requires a new deployment for every new client), CSS variables allow you to fetch a JSON configuration from your backend and inject it directly into the browser at runtime.

> **Repo Organization Tip:** Save this content inside `09-System-Design-Concepts/scenario-problems/dynamic-theming.md`.

---

# Scenario: Dynamic Branding & Theming for Multi-Tenant Apps

**The Task:** Implement a system where different tenants logging into the same React application see their own company's primary colors, fonts, and border-radius styles without requiring separate CSS files or rebuilds.

## The Strategy: JSON to CSS Variables

1. **The API returns JSON:** The backend sends a configuration object containing the tenant's brand settings.
2. **React injects the variables:** We map the JSON keys to CSS variables and inject them into the `document.documentElement` (`:root`).
3. **CSS uses the variables:** All styles (or Tailwind classes) reference these native CSS variables.

---

### Step 1: The Tenant Configuration (Mock API Response)

When your app loads, it makes a request to `/api/tenant/:id/config`. It receives a JSON object like this:

```json
{
  "tenantId": "acme-corp",
  "theme": {
    "primaryColor": "#2563eb",
    "secondaryColor": "#1e40af",
    "backgroundColor": "#f8fafc",
    "fontFamily": "'Inter', sans-serif",
    "buttonRadius": "8px"
  },
  "logoUrl": "https://cdn.example.com/acme-logo.png"
}

```

### Step 2: The Theme Provider Component

Create a utility function to apply these styles, and call it inside your `TenantProvider` (or a dedicated `ThemeProvider`) right after fetching the config.

```jsx
import React, { createContext, useContext, useEffect, useState } from 'react';

// 1. Utility function to inject CSS variables into the DOM
const applyThemeToDOM = (themeConfig) => {
  const root = document.documentElement;
  
  // Map JSON properties to CSS variables
  root.style.setProperty('--theme-primary', themeConfig.primaryColor);
  root.style.setProperty('--theme-secondary', themeConfig.secondaryColor);
  root.style.setProperty('--theme-bg', themeConfig.backgroundColor);
  root.style.setProperty('--theme-font', themeConfig.fontFamily);
  root.style.setProperty('--theme-radius', themeConfig.buttonRadius);
};

const ThemeContext = createContext(null);

export function ThemeProvider({ tenantId, children }) {
  const [theme, setTheme] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // 2. Fetch the theme for the specific tenant
    fetch(`/api/tenants/${tenantId}/theme`)
      .then(res => res.json())
      .then(data => {
        setTheme(data);
        applyThemeToDOM(data.theme); // Inject styles
        setLoading(false);
      })
      .catch(err => console.error("Failed to load theme", err));
  }, [tenantId]);

  // Prevent app from rendering until theme is applied to avoid "flashing"
  if (loading) return <div className="loader">Loading workspace...</div>;

  return (
    <ThemeContext.Provider value={theme}>
      {children}
    </ThemeContext.Provider>
  );
}

export const useTheme = () => useContext(ThemeContext);

```

### Step 3: Using the Variables

Now, your application's CSS never needs to know *which* tenant is logged in. It just uses the variables.

**Vanilla CSS (`styles.css`):**

```css
/* Fallback values in case the API fails */
:root {
  --theme-primary: #000000;
  --theme-secondary: #333333;
  --theme-bg: #ffffff;
  --theme-font: 'Arial', sans-serif;
  --theme-radius: 4px;
}

body {
  background-color: var(--theme-bg);
  font-family: var(--theme-font);
}

.tenant-button {
  background-color: var(--theme-primary);
  border-radius: var(--theme-radius);
  color: white;
  padding: 10px 20px;
  border: none;
}

.tenant-button:hover {
  background-color: var(--theme-secondary);
}

```

**Tailwind CSS Integration (`tailwind.config.js`):**
If you are using Tailwind, you can map your Tailwind utility classes directly to your injected CSS variables! This is a massive flex in an interview.

```javascript
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        // Now you can use `bg-primary` or `text-primary` in your React components!
        primary: 'var(--theme-primary)',
        secondary: 'var(--theme-secondary)',
        background: 'var(--theme-bg)',
      },
      fontFamily: {
        tenant: 'var(--theme-font)',
      },
      borderRadius: {
        tenant: 'var(--theme-radius)',
      }
    },
  },
  plugins: [],
}

```

---

## 🧠 Key Interview Talking Points

If you explain this setup to an interviewer, make sure to highlight these three advantages:

1. **Zero Bundle Bloat:** We don't need a separate CSS file for every tenant. We have one CSS file (or Tailwind config), and the browser paints the colors dynamically. This scales infinitely.
2. **Preventing FOUC (Flash of Unstyled Content):** Notice how `ThemeProvider` returns a loading state until the fetch is complete and `applyThemeToDOM` runs. This guarantees the user never sees default colors before their brand colors pop in.
3. **White-label Friendly:** By keeping the `logoUrl` in the API response, we can dynamically render `<img src={theme.logoUrl} alt="Company Logo" />` in our Navigation bar, making the app entirely white-labeled for the client.

**Explain how to implement feature flags in a multi-tenant React app so some clients get beta features while others don't.**

This is a crucial pattern for enterprise applications. Feature flags allow you to decouple **code deployment** from **feature release**. You can merge code into production safely, but only turn it on for specific tenants (like early-adopter beta testers).

> **Repo Organization Tip:** Save this content inside `09-System-Design-Concepts/scenario-problems/feature-flags.md`.

---

# Scenario: Feature Flags in a Multi-Tenant App

**The Task:** Implement a system where a specific component or page (like a new "Beta Dashboard") is only visible to tenants who have that feature explicitly enabled in their database configuration.

## The Strategy

1. **The API Payload:** The backend tenant configuration includes an array or object of enabled features.
2. **The Context:** Store these flags globally in React Context when the app loads.
3. **The Hook:** Create a `useFeatureFlag` hook to check permissions in logic.
4. **The Wrapper:** Create a `<FeatureGuard>` component to declaratively wrap UI elements.
5. **Code Splitting (Advanced):** Use `React.lazy` so tenants without the feature don't even download the JavaScript for it.

---

### Step 1: The API Response

When fetching the tenant config, the backend includes a `features` object. Using an object (hash map) instead of an array makes checking flags an $O(1)$ operation instead of $O(n)$.

```json
{
  "tenantId": "acme-corp",
  "features": {
    "beta-dashboard": true,
    "ai-assistant": false,
    "advanced-analytics": true
  }
}

```

### Step 2: The Hook and Context Wrapper

We extend our existing `TenantContext` (from the previous architectural steps) to expose these flags.

```jsx
import React, { createContext, useContext } from 'react';

// Assuming we fetched config and stored it in context
const FeatureFlagContext = createContext({});

export function FeatureFlagProvider({ features, children }) {
  return (
    <FeatureFlagContext.Provider value={features}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

// Custom Hook for logic-based checks
export function useFeatureFlag(featureName) {
  const features = useContext(FeatureFlagContext);
  // Returns true if the feature exists and is true, otherwise false
  return !!features[featureName]; 
}

```

### Step 3: The `<FeatureGuard>` Component

For clean JSX, we build a wrapper component. If the flag is true, it renders the children. If false, it renders an optional fallback (or nothing at all).

```jsx
import React from 'react';
import { useFeatureFlag } from './useFeatureFlag';

export function FeatureGuard({ feature, fallback = null, children }) {
  const isEnabled = useFeatureFlag(feature);

  if (!isEnabled) {
    return fallback;
  }

  return <>{children}</>;
}

```

### Step 4: Using It in the Application

Now you can control UI visibility declaratively or conditionally inside your components.

```jsx
import React from 'react';
import { FeatureGuard } from './FeatureGuard';
import { useFeatureFlag } from './useFeatureFlag';

export default function Sidebar() {
  const isAiEnabled = useFeatureFlag('ai-assistant');

  const handleAiClick = () => {
    if (!isAiEnabled) return;
    // Execute AI logic...
  };

  return (
    <nav>
      <a href="/home">Home</a>
      <a href="/settings">Settings</a>

      {/* Declarative usage for UI elements */}
      <FeatureGuard feature="beta-dashboard" fallback={<span>Upgrade to see Beta!</span>}>
        <a href="/beta">Beta Dashboard</a>
      </FeatureGuard>

      {/* Hook usage for logic or event handlers */}
      <button 
        onClick={handleAiClick} 
        className={isAiEnabled ? 'btn-active' : 'btn-disabled'}
      >
        Ask AI
      </button>
    </nav>
  );
}

```

---

## 🧠 Key Interview Talking Points

If an interviewer asks you to build or explain a feature flag system, mentioning these three concepts will elevate you from a mid-level to a senior-level candidate:

1. **Decoupling Deployment vs. Release:** Feature flags allow the team to practice Continuous Integration (CI). You can deploy half-finished features to production safely hidden behind a flag. Marketing decides when to "release" it by flipping the flag in the database, requiring zero code deployments.
2. **Granular Rollouts & Canary Testing:** Explain how this system allows you to roll out a risky feature to 5% of tenants first. If errors spike, you flip the database flag to `false` and instantly roll it back without needing to revert Git commits or redeploy the frontend.
3. **Optimizing Bundle Size with React.lazy:** A naive feature flag still forces the user to download the hidden component's code. Mention that for large features (like an entire dashboard), you would combine `<FeatureGuard>` with `React.lazy()` and `<Suspense>`. This ensures the JavaScript for the beta feature is only fetched over the network if the flag is actually `true`.

**How do I configure my local environment and React Router to test subdomain-based multi-tenancy?**

This is a fantastic technical challenge. Testing subdomains locally trips up a lot of developers because `localhost` doesn't naturally support wildcards, and React Router only cares about the *path* (everything after the slash), not the *domain*.

Here is how you set up your local OS, your bundler, and React Router to make subdomain-based multi-tenancy work seamlessly.

> **Repo Organization Tip:** Save this content inside `09-System-Design-Concepts/scenario-problems/subdomain-routing.md`.

---

# Scenario: Configuring Subdomain Routing Locally

**The Task:** We want `company-a.localhost:3000` to load Tenant A's data, and `company-b.localhost:3000` to load Tenant B's data, with normal React Router paths like `/dashboard`.

## Step 1: Fooling Your Local Machine

By default, your browser doesn't know what `company-a.localhost` is. You have two ways to fix this:

**The Pro-Tip Method (Easiest): Use `lvh.me**`
Instead of using `localhost`, use `lvh.me` (Local Virtual Host). It is a free public DNS record that maps `*.lvh.me` directly to `127.0.0.1`.

* You don't need to change any OS settings.
* Just visit `[http://company-a.lvh.me:3000](http://company-a.lvh.me:3000)` in your browser.

**The Manual Method (Editing the hosts file)**
If you are offline or prefer strict `localhost`, edit your OS hosts file:

* **Mac/Linux:** `/etc/hosts`
* **Windows:** `C:\Windows\System32\drivers\etc\hosts`
Add these lines:

```text
127.0.0.1   company-a.localhost
127.0.0.1   company-b.localhost

```

## Step 2: Configure Your Bundler (Vite)

Modern bundlers like Vite might block requests from unrecognized hosts for security reasons. You need to explicitly allow them in your `vite.config.js`.

```javascript
// vite.config.js
import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  server: {
    port: 3000,
    // Allows Vite to accept requests from our subdomains
    allowedHosts: ['company-a.localhost', 'company-b.localhost', '.lvh.me'] 
  }
});

```

## Step 3: Extracting the Subdomain in React

We need a utility to parse the `window.location.hostname` before the app renders.

```javascript
// utils/getTenant.js
export function getTenantFromSubdomain() {
  const hostname = window.location.hostname;
  
  // Example: 'company-a.lvh.me' -> ['company-a', 'lvh', 'me']
  // Example: 'company-b.localhost' -> ['company-b', 'localhost']
  const parts = hostname.split('.');
  
  // If we have a subdomain, return it. Otherwise, return null or 'public'.
  // (Adjust the logic based on your production base domain length)
  if (parts.length >= 2 && parts[0] !== 'www') {
    return parts[0]; 
  }
  
  return 'public'; // Fallback for the main landing page
}

```

## Step 4: React Router Configuration

The beautiful thing about the subdomain strategy is that **React Router doesn't need to know about the tenant ID**. Because the tenant is in the URL *host* (not the path), your router paths look completely normal!

```jsx
// App.jsx
import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { getTenantFromSubdomain } from './utils/getTenant';

// Components
import TenantDashboard from './pages/TenantDashboard';
import PublicLandingPage from './pages/PublicLandingPage';

export default function App() {
  const tenantId = getTenantFromSubdomain();

  // If there is NO subdomain, render the public marketing site
  if (tenantId === 'public' || !tenantId) {
    return (
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<PublicLandingPage />} />
          <Route path="*" element={<Navigate to="/" />} />
        </Routes>
      </BrowserRouter>
    );
  }

  // If there IS a subdomain, render the Tenant Application
  return (
    <BrowserRouter>
      {/* We pass the tenantId down via Context or directly as a prop */}
      <TenantProvider tenantId={tenantId}>
        <Routes>
          {/* Notice there is no /:tenantId prefix here! */}
          <Route path="/" element={<Navigate to="/dashboard" />} />
          <Route path="/dashboard" element={<TenantDashboard />} />
          <Route path="/settings" element={<Settings />} />
        </Routes>
      </TenantProvider>
    </BrowserRouter>
  );
}

```

---

## 🧠 Key Interview Talking Points

If asked to compare Subdomain vs. Path-based multi-tenancy (`tenant.app.com` vs `[app.com/tenant](https://app.com/tenant)`), bring up these senior-level points:

| Feature                 | Subdomain (`tenant.app.com`)                                                                     | Path-Based (`[app.com/tenant](https://app.com/tenant)`)            |
| ----------------------- | ------------------------------------------------------------------------------------------------ | ------------------------------------------------------------------ |
| **Routing Complexity**  | **Low:** Paths stay clean (`/dashboard`).                                                        | **High:** Every route needs the prefix (`/:tenant/dashboard`).     |
| **White-labeling**      | **Easy:** You can map custom domains (CNAME) like `app.client.com` to your server.               | **Impossible:** Clients can't map their own domains to a URL path. |
| **Cookies & Security**  | **Tricky:** You must configure cookie domains carefully (e.g., `Domain=.app.com`) to share auth. | **Easy:** All tenants share the exact same root domain.            |
| **CORS (Cross-Origin)** | **Strict:** API requests from `tenant.app.com` to `api.app.com` require CORS headers.            | **Ignored:** Everything shares the same origin.                    |

**Explain how to handle CORS and authentication cookies safely when using subdomains in a React/Node app.**

This is a quintessential senior-level backend/frontend integration question. When you move to a subdomain architecture (`tenant-a.myapp.com` talking to `api.myapp.com`), the browser suddenly treats your frontend and backend as **entirely different websites**.

By default, the browser will block API requests (CORS errors) and refuse to attach authentication cookies.

> **Repo Organization Tip:** Save this content inside `09-System-Design-Concepts/scenario-problems/cors-and-cookies-subdomains.md`.

---

# Scenario: CORS and Cookies Across Subdomains

**The Task:** Configure a Node.js/Express backend and a React/Axios frontend so that a user logging into `tenant-a.myapp.com` receives an `HttpOnly` secure cookie that is automatically sent with API requests to `api.myapp.com`.

## 1. The Frontend Configuration (React + Axios)

By default, fetch requests and Axios do **not** send cookies to a different origin. You must explicitly tell your HTTP client to include credentials.

```javascript
// src/api/axiosClient.js
import axios from 'axios';

const axiosClient = axios.create({
  baseURL: 'https://api.myapp.com', // Your centralized API
  
  // 🚨 CRITICAL: Tells the browser to send cookies in cross-origin requests
  withCredentials: true 
});

export default axiosClient;

```

## 2. The Backend CORS Configuration (Node/Express)

Because `tenant-a.myapp.com` and `api.myapp.com` are different origins, you need CORS. But you can't just set `Access-Control-Allow-Origin: *` because the browser strictly forbids using the `*` wildcard when `withCredentials` is true.

Instead, you must dynamically check the origin and allow it if it ends with your base domain.

```javascript
// server.js (Node/Express)
const express = require('express');
const cors = require('cors');

const app = express();

// 1. Dynamic CORS configuration
const corsOptions = {
  origin: function (origin, callback) {
    // Allow requests with no origin (like mobile apps or curl)
    if (!origin) return callback(null, true);

    // Regex to allow 'localhost' for dev, or any subdomain of 'myapp.com'
    const allowedPattern = /^(https?:\/\/)?([a-zA-Z0-9-]+\.)?(localhost:\d+|myapp\.com)$/;
    
    if (allowedPattern.test(origin)) {
      callback(null, true); // Mirror the origin back
    } else {
      callback(new Error('Blocked by CORS'));
    }
  },
  
  // 🚨 CRITICAL: Must be true to allow the browser to accept the cookie
  credentials: true 
};

app.use(cors(corsOptions));

```

## 3. The Backend Cookie Configuration

When the user logs in, the backend generates a JWT or session ID and attaches it as an `HttpOnly` cookie.

If you just set a cookie normally, the browser ties it strictly to `api.myapp.com`. `tenant-a.myapp.com` won't be allowed to use it. You must configure the `domain` attribute to allow sharing across the base domain.

```javascript
// controllers/authController.js

app.post('/api/login', (req, res) => {
  const { username, password } = req.body;
  
  // ... verify user and generate JWT ...
  const token = "jwt_token_string_here";

  res.cookie('auth_token', token, {
    // 🚨 CRITICAL: The leading dot means "myapp.com AND all its subdomains"
    domain: process.env.NODE_ENV === 'production' ? '.myapp.com' : 'localhost',
    
    // Security Best Practices
    httpOnly: true,  // JavaScript (React) cannot read the cookie (prevents XSS)
    secure: process.env.NODE_ENV === 'production', // Only send over HTTPS
    
    // 'Lax' allows the cookie to be sent on top-level navigations across subdomains
    sameSite: 'Lax', 
    
    maxAge: 1000 * 60 * 60 * 24 // 1 day
  });

  res.status(200).json({ message: "Login successful" });
});

```

---

## 🧠 Key Interview Talking Points

To ace this discussion, make sure you emphasize the security implications of these choices:

| Concept                     | Why it matters                                            | What happens if you get it wrong                                                                                     |
| --------------------------- | --------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------- |
| **`withCredentials: true`** | Tells the browser it's safe to send cookies cross-origin. | Users will log in, the cookie will be set, but subsequent API calls will act like the user is logged out.            |
| **`domain: '.myapp.com'`**  | Expands the cookie's scope.                               | The cookie is locked to the API domain. The frontend subdomains won't "see" it, and the browser won't attach it.     |
| **`httpOnly: true`**        | Hides the cookie from `document.cookie`.                  | If your React app has an XSS vulnerability (e.g., rendering dangerous user input), hackers can steal the token.      |
| **No wildcard CORS (`*`)**  | Browser security mechanism.                               | If you set `origin: '*'` while using credentials, the browser throws a fatal error and blocks the response entirely. |

*****************************

# **Multi-tenant React architecture — corrected senior-level guide**

The revised version below preserves your original topics and code-oriented structure, while correcting security, routing, authentication, theming, and production-readiness issues.

The most important architectural distinction is:

**React identifies the tenant for presentation and navigation. The backend independently identifies and authorizes the tenant for security and data access.**

A tenant ID received from the browser is never sufficient proof of authorization.

# Multi-Tenant React Application — Senior-Level Architecture

## 1. Architecture overview

A multi-tenant application uses one application codebase to serve multiple organizations.

Each tenant may have its own:

* Branding, logo, colors and fonts.
* Feature flags and product configuration.
* Users, roles and permissions.
* Business data and database isolation strategy.
* Custom domain or subdomain.

Example:

```
acme.myapp.com
globex.myapp.com
bank-a.myapp.com
```

### Core architectural pillars

1. Tenant resolution.
2. Tenant configuration and state management.
3. Authentication and tenant-specific authorization.
4. Tenant-aware routing.
5. API communication and data isolation.
6. Dynamic branding and theming.
7. Feature flags.
8. Cross-tenant security and cache isolation.
9. CORS and cookie security.

### High-level architecture

```
                 Browser
                    |
             Tenant Resolution
                    |
             React Application
                    |
       +------------+------------+
       |            |            |
   Tenant       Theme        Feature
   Context      Provider     Flags
       |            |            |
       +------------+------------+
                    |
              Auth Context
                    |
              React Router
                    |
              Axios Client
                    |
              API Gateway
                    |
          Authentication Check
                    |
           Tenant Resolution
                    |
          Membership Validation
                    |
           Authorization Layer
                    |
              Business APIs
                    |
              Tenant Database
```

---

# 2. Tenant Resolution

## 2.1 Subdomain-based tenancy

Example:

```
https://acme.myapp.com/dashboard
https://globex.myapp.com/dashboard
```

Extract the tenant identifier from the hostname.

### Frontend implementation

```
// utils/tenantResolver.js

export function getTenantFromHostname() {
  const hostname = window.location.hostname;

  const knownDomains = [
    "myapp.com",
    "localhost"
  ];

  if (knownDomains.includes(hostname)) {
    return null;
  }

  if (hostname.endsWith(".myapp.com")) {
    return hostname.replace(".myapp.com", "");
  }

  if (hostname.endsWith(".localhost")) {
    return hostname.replace(".localhost", "");
  }

  return null;
}
```

**Important:** This is only a frontend tenant hint. It is not a security boundary.

The backend must resolve the hostname using a trusted tenant-domain registry.

For production custom domains, maintain a mapping such as:

```
acme.myapp.com       → ACME
globex.myapp.com     → GLOBEX
portal.client.com    → CLIENT_101
```

Never trust an arbitrary hostname or an unverified forwarded-host header.

## 2.2 Path-based tenancy

Example:

```
https://myapp.com/acme/dashboard
https://myapp.com/globex/dashboard
```

Extract the tenant from the URL:

```
export function getTenantFromPath() {
  const segments = window.location.pathname
    .split("/")
    .filter(Boolean);

  return segments[0] || null;
}
```

The path value is also only a tenant identifier supplied by the client. The backend must validate it.

## 2.3 Subdomain vs path-based routing

| Criteria             | Subdomain                          | Path                                    |
| -------------------- | ---------------------------------- | --------------------------------------- |
| Example              | acme.app.com                       | app.com/acme                            |
| React Router         | Normal paths                       | Tenant prefix required                  |
| Custom domains       | Supported                          | Not directly supported                  |
| Cookie configuration | Requires care                      | Simpler same-origin setup               |
| CORS                 | Often required                     | Usually unnecessary for same-origin API |
| White-labeling       | Excellent                          | Limited                                 |
| Tenant switching     | Host navigation or tenant selector | Path navigation                         |

**Senior recommendation:** Use subdomains when white-labeling and custom domains are important. Use path-based tenancy when simpler deployment and same-origin routing are priorities.

---

# 3. Tenant Configuration and Context

Once the tenant is resolved, fetch its configuration.

Example API:

```
GET /api/tenant-config
```

The backend should derive the tenant from the validated request context rather than blindly returning configuration for any supplied tenant ID.

Example response:

```
{
  "tenantId": "ACME",
  "tenantName": "Acme Bank",
  "logoUrl": "https://cdn.example.com/acme-logo.png",
  "theme": {
    "primaryColor": "#2563eb",
    "secondaryColor": "#1e40af",
    "backgroundColor": "#f8fafc",
    "fontFamily": "Inter",
    "buttonRadius": "8px"
  },
  "features": {
    "betaDashboard": true,
    "aiAssistant": false
  }
}
```

## 3.1 Tenant Context implementation

```
// context/TenantContext.jsx

import React, {
  createContext,
  useContext,
  useEffect,
  useState
} from "react";

const TenantContext = createContext(null);

export function TenantProvider({
  tenantId,
  children
}) {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    if (!tenantId) {
      setError("Invalid tenant");
      setLoading(false);
      return;
    }

    const controller = new AbortController();

    async function loadTenantConfig() {
      setLoading(true);
      setError(null);
      setConfig(null);

      try {
        const response = await fetch(
          "/api/tenant-config",
          {
            signal: controller.signal,
            credentials: "include"
          }
        );

        if (!response.ok) {
          throw new Error("Unable to load tenant configuration");
        }

        const data = await response.json();

        if (data.tenantId !== tenantId) {
          throw new Error("Tenant configuration mismatch");
        }

        setConfig(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          setError(error.message);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadTenantConfig();

    return () => controller.abort();
  }, [tenantId]);

  if (loading) {
    return <div>Loading workspace...</div>;
  }

  if (error || !config) {
    return <div>Unable to load workspace.</div>;
  }

  return (
    <TenantContext.Provider
      value={{
        tenantId,
        config
      }}
    >
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const context = useContext(TenantContext);

  if (!context) {
    throw new Error(
      "useTenant must be used inside TenantProvider"
    );
  }

  return context;
}
```

### Senior-level considerations

* Abort the previous configuration request when the tenant changes.
* Prevent stale configuration from being applied.
* Validate that the returned tenant matches the requested tenant.
* Handle tenant-not-found and unauthorized responses.
* Reset previous tenant configuration before loading another tenant.
* Avoid exposing internal tenant configuration to unauthorized users.
* For SSR, resolve and apply the tenant theme before rendering the initial HTML to avoid theme flashing.

---

# 4. Dynamic Branding Using CSS Variables

CSS custom properties are a good solution for runtime tenant theming.

Instead of creating separate stylesheets for every tenant, maintain one shared stylesheet and inject validated values.

## 4.1 Apply theme dynamically

```
// theme/applyTheme.js

const allowedProperties = {
  primaryColor: "--theme-primary",
  secondaryColor: "--theme-secondary",
  backgroundColor: "--theme-background",
  fontFamily: "--theme-font",
  buttonRadius: "--theme-radius"
};

export function applyTheme(theme) {
  const root = document.documentElement;

  Object.entries(allowedProperties).forEach(
    ([configKey, cssVariable]) => {
      const value = theme?.[configKey];

      if (typeof value === "string" && value.length > 0) {
        root.style.setProperty(cssVariable, value);
      }
    }
  );
}

export function resetTheme() {
  const root = document.documentElement;

  Object.values(allowedProperties).forEach(variable => {
    root.style.removeProperty(variable);
  });
}
```

In production, validate colors, font names and dimensions against explicit allowlists or suitable parsers. Do not accept arbitrary CSS, HTML or stylesheet content from a tenant configuration API.

## 4.2 Theme Provider

```
import React, { useEffect } from "react";
import { useTenant } from "./TenantContext";
import { applyTheme, resetTheme } from "./theme/applyTheme";

export function ThemeProvider({ children }) {
  const { config } = useTenant();

  useEffect(() => {
    applyTheme(config.theme);

    return () => {
      resetTheme();
    };
  }, [config]);

  return children;
}
```

## 4.3 CSS implementation

```
:root {
  --theme-primary: #000000;
  --theme-secondary: #333333;
  --theme-background: #ffffff;
  --theme-font: Arial, sans-serif;
  --theme-radius: 4px;
}

body {
  background: var(--theme-background);
  font-family: var(--theme-font);
}

.tenant-button {
  background: var(--theme-primary);
  color: white;
  border-radius: var(--theme-radius);
  padding: 10px 20px;
  border: none;
}

.tenant-button:hover {
  background: var(--theme-secondary);
}
```

## 4.4 Dynamic logo

```
function TenantHeader() {
  const { config } = useTenant();

  return (
    <header>
      <img
        src={config.logoUrl}
        alt={`${config.tenantName} logo`}
      />
    </header>
  );
}
```

Validate logo URLs, restrict them to approved HTTPS hosts and consider a content security policy.

### Interview talking points

* CSS variables avoid separate CSS bundles for each tenant.
* Branding changes do not require a frontend deployment.
* Reset old variables during tenant switching.
* Validate tenant-supplied theme values.
* Use SSR or an early bootstrap step to prevent FOUC.
* Keep branding separate from authorization.

---

# 5. Authentication and Tenant-Specific Authorization

A user may have different roles in different tenants.

Example:

| User   | Acme   | Globex    |
| ------ | ------ | --------- |
| User A | Admin  | Viewer    |
| User B | Editor | Admin     |
| User C | Viewer | No access |

## 5.1 Important JWT correction

A JWT may contain authentication identity and session information:

```
{
  "sub": "USER_101",
  "sid": "SESSION_101",
  "iss": "auth.example.com",
  "aud": "banking-api",
  "exp": 1798370600
}
```

Tenant-specific claims can be included in carefully designed systems, but they can become stale when membership or permissions change.

For sensitive banking operations, do not rely exclusively on a JWT role claim.

The backend should validate current tenant membership and permissions.

### Authentication vs authorization

| Concept           | Question                                           |
| ----------------- | -------------------------------------------------- |
| Authentication    | Who is the user?                                   |
| Tenant membership | Does the user belong to this tenant?               |
| Authorization     | Can the user perform this operation?               |
| Feature flag      | Is this product capability enabled for the tenant? |

These are separate checks.

## 5.2 ProtectedRoute

React Router can provide a frontend route guard:

```
import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../hooks/useAuth";
import { useTenant } from "../context/TenantContext";

export default function ProtectedRoute({
  allowedRoles
}) {
  const { user, isAuthenticated } = useAuth();
  const { tenantId } = useTenant();

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
      />
    );
  }

  const role = user?.tenantRoles?.[tenantId];

  if (!role || !allowedRoles.includes(role)) {
    return (
      <Navigate
        to="/unauthorized"
        replace
      />
    );
  }

  return <Outlet />;
}
```

This is a UI convenience, not a security boundary.

The backend must enforce the same authorization rules on every protected API operation.

If roles can change during a session, the frontend's role information must be refreshed or invalidated.

---

# 6. Dynamic React Router Configuration

## 6.1 Path-based tenancy

React Router v6:

```
import {
  BrowserRouter,
  Routes,
  Route
} from "react-router-dom";

import TenantLayout from "./TenantLayout";
import Login from "./pages/Login";
import Dashboard from "./pages/Dashboard";
import Settings from "./pages/Settings";

export default function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/:tenantId"
          element={<TenantLayout />}
        >
          <Route
            path="login"
            element={<Login />}
          />

          <Route
            element={
              <ProtectedRoute
                allowedRoles={["Admin", "Editor"]}
              />
            }
          >
            <Route
              path="dashboard"
              element={<Dashboard />}
            />
          </Route>

          <Route
            element={
              <ProtectedRoute
                allowedRoles={["Admin"]}
              />
            }
          >
            <Route
              path="settings"
              element={<Settings />}
            />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
```

## 6.2 TenantLayout

The layout can read the route parameter and pass it into the tenant provider.

```
import { Outlet, useParams } from "react-router-dom";
import { TenantProvider } from "./context/TenantContext";

export default function TenantLayout() {
  const { tenantId } = useParams();

  return (
    <TenantProvider tenantId={tenantId}>
      <Outlet />
    </TenantProvider>
  );
}
```

This avoids a common mistake: calling `useParams()` in a provider that is mounted outside the route containing the parameter.

## 6.3 Subdomain-based tenancy

With subdomains, the router does not need a tenant prefix:

```
<BrowserRouter>
  <TenantProvider tenantId={tenantId}>
    <Routes>
      <Route
        path="/"
        element={<Navigate to="/dashboard" />}
      />

      <Route
        path="/dashboard"
        element={<Dashboard />}
      />

      <Route
        path="/settings"
        element={<Settings />}
      />
    </Routes>
  </TenantProvider>
</BrowserRouter>
```

The application should resolve the tenant before mounting the tenant-specific route tree.

---

# 7. Axios Interceptors and Tenant-Aware API Requests

The frontend can send a tenant identifier as request context:

```
X-Tenant-ID: ACME
```

However, the backend must validate it against the authenticated user's membership and the trusted tenant registry.

Never assume that adding the header guarantees tenant isolation.

## 7.1 Axios client

```
// api/axiosClient.js

import axios from "axios";

const axiosClient = axios.create({
  baseURL: "https://api.myapp.com",
  withCredentials: true
});

export default axiosClient;
```

## 7.2 Tenant-aware API service

A useful design is to bind the tenant ID when creating a tenant-specific API client.

```
import axiosClient from "./axiosClient";

export function createTenantApi(tenantId) {
  return {
    getAccounts(signal) {
      return axiosClient.get("/accounts", {
        signal,
        headers: {
          "X-Tenant-ID": tenantId
        }
      });
    },

    getTransactions(signal) {
      return axiosClient.get("/transactions", {
        signal,
        headers: {
          "X-Tenant-ID": tenantId
        }
      });
    }
  };
}
```

This is safer than reading a mutable global tenant value inside every request interceptor.

For tenant switching, also maintain a tenant generation/version and reject responses from older tenant contexts before updating application state.

### Backend responsibilities

For each request:

1. Validate the authentication session.
2. Resolve the tenant from a trusted domain or validated tenant identifier.
3. Confirm the user's active membership.
4. Verify the required permission.
5. Scope database queries to that tenant.
6. Return only authorized data.

Example:

```
const account = await Account.findOne({
  _id: accountId,
  tenantId: req.tenant.id
});

if (!account) {
  return res.status(404).json({
    message: "Account not found"
  });
}
```

Do not use:

```
const account = await Account.findById(accountId);
```

without verifying tenant ownership.

---

# 8. Feature Flags in Multi-Tenant Applications

Feature flags control whether a product feature is available to a tenant.

Example:

```
{
  "features": {
    "betaDashboard": true,
    "aiAssistant": false,
    "advancedAnalytics": true
  }
}
```

## 8.1 Feature flag context

```
import React, { createContext, useContext } from "react";

const FeatureFlagContext = createContext({});

export function FeatureFlagProvider({
  features,
  children
}) {
  return (
    <FeatureFlagContext.Provider value={features}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

export function useFeatureFlag(featureName) {
  const features = useContext(FeatureFlagContext);

  return features[featureName] === true;
}
```

## 8.2 FeatureGuard component

```
import { useFeatureFlag } from "./FeatureFlagContext";

export function FeatureGuard({
  feature,
  fallback = null,
  children
}) {
  const enabled = useFeatureFlag(feature);

  return enabled ? children : fallback;
}
```

Usage:

```
<FeatureGuard
  feature="betaDashboard"
  fallback={<p>Feature not available</p>}
>
  <BetaDashboard />
</FeatureGuard>
```

## 8.3 Lazy loading

For large features:

```
import React, { lazy, Suspense } from "react";
import { useFeatureFlag } from "./FeatureFlagContext";

const BetaDashboard = lazy(
  () => import("./BetaDashboard")
);

export default function DashboardPage() {
  const enabled = useFeatureFlag("betaDashboard");

  if (!enabled) {
    return <div>Feature unavailable</div>;
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <BetaDashboard />
    </Suspense>
  );
}
```

### Senior-level feature flag considerations

**Feature flags are not authorization.**

Hiding a button does not prevent someone from calling the API directly.

The backend must independently enforce:

* Tenant feature availability.
* User permissions.
* Resource-level authorization.
* Feature-specific business restrictions.

For example:

```
if (!tenant.features.advancedAnalytics) {
  return res.status(403).json({
    code: "FEATURE_NOT_ENABLED"
  });
}
```

For gradual rollouts, use stable tenant identifiers to assign a deterministic percentage of tenants. Avoid random assignment on every request.

Also consider flag caching, versioning, audit logs, kill switches and rollback procedures.

---

# 9. Local Development for Subdomain-Based Tenancy

Example:

```
http://company-a.lvh.me:3000
http://company-b.lvh.me:3000
```

`lvh.me` resolves subdomains to the local machine and is useful for development. It depends on public DNS availability.

## 9.1 Vite configuration

```
// vite.config.js

import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],

  server: {
    port: 3000,

    allowedHosts: [
      "company-a.localhost",
      "company-b.localhost",
      ".lvh.me"
    ]
  }
});
```

Allow only the hostnames required for development. Avoid disabling host validation broadly.

## 9.2 Hosts file approach

Mac/Linux:

```
/etc/hosts
```

Windows:

```
C:\Windows\System32\drivers\etc\hosts
```

Add:

```
127.0.0.1 company-a.localhost
127.0.0.1 company-b.localhost
```

## 9.3 Test tenant resolution

```
console.log(window.location.hostname);
```

Expected:

```
company-a.lvh.me
```

Expected tenant:

```
company-a
```

The backend must still validate the domain-to-tenant mapping.

---

# 10. CORS and Authentication Cookies Across Subdomains

Consider:

```
Frontend:
https://tenant-a.myapp.com

Backend:
https://api.myapp.com
```

These are different origins because their hostnames differ.

However, they are generally same-site when using the same scheme and registrable domain.

This distinction matters:

* Origin is relevant to CORS.
* Site is relevant to SameSite cookie behavior.

## 10.1 Axios configuration

```
import axios from "axios";

const api = axios.create({
  baseURL: "https://api.myapp.com",
  withCredentials: true
});

export default api;
```

`withCredentials: true` tells the browser to include eligible cookies in cross-origin requests.

It does not bypass cookie domain, SameSite, Secure or browser privacy rules.

## 10.2 Express CORS configuration

Avoid this:

```
app.use(cors({
  origin: "*",
  credentials: true
}));
```

Wildcard origins cannot be used for credentialed browser CORS requests.

Use an explicit allowlist:

```
const express = require("express");
const cors = require("cors");

const app = express();

const allowedOrigins = new Set([
  "https://tenant-a.myapp.com",
  "https://tenant-b.myapp.com",
  "https://admin.myapp.com"
]);

app.use(cors({
  origin(origin, callback) {
    // Requests without Origin should not automatically
    // be treated as trusted browser origins.
    if (!origin) {
      return callback(null, false);
    }

    if (allowedOrigins.has(origin)) {
      return callback(null, true);
    }

    return callback(new Error("Origin not allowed"));
  },

  credentials: true
}));
```

For dynamic custom domains, look up the origin in a verified tenant-domain registry. Do not accept arbitrary origins merely because they end with a matching string.

For dynamically reflected origins, ensure the response varies by origin:

```
Vary: Origin
```

CORS controls browser access to responses. It is not authentication or authorization, and non-browser clients can still call the API.

## 10.3 Authentication cookie configuration

A backend on `api.myapp.com` can set a host-only cookie for `api.myapp.com`. The browser can send that cookie when the frontend makes requests to the API, provided the cookie rules and request credentials permit it.

The frontend does not need to read the cookie.

Example:

```
res.cookie("refresh_token", refreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/api/auth",
  maxAge: 7 * 24 * 60 * 60 * 1000
});
```

Prefer a host-only cookie by omitting `domain`.

If the cookie is deliberately shared across subdomains, configure the narrowest possible domain. A cookie scoped to `.myapp.com` is sent to matching subdomains, increasing exposure if one subdomain is compromised.

Where suitable, consider the `__Host-` cookie prefix:

```
res.cookie("__Host-refresh", refreshToken, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/",
  maxAge: 7 * 24 * 60 * 60 * 1000
});
```

A `__Host-` cookie must be Secure, use `Path=/`, and omit the Domain attribute.

### Important cookie security corrections

| Setting  | Purpose                                     |
| -------- | ------------------------------------------- |
| HttpOnly | Prevents JavaScript from reading the cookie |
| Secure   | Sends the cookie only over HTTPS            |
| SameSite | Controls cross-site cookie sending          |
| Domain   | Controls which hosts receive the cookie     |
| Path     | Restricts eligible request paths            |

`HttpOnly` does not prevent XSS from performing actions as the user. Malicious JavaScript may still make authenticated requests from the browser.

Use:

* Strong output encoding and input validation.
* A suitable Content Security Policy.
* CSRF protection for cookie-authenticated state-changing requests.
* Origin/Referer validation where appropriate.
* Secure session and refresh-token rotation.
* Short-lived access tokens.

`SameSite=Lax` is often appropriate for same-site subdomain deployments, but it is not a complete CSRF solution. If a genuinely cross-site deployment requires `SameSite=None`, the cookie must also use `Secure`, and third-party cookie restrictions may still affect it.

---

# 11. Tenant Data Isolation

This is one of the most important senior-level topics.

There are three common database isolation strategies.

## 11.1 Shared database and shared tables

```
accounts
--------------------------------
id | tenant_id | account_number
--------------------------------
1  | ACME      | 1001
2  | GLOBEX    | 2001
```

Every tenant-owned query must include the tenant identifier.

```
const accounts = await Account.find({
  tenantId: req.tenant.id
});
```

Advantages:

* Lower infrastructure cost.
* Easier onboarding.
* Simpler operational management.

Risks:

* Missing tenant filters.
* Cross-tenant data exposure.
* Shared resource contention.

Use database constraints, composite indexes and row-level security where appropriate.

## 11.2 Shared database, separate schemas

```
database
  |
  +-- acme_schema
  |
  +-- globex_schema
  |
  +-- bank_a_schema
```

The backend chooses the schema using trusted tenant metadata.

Validate schema identifiers against a registry; never concatenate arbitrary user input into SQL identifiers.

## 11.3 Dedicated database per tenant

```
ACME → Database A
GLOBEX → Database B
BANK A → Database C
```

Advantages:

* Stronger infrastructure isolation.
* Independent scaling and backups.
* Tenant-specific maintenance and recovery.

Trade-offs:

* Higher infrastructure cost.
* More complex connection management.
* More complex migrations and monitoring.

### Senior-level rule

The React frontend should not know which database isolation strategy is used.

That decision belongs to the backend infrastructure and repository layer.

---

# 12. Tenant Switching and Cache Isolation

Suppose a user switches:

```
Acme → Globex
```

Potential problems:

* Old API requests finish late.
* Redux contains Acme data.
* React Query returns cached Acme data.
* An old response overwrites Globex state.
* A stale 401 incorrectly triggers logout.

## 12.1 React Query cache keys

Incorrect:

```
useQuery({
  queryKey: ["accounts"],
  queryFn: fetchAccounts
});
```

Correct:

```
useQuery({
  queryKey: ["accounts", tenantId],
  queryFn: ({ signal }) =>
    fetchAccounts(tenantId, signal)
});
```

## 12.2 Tenant switching strategy

1. Increment the tenant generation.
2. Abort or cancel previous tenant requests.
3. Remove or invalidate the old tenant's cache.
4. Resolve and validate the new tenant.
5. Load new configuration and membership.
6. Render the new tenant workspace.
7. Reject responses from previous generations.

Cancellation is best effort. Stale-response validation is still required.

## 12.3 Cross-tab considerations

When multiple tabs share one authentication session:

* Keep tenant context independent per tab if users can work in different tenants simultaneously.
* Coordinate refresh-token rotation across tabs.
* Do not broadcast access tokens or refresh tokens.
* Broadcast session revocation when appropriate.
* A tenant membership revocation event should affect only that tenant.
* Do not log out the whole user because one tenant membership is revoked.

---

# 13. Backend Security Checklist

The frontend must never be the final security boundary.

| Area              | Required control                 |
| ----------------- | -------------------------------- |
| Tenant resolution | Trusted hostname/domain mapping  |
| Authentication    | Valid session or access token    |
| Membership        | Current active membership check  |
| Authorization     | Role and permission verification |
| Data queries      | Tenant-scoped queries            |
| Database          | Constraints and optional RLS     |
| Feature flags     | Backend enforcement              |
| Tenant switching  | Stale request protection         |
| Revocation        | Authoritative membership state   |
| Background jobs   | Tenant context and authorization |
| WebSockets        | Tenant-scoped subscriptions      |
| File access       | Tenant ownership validation      |
| Exports           | Tenant-scoped data access        |
| Audit             | Record tenant and user context   |

---

# 14. Common Interview Mistakes

| Incorrect statement                         | Correct senior-level explanation                                   |
| ------------------------------------------- | ------------------------------------------------------------------ |
| Axios tenant header ensures isolation       | Backend must independently validate tenant membership              |
| JWT role is always current                  | JWT claims may become stale                                        |
| ProtectedRoute secures the application      | It protects UI navigation; backend enforces authorization          |
| HttpOnly prevents XSS                       | It prevents cookie reading, not authenticated actions              |
| CORS prevents unauthorized API calls        | CORS is browser response-access policy, not API authorization      |
| Wildcard CORS works with cookies            | Credentialed CORS requires an explicit allowed origin              |
| Domain=.myapp.com is always required        | Host-only API cookies often work without sharing across subdomains |
| Feature flags are permissions               | Flags control availability; authorization controls user access     |
| Clearing React state guarantees security    | Backend enforcement remains mandatory                              |
| A successful refresh restores tenant access | Refresh validates the session, not every tenant membership         |

---

# 15. Senior React Interview Questions

### Level 1 — Fundamentals

1. What is multi-tenancy?
2. What is the difference between subdomain and path-based tenancy?
3. How do you resolve a tenant before rendering React?
4. Why use React Context for tenant configuration?
5. How do CSS variables support dynamic branding?
6. How do you implement tenant-specific feature flags?
7. How do you configure React Router for multiple tenants?
8. How do you load tenant logos dynamically?

### Level 2 — Advanced React

1. How do you prevent stale tenant configuration responses?
2. How do you cancel requests during tenant switching?
3. How do you isolate React Query caches by tenant?
4. How do you prevent Redux data from leaking between tenants?
5. How do you implement tenant-specific protected routes?
6. How do you lazy-load tenant-specific features?
7. How do you prevent a flash of the previous tenant's theme?
8. How do you handle tenant switching across multiple browser tabs?

### Level 3 — Senior Architecture and Security

 1. How do you prevent cross-tenant data leakage?
 2. How do you handle membership revocation while the user is logged in?
 3. How do you rotate refresh tokens across multiple tabs?
 4. How do you design tenant isolation at the database level?
 5. How do you handle CORS and cookies across subdomains?
 6. How do you ensure an old tenant API response cannot overwrite the current tenant's state?
 7. How do you design tenant-aware WebSocket subscriptions?
 8. How do you handle a tenant switching during a financial transaction?
 9. How do you guarantee that feature flags cannot bypass backend authorization?

---

# 16. Final Senior-Level Interview Answer

If an interviewer asks how you would design a production-ready multi-tenant React application, explain:

> I would design the application around tenant resolution, tenant configuration, authentication, authorization, routing and data isolation.
>
> On the frontend, I would resolve the tenant from the hostname or route, load its configuration through a Tenant Provider, and apply branding using CSS custom properties.
>
> I would manage tenant-specific features through a feature flag context and use React Router for protected navigation. For API communication, I would use an Axios client with tenant-aware request context and tenant-specific cache keys.
>
> For security, I would never trust the tenant ID received from the frontend. The backend would independently resolve or validate the tenant, authenticate the user, verify current tenant membership and permissions, and scope every database query to that tenant.
>
> I would also handle tenant switching carefully by cancelling old requests, clearing tenant-specific state, preventing stale responses and isolating caches.
>
> For subdomain-based deployments, I would configure explicit CORS origins, secure HttpOnly authentication cookies and appropriate CSRF protections.
>
> Finally, I would choose the database isolation strategy based on the tenant's security, scalability and operational requirements.

**My senior-level recommendation:** Emphasize that multi-tenancy is not primarily a React routing problem. It is an end-to-end isolation problem involving the browser, API, authorization layer, database, background jobs and real-time communication.

## **Most important corrections to remember**

There are five corrections I would particularly emphasize in your interview:

1. **Tenant header is not security:** `X-Tenant-ID` identifies the requested context; the backend verifies membership.
2. **JWT roles can become stale:** validate current membership for sensitive operations.
3. **HttpOnly is not complete XSS protection:** it prevents JavaScript from reading the cookie, but malicious scripts may still perform authenticated actions.
4. **Cookie domain sharing is not always necessary:** a host-only cookie on the API domain can work with cross-origin credentialed requests.
5. **CORS is not authorization:** always enforce authentication, tenant membership and permissions on the backend.

A good next exercise is to implement this architecture incrementally, starting with tenant resolution and the `TenantProvider`, then adding dynamic themes, feature flags, and tenant-isolated API requests.

*************************

# **Multi-Tenant React Interview Preparation — 25 Questions with Answers**

These answers are structured for a Senior React Developer interview, with practical examples and banking/enterprise scenarios.

# **Level 1 — Fundamentals**

## **1. What is multi-tenancy?**

<details><summary>Show Answer</summary>


Multi-tenancy is an architecture where a single application codebase serves multiple customers or organizations called tenants.

Each tenant can have independent:

* Branding and themes.
* Users and roles.
* Feature flags.
* Business configurations.
* Data and permissions.

**Example:**

```plaintext
React Application
       |
       |------ Acme Bank
       |
       |------ Globex Bank
       |
       |------ ABC Insurance
```

All tenants use the same React application, but their data and configurations remain isolated.

**Real-world example:** A banking SaaS platform where multiple banks use the same application but cannot access one another's customer accounts.


</details>

## **2. Difference between subdomain and path-based tenancy?**

<details><summary>Show Answer</summary>


There are two common approaches.

**Subdomain-based**

```plaintext
acme.myapp.com/dashboard
globex.myapp.com/dashboard
```

Tenant identity comes from the hostname.

**Path-based**

```plaintext
myapp.com/acme/dashboard
myapp.com/globex/dashboard
```

Tenant identity comes from the URL path.

| Criteria              | Subdomain      | Path            |
| --------------------- | -------------- | --------------- |
| Tenant identification | Hostname       | URL segment     |
| React Router          | Normal routes  | Tenant prefix   |
| Custom domains        | Supported      | Not directly    |
| CORS                  | Often required | Usually simpler |
| Cookie handling       | Requires care  | Usually simpler |
| White-labeling        | Better         | Limited         |

**Interview conclusion:** I prefer subdomains for white-label enterprise applications and path-based tenancy for simpler SaaS applications.


</details>

## **3. How do you resolve a tenant before rendering React?**

<details><summary>Show Answer</summary>


I resolve the tenant using the hostname or URL path before rendering the tenant-specific application.

Example:

```javascript
function getTenantId() {
  const hostname = window.location.hostname;

  if (hostname.endsWith(".myapp.com")) {
    return hostname.replace(".myapp.com", "");
  }

  return null;
}
```

Then initialize the application:

```javascript
const tenantId = getTenantId();

if (!tenantId) {
  root.render(<PublicLandingPage />);
} else {
  root.render(
    <TenantProvider tenantId={tenantId}>
      <App />
    </TenantProvider>
  );
}
```

**Important:** This resolves the tenant for frontend presentation. The backend independently validates the hostname against its trusted tenant registry.


</details>

## **4. Why use React Context for tenant configuration?**

<details><summary>Show Answer</summary>


Tenant configuration is required by multiple components.

For example:

* Header needs the tenant logo.
* Sidebar needs tenant-specific navigation.
* Dashboard needs feature flags.
* Buttons need theme colors.
* API services need tenant context.

Without Context, we would pass props through multiple component levels, creating prop drilling.

Example:

```javascript
const TenantContext = createContext(null);

export function TenantProvider({ config, children }) {
  return (
    <TenantContext.Provider value={config}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  return useContext(TenantContext);
}
```

Usage:

```javascript
function Header() {
  const tenant = useTenant();

  return <h1>{tenant.tenantName}</h1>;
}
```

**Senior-level point:** Context is appropriate for relatively stable tenant configuration. For frequently changing, complex shared state, Redux Toolkit or another state-management solution may be more appropriate.


</details>

## **5. How do CSS variables support dynamic branding?**

<details><summary>Show Answer</summary>


CSS variables allow us to dynamically change application styling without creating separate CSS files for each tenant.

Example API response:

```json
{
  "primaryColor": "#2563eb",
  "secondaryColor": "#1e40af",
  "buttonRadius": "8px"
}
```

Apply these values:

```javascript
function applyTheme(theme) {
  const root = document.documentElement;

  root.style.setProperty(
    "--primary-color",
    theme.primaryColor
  );

  root.style.setProperty(
    "--secondary-color",
    theme.secondaryColor
  );

  root.style.setProperty(
    "--button-radius",
    theme.buttonRadius
  );
}
```

CSS:

```css
.primary-button {
  background: var(--primary-color);
  border-radius: var(--button-radius);
}
```

When the tenant changes, we load the new theme and replace the variables.

**Benefits:**

* No separate CSS bundle per tenant.
* Runtime theme changes.
* Easier white-labeling.
* No frontend deployment required for ordinary branding updates.

Validate the values before injecting them into the DOM.


</details>

## **6. How do you implement tenant-specific feature flags?**

<details><summary>Show Answer</summary>


The backend returns enabled features as part of tenant configuration.

```json
{
  "features": {
    "betaDashboard": true,
    "aiAssistant": false,
    "advancedAnalytics": true
  }
}
```

Store these features in Context.

```javascript
const FeatureContext = createContext({});

export function useFeatureFlag(name) {
  const features = useContext(FeatureContext);

  return features[name] === true;
}
```

Create a reusable component:

```javascript
function FeatureGuard({ feature, children }) {
  const enabled = useFeatureFlag(feature);

  return enabled ? children : null;
}
```

Usage:

```javascript
<FeatureGuard feature="betaDashboard">
  <BetaDashboard />
</FeatureGuard>
```

**Important interview point:** Feature flags control UI visibility, not authorization. The backend must independently check whether the feature is enabled before executing protected functionality.


</details>

## **7. How do you configure React Router for multiple tenants?**

<details><summary>Show Answer</summary>


For path-based tenancy, use a dynamic route parameter.

```javascript
<BrowserRouter>
  <Routes>
    <Route path="/:tenantId" element={<TenantLayout />}>
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="settings" element={<Settings />} />
      <Route path="login" element={<Login />} />
    </Route>
  </Routes>
</BrowserRouter>
```

Get the tenant ID using `useParams()` inside the matching route:

```javascript
function TenantLayout() {
  const { tenantId } = useParams();

  return (
    <TenantProvider tenantId={tenantId}>
      <Outlet />
    </TenantProvider>
  );
}
```

For subdomain tenancy, resolve the tenant from the hostname and use normal React Router paths such as `/dashboard`.

**Senior-level point:** Protected routes improve navigation and user experience, but backend APIs must enforce authorization.


</details>

## **8. How do you load tenant logos dynamically?**

<details><summary>Show Answer</summary>


The backend returns a tenant-specific logo URL.

```json
{
  "tenantName": "Acme Bank",
  "logoUrl": "https://cdn.example.com/acme.png"
}
```

React component:

```javascript
function TenantLogo() {
  const { config } = useTenant();

  return (
    <img
      src={config.logoUrl}
      alt={`${config.tenantName} logo`}
    />
  );
}
```

I would validate the URL and restrict it to approved HTTPS image sources.

I would also provide a fallback logo if the image fails to load.

```javascript
function TenantLogo() {
  const { config } = useTenant();
  const [failed, setFailed] = useState(false);

  return (
    <img
      src={failed ? "/default-logo.png" : config.logoUrl}
      alt={`${config.tenantName} logo`}
      onError={() => setFailed(true)}
    />
  );
}
```


</details>

# **Level 2 — Advanced React**

## **9. How do you prevent stale tenant configuration responses?**

**Scenario:**

```plaintext
User opens Acme
    |
Acme config request starts
    |
User switches to Globex
    |
Globex config request starts
    |
Globex response arrives
    |
Acme response arrives late
```

Without protection, the old Acme response might overwrite Globex configuration.

<details><summary>Show Answer</summary>


Use `AbortController` and a request identity or tenant generation check.

```javascript
useEffect(() => {
  const controller = new AbortController();

  async function loadConfig() {
    try {
      const response = await fetch(
        `/api/tenants/${tenantId}/config`,
        { signal: controller.signal }
      );

      if (!response.ok) {
        throw new Error("Configuration request failed");
      }

      const data = await response.json();

      if (data.tenantId === tenantId) {
        setConfig(data);
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        console.error(error);
      }
    }
  }

  loadConfig();

  return () => controller.abort();
}, [tenantId]);
```

**Key point:** Cancellation is useful, but stale-response validation is still necessary.


</details>

## **10. How do you cancel requests during tenant switching?**

<details><summary>Show Answer</summary>


I use `AbortController` to cancel requests belonging to the previous tenant.

```javascript
const controller = new AbortController();

async function getAccounts(tenantId) {
  const response = await axios.get("/accounts", {
    signal: controller.signal,
    headers: {
      "X-Tenant-ID": tenantId
    }
  });

  return response.data;
}
```

When switching tenants:

```javascript
controller.abort();
```

Then create a new controller for the next tenant.

For an application with many API calls, I would manage controllers through a tenant request manager rather than one global controller.

**Senior-level consideration:** Do not cancel a shared request just because one component unmounts if other components still depend on it.


</details>

## **11. How do you isolate React Query caches by tenant?**

<details><summary>Show Answer</summary>


Include tenant ID in every tenant-specific query key.

Incorrect:

```javascript
useQuery({
  queryKey: ["accounts"],
  queryFn: fetchAccounts
});
```

Correct:

```javascript
useQuery({
  queryKey: ["accounts", tenantId],
  queryFn: ({ signal }) =>
    fetchAccounts(tenantId, signal)
});
```

For an individual account:

```javascript
queryKey: ["account", tenantId, accountId]
```

On tenant switching, cancel and remove queries belonging to the old tenant.

```javascript
await queryClient.cancelQueries({
  queryKey: ["accounts", oldTenantId]
});

queryClient.removeQueries({
  queryKey: ["accounts", oldTenantId]
});
```

**Important:** Every query family must consistently include the tenant ID, not just account queries.


</details>

## **12. How do you prevent Redux data from leaking between tenants?**

<details><summary>Show Answer</summary>


I would use tenant-aware state and validate incoming actions.

Example:

```javascript
const initialState = {
  activeTenantId: null,
  accounts: []
};

function accountReducer(state = initialState, action) {
  switch (action.type) {
    case "TENANT_CHANGED":
      return {
        ...state,
        activeTenantId: action.payload.tenantId,
        accounts: []
      };

    case "ACCOUNTS_LOADED":
      if (
        action.payload.tenantId !== state.activeTenantId
      ) {
        return state;
      }

      return {
        ...state,
        accounts: action.payload.accounts
      };

    default:
      return state;
  }
}
```

When the tenant changes:

1. Update the active tenant.
2. Clear tenant-specific data.
3. Cancel old requests.
4. Reject stale actions.
5. Load the new tenant's data.

In production, I would also track a tenant generation or request ID to handle multiple requests within the same tenant.


</details>

## **13. How do you implement tenant-specific protected routes?**

<details><summary>Show Answer</summary>


A user can have different roles in different tenants.

Example:

```javascript
const roles = {
  ACME: "Admin",
  GLOBEX: "Viewer"
};
```

Protected route:

```javascript
function ProtectedRoute({ allowedRoles }) {
  const { user, isAuthenticated } = useAuth();
  const { tenantId } = useTenant();

  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  const role = user.tenantRoles?.[tenantId];

  if (!allowedRoles.includes(role)) {
    return <Navigate to="/unauthorized" replace />;
  }

  return <Outlet />;
}
```

**Important:** The frontend role check is not sufficient. The backend must independently verify the current role and permission.


</details>

## **14. How do you lazy-load tenant-specific features?**

<details><summary>Show Answer</summary>


Use `React.lazy()` and `Suspense`.

```javascript
const AnalyticsDashboard = lazy(
  () => import("./AnalyticsDashboard")
);
```

Then:

```javascript
function AnalyticsPage() {
  const enabled = useFeatureFlag("advancedAnalytics");

  if (!enabled) {
    return <div>Feature unavailable</div>;
  }

  return (
    <Suspense fallback={<div>Loading...</div>}>
      <AnalyticsDashboard />
    </Suspense>
  );
}
```

Benefits:

* Reduced initial JavaScript bundle.
* Faster initial application loading.
* Large feature code downloaded only when needed.

**Senior-level point:** Lazy loading is a performance optimization, not a security mechanism. The feature's APIs must still enforce access rules.


</details>

## **15. How do you prevent a flash of the previous tenant's theme?**

**Scenario:**

```plaintext
Acme theme displayed
      |
User switches to Globex
      |
Globex configuration loading
      |
Acme colors still visible
      |
Globex theme applied
```

<details><summary>Show Answer</summary>


I would reset the old theme immediately and block the tenant workspace until the new theme is ready.

```javascript
function resetTheme() {
  const root = document.documentElement;

  root.style.removeProperty("--primary-color");
  root.style.removeProperty("--background-color");
}
```

Then:

```javascript
useEffect(() => {
  resetTheme();
  loadTenantTheme();
}, [tenantId]);
```

For server-rendered applications, I would resolve the tenant and render its theme into the initial HTML to avoid FOUC.

**Important:** A loading state alone is insufficient if the old theme remains applied to the document.


</details>

## **16. How do you handle tenant switching across multiple browser tabs?**

<details><summary>Show Answer</summary>


First, I distinguish authentication state from tenant context.

* Authentication session can be shared across tabs.
* Tenant context can remain independent per tab.
* Tenant switching in one tab should not automatically change another tab's tenant.

For cross-tab communication, use `BroadcastChannel`.

```javascript
const channel = new BroadcastChannel("auth-channel");

channel.postMessage({
  type: "SESSION_REFRESHED"
});

channel.onmessage = event => {
  if (event.data.type === "SESSION_REVOKED") {
    logoutCurrentTab();
  }
};
```

For refresh-token rotation, coordinate refresh attempts using the Web Locks API where supported, and make the backend refresh operation safe against concurrent retries.

Never broadcast access tokens or refresh tokens.

**Senior-level point:** BroadcastChannel is a notification mechanism, not an authorization mechanism.


</details>

# **Level 3 — Senior Architecture and Security**

## **17. How do you prevent cross-tenant data leakage?**

<details><summary>Show Answer</summary>


I enforce tenant isolation at multiple layers.

**Frontend:**

* Tenant-aware React Query keys.
* Tenant-specific Redux state.
* Stale request rejection.
* Cache cleanup on tenant switching.

**Backend:**

* Validate the authenticated user.
* Resolve the trusted tenant.
* Validate current tenant membership.
* Enforce permissions.
* Scope every database query by tenant ID.

Example:

```javascript
const account = await Account.findOne({
  _id: accountId,
  tenantId: req.tenant.id
});
```

**Database:**

* Tenant-aware indexes.
* Composite unique constraints.
* Row-level security where supported.
* Tenant-scoped repository methods.

Also test cross-tenant access explicitly.

Example:

```plaintext
User A belongs to ACME.
User A requests a GLOBEX account.
Expected: Access denied.
```

**Interview conclusion:** Frontend isolation improves correctness, but backend and database isolation enforce security.


</details>

## **18. How do you handle membership revocation while the user is logged in?**

**Scenario:**

An administrator revokes a user's Acme membership while the user is viewing the Acme dashboard.

<details><summary>Show Answer</summary>


I separate three concepts:

1. Authentication session validity.
2. Tenant membership validity.
3. Operation authorization.

Revoking Acme membership should not automatically revoke the user's entire login session if Globex membership remains active.

Backend:

* Update Acme membership to `REVOKED`.
* Keep the global session active.
* Validate current membership on Acme requests.
* Deny new Acme requests with HTTP 403.
* Continue allowing authorized Globex requests.

Frontend:

* Receive a revocation notification through WebSocket or SSE.
* Clear Acme-specific cache and state.
* Hide Acme data.
* Redirect to an authorized tenant.

For financial operations, authorization and transaction commit must be coordinated so that revocation cannot be bypassed by an earlier authorization check.

**Important:** WebSocket notification is not enough. Backend validation remains mandatory even if the browser misses the notification.


</details>

## **19. How do you rotate refresh tokens across multiple tabs?**

<details><summary>Show Answer</summary>


The problem is that multiple tabs may attempt refresh-token rotation simultaneously.

Example:

```plaintext
Tab 1 → Refresh RT1
Tab 2 → Refresh RT1
```

If both refresh independently, one may invalidate the token used by the other.

My solution:

1. Store the refresh token in a Secure, HttpOnly cookie.
2. Use Web Locks to coordinate refresh attempts across tabs.
3. Check whether the session has already been refreshed.
4. Refresh only when necessary.
5. Notify other tabs through BroadcastChannel.
6. Implement atomic refresh-token rotation on the backend.

Backend should maintain refresh-token family information:

```plaintext
RT1 → RT2 → RT3
```

It should distinguish legitimate concurrent retries from actual token reuse.

**Important:** Browser coordination is best effort. Backend rotation must be atomic and retry-safe regardless of tab coordination.


</details>

## **20. How do you design tenant isolation at the database level?**

<details><summary>Show Answer</summary>


There are three common approaches.

| Strategy           | Description                    | Suitable for                      |
| ------------------ | ------------------------------ | --------------------------------- |
| Shared tables      | One database, tenant_id column | Many smaller tenants              |
| Separate schemas   | One schema per tenant          | Stronger logical isolation        |
| Separate databases | Dedicated database per tenant  | High-isolation enterprise clients |


</details>

### **Shared table example**

```sql
CREATE TABLE accounts (
    id BIGINT PRIMARY KEY,
    tenant_id VARCHAR(100) NOT NULL,
    account_number VARCHAR(100) NOT NULL,
    balance DECIMAL(18,2) NOT NULL,

    UNIQUE (tenant_id, account_number)
);
```

Query:

```sql
SELECT *
FROM accounts
WHERE tenant_id = 'ACME'
AND id = 1001;
```

### **Senior-level considerations**

* Composite indexes beginning with tenant ID.
* Tenant-aware unique constraints.
* Database row-level security where appropriate.
* Tenant-aware background jobs.
* Tenant-aware file storage and exports.
* Connection pool management for dedicated databases.
* Automated cross-tenant isolation tests.

The backend chooses the isolation strategy; React should not know about it.

## **21. How do you handle CORS and cookies across subdomains?**

<details><summary>Show Answer</summary>


Example:

```plaintext
Frontend:
https://acme.myapp.com

Backend:
https://api.myapp.com
```

These are different origins, so credentialed CORS is needed for browser API requests.

Axios:

```javascript
const api = axios.create({
  baseURL: "https://api.myapp.com",
  withCredentials: true
});
```

Backend:

```javascript
app.use(cors({
  origin: [
    "https://acme.myapp.com",
    "https://globex.myapp.com"
  ],
  credentials: true
}));
```

Cookie:

```javascript
res.cookie("refresh_token", token, {
  httpOnly: true,
  secure: true,
  sameSite: "lax",
  path: "/api/auth"
});
```

I prefer a host-only cookie on the API host unless cross-subdomain cookie sharing is genuinely required.

For cookie-authenticated state-changing endpoints, I also implement CSRF protection.

**Important:** CORS does not prevent unauthorized API access. Authentication and authorization are separate backend responsibilities.


</details>

## **22. How do you ensure an old tenant API response cannot overwrite the current tenant's state?**

**Scenario:**

```plaintext
Acme request starts.
User switches to Globex.
Globex request completes.
Acme request completes later.
```

<details><summary>Show Answer</summary>


I use three protections:

1. Abort previous tenant requests.
2. Track the current tenant generation.
3. Validate tenant identity before updating state.

Example:

```javascript
let tenantGeneration = 0;

function switchTenant(tenantId) {
  tenantGeneration++;

  return {
    tenantId,
    generation: tenantGeneration
  };
}
```

Request:

```javascript
async function fetchAccounts(context) {
  const response = await api.get("/accounts", {
    headers: {
      "X-Tenant-ID": context.tenantId
    }
  });

  if (context.generation !== tenantGeneration) {
    throw new Error("STALE_RESPONSE");
  }

  return response.data;
}
```

In Redux Toolkit, I would include `tenantId` and `generation` in the thunk payload and validate them in the reducer.

**Senior-level point:** Cancellation is not sufficient. A response may already be completed or cancellation may arrive too late. State updates must reject stale data.


</details>

## **23. How do you design tenant-aware WebSocket subscriptions?**

<details><summary>Show Answer</summary>


When the user connects, the backend authenticates the connection and validates the tenant membership before subscribing the user to tenant-specific events.

Example:

```javascript
socket.emit("subscribe", {
  tenantId: "ACME"
});
```

Backend pseudocode:

```javascript
socket.on("subscribe", async ({ tenantId }) => {
  const allowed = await validateMembership(
    socket.user.id,
    tenantId
  );

  if (!allowed) {
    socket.emit("error", {
      code: "TENANT_ACCESS_DENIED"
    });

    return;
  }

  socket.join(`tenant:${tenantId}`);
});
```

In production, also:

* Derive the authenticated user from the verified connection.
* Validate tenant identity against trusted configuration.
* Check authorization for every subscription.
* Revalidate or terminate subscriptions after membership revocation.
* Avoid exposing sensitive information in event payloads.
* Use event IDs or sequence numbers to handle duplicates and ordering.

**Important:** Never trust a client-provided room name as authorization.


</details>

## **24. How do you handle tenant switching during a financial transaction?**

**Scenario:**

A user starts a ₹50,000 transfer in Acme and switches to Globex before receiving the confirmation.

<details><summary>Show Answer</summary>


I separate the financial transaction lifecycle from the current React tenant context.

Once the user submits a transfer:

1. Capture the original tenant ID.
2. Generate a stable idempotency key.
3. Submit the transfer to the backend.
4. Backend validates membership and transaction permissions.
5. Backend records the transaction with its tenant ID.
6. Process external payment operations using a durable workflow.
7. Reconcile uncertain outcomes rather than blindly retrying.

Example request:

```json
{
  "tenantId": "ACME",
  "amount": 50000,
  "idempotencyKey": "TRANSFER-10001"
}
```

The backend validates that the authenticated user belongs to Acme and has permission to transfer.

The tenant ID and idempotency key must be bound to the transaction record. A retry with the same key but a different tenant or payload must be rejected.

If the user switches to Globex, the original Acme transaction continues independently.

The frontend must not silently change the tenant associated with an already-submitted transaction.

For external payment providers, I would use:

* Transactional outbox.
* Idempotent payment operations.
* Durable transaction state machine.
* Reconciliation jobs.
* Compensating transactions where appropriate.

**Interview conclusion:** Tenant switching must not change the identity, authorization context or financial lifecycle of an already-submitted transaction.


</details>

## **25. How do you guarantee feature flags cannot bypass backend authorization?**

<details><summary>Show Answer</summary>


I treat feature flags and authorization as two independent checks.

Feature flag:

```plaintext
Is advanced analytics enabled for Acme?
```

Authorization:

```plaintext
Can this particular user access advanced analytics?
```

Both must be true.

Frontend:

```javascript
{isFeatureEnabled &&
 hasPermission("ANALYTICS_READ") && (
   <AnalyticsDashboard />
)}
```

Backend:

```javascript
if (!tenant.features.advancedAnalytics) {
  return res.status(403).json({
    code: "FEATURE_NOT_ENABLED"
  });
}

if (!user.permissions.includes("ANALYTICS_READ")) {
  return res.status(403).json({
    code: "INSUFFICIENT_PERMISSION"
  });
}
```

The backend must independently load or validate current feature availability and permissions.

A user must not be able to bypass restrictions by:

* Editing Redux state.
* Modifying React Context.
* Changing local storage.
* Calling APIs directly.
* Manipulating request headers.
* Accessing hidden routes manually.

**Senior-level conclusion:** Feature flags control product availability; authorization controls access to functionality and data. Neither replaces the other.


</details>

# **Final interview revision sheet**

| Level   | Most important concept                                                             |
| ------- | ---------------------------------------------------------------------------------- |
| Level 1 | Tenant resolution, Context, routing, themes                                        |
| Level 2 | Request cancellation, cache isolation, stale responses                             |
| Level 3 | Backend authorization, database isolation, token rotation, transaction correctness |

## **Self-assessment**

**Track your interview preparation**

**Fundamentals**

0/8

**Advanced React**

0/8

**Architecture and Security**

0/9

**Total completed**

# **0/25**

Reset progress

**My recommendation:** Practise Levels 1 and 2 first, then spend extra time on Questions 17–25. Those questions distinguish a developer who knows React from a senior engineer who understands production architecture, security and distributed systems.
