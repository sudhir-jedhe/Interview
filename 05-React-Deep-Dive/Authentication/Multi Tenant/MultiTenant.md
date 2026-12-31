***MultiTenant.md***

### Multi-Tenant React Application Interview Questions

Architecting a **Multi-Tenant React Application**—where a single frontend codebase serves multiple distinct clients or organizations (tenants) with customized branding, isolated data contexts, and feature flags—is a favorite advanced topic in senior full-stack interviews.

The most common multi-tenant React interview questions focus on specific technical pillars.

---

### 1. Tenant Resolution & Routing Architecture

#### Q: How do you identify the current tenant on the frontend when the app loads?

- **Answer:** Tenant resolution typically happens through one of three strategies:

1. **Subdomain-based:** (e.g., `acme.app.com` or `tenant1.saas.com`). Extracted via `window.location.hostname`.
2. **Path-based:** (e.g., `[app.com/acme/dashboard](https://app.com/acme/dashboard)`). Extracted via React Router's dynamic URL parameters (`/app/:tenantId/*`).
3. **Custom Domain:** (e.g., `portal.acmeclient.com`). Handled via reverse proxy (like Nginx/Cloudflare) mapping to the main React application and injecting tenant headers or flags.

- **Code Example (Subdomain Extraction):**

```javascript
const getTenantFromSubdomain = () => {
  const host = window.location.hostname; // e.g., "acme.myapp.com"
  const parts = host.split(".");
  // Assuming local development or standard structure
  if (parts.length > 2 && parts[0] !== "www") {
    return parts[0]; // "acme"
  }
  return null; // Default or fallback tenant
};
```

#### Q: How do you configure React Router to handle dynamic tenant path prefixes gracefully?

- **Answer:** If your app uses path-based tenancy (`/tenant-a/dashboard`, `/tenant-b/dashboard`), you use a layout wrapper route with a parameter slot (`/:tenantId/*`) to capture the tenant context across all nested routes.
- **Code Example:**

```jsx
import { Routes, Route, useParams, Outlet } from "react-router-dom";

const TenantLayout = () => {
  const { tenantId } = useParams();
  // Validate tenant or store in context here
  return (
    <TenantProvider tenantId={tenantId}>
      <div className="tenant-shell">
        <Outlet /> {/* Renders tenant-specific pages */}
      </div>
    </TenantProvider>
  );
};

export default function App() {
  return (
    <Routes>
      <Route path="/:tenantId" element={<TenantLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
```

---

### 2. Tenant-Specific Branding & Theming (Dynamic UI)

#### Q: How do you dynamically apply tenant-specific branding (logos, primary colors, typography) at runtime in React without hardcoding styles?

- **Answer:**

1. Fetch tenant metadata (theme config JSON) from the backend API during the initial app boot or route resolution phase.
2. Inject these values dynamically into **CSS Custom Properties (CSS Variables)** on the root HTML element or container wrapper.
3. Use CSS variables inside your Tailwind configuration or vanilla CSS modules.

- **Code Example:**

```jsx
import { useEffect } from "react";

const useTenantTheme = (themeConfig) => {
  useEffect(() => {
    if (!themeConfig) return;
    const root = document.documentElement;
    root.style.setProperty("--primary-color", themeConfig.primaryColor);
    root.style.setProperty("--border-radius", themeConfig.borderRadius);
    // Change favicon or document title dynamically
    document.title = themeConfig.companyName;
    document.getElementById("favicon").href = themeConfig.logoUrl;
  }, [themeConfig]);
};
```

---

### 3. State Management & API Data Isolation

#### Q: How do you ensure that all outgoing API requests from your React app automatically target the correct tenant data without manual overhead?

- **Answer:** Use an Axios or Fetch wrapper (instance) that automatically attaches the active tenant identifier either as a custom header (e.g., `X-Tenant-ID`) or includes it in the base URL configuration.
- **Code Example:**

```javascript
import axios from "axios";

const createTenantApi = (tenantId) => {
  const api = axios.create({
    baseURL: "https://api.saasplatform.com/v1",
    headers: {
      "X-Tenant-ID": tenantId,
    },
    withCredentials: true,
  });
  return api;
};

// Usage inside a React Context provider
export const TenantApiContext = React.createContext(null);
```

#### Q: How do you handle tenant-specific feature flags (e.g., Tenant A has a "Beta Analytics" feature enabled, but Tenant B does not)?

- **Answer:** Combine the tenant configuration payload fetched on boot with a React Higher-Order Component (HOC) or custom feature-flag hook.
- **Code Example:**

```jsx
const useFeatureFlag = (featureKey) => {
  const { features } = useTenantContext(); // Provided by Tenant Provider
  return !!features?.[featureKey];
};

const BetaAnalyticsWidget = () => {
  const isEnabled = useFeatureFlag("beta_analytics");
  if (!isEnabled) return null;
  return <AdvancedCharts />;
};
```

---

### 4. Security & Performance Challenges in Multi-Tenant Frontends

#### Q: What are the security risks of caching data in a client-side state manager (like Redux or React Query) in a shared multi-tenant device or public terminal?

- **Answer:** If a user logs out and another user from a *different* tenant logs into the same browser instance, cached queries in memory or persistent client storage (localStorage/IndexedDB) can leak sensitive cross-tenant data.
- **Mitigation:**

1. Implement a complete cache purge function (`queryClient.clear()` or Redux store reset) inside your global logout handler.
2. Avoid storing sensitive tenant payload data in `localStorage` long-term; rely on memory-based state caches with short TTLs.

Would you like to explore how to implement multi-tenant SSR (Server-Side Rendering) with Next.js for better SEO and initial load performance?

### Multi-Tenant React Application Interview Questions

Architecting a **Multi-Tenant React Application**—where a single frontend codebase serves multiple distinct clients or organizations (tenants) with customized branding, isolated data contexts, and feature flags—is a favorite advanced topic in senior full-stack interviews.

The most common multi-tenant React interview questions focus on specific technical pillars.

---

### 1. Tenant Resolution & Routing Architecture

#### Q: How do you identify the current tenant on the frontend when the app loads?

- **Answer:** Tenant resolution typically happens through one of three strategies:

1. **Subdomain-based:** (e.g., `acme.app.com` or `tenant1.saas.com`). Extracted via `window.location.hostname`.
2. **Path-based:** (e.g., `[app.com/acme/dashboard](https://app.com/acme/dashboard)`). Extracted via React Router's dynamic URL parameters (`/app/:tenantId/*`).
3. **Custom Domain:** (e.g., `portal.acmeclient.com`). Handled via reverse proxy (like Nginx/Cloudflare) mapping to the main React application and injecting tenant headers or flags.

- **Code Example (Subdomain Extraction):**

```javascript
const getTenantFromSubdomain = () => {
  const host = window.location.hostname; // e.g., "acme.myapp.com"
  const parts = host.split(".");
  // Assuming local development or standard structure
  if (parts.length > 2 && parts[0] !== "www") {
    return parts[0]; // "acme"
  }
  return null; // Default or fallback tenant
};
```

#### Q: How do you configure React Router to handle dynamic tenant path prefixes gracefully?

- **Answer:** If your app uses path-based tenancy (`/tenant-a/dashboard`, `/tenant-b/dashboard`), you use a layout wrapper route with a parameter slot (`/:tenantId/*`) to capture the tenant context across all nested routes.
- **Code Example:**

```jsx
import { Routes, Route, useParams, Outlet } from "react-router-dom";

const TenantLayout = () => {
  const { tenantId } = useParams();
  // Validate tenant or store in context here
  return (
    <TenantProvider tenantId={tenantId}>
      <div className="tenant-shell">
        <Outlet /> {/* Renders tenant-specific pages */}
      </div>
    </TenantProvider>
  );
};

export default function App() {
  return (
    <Routes>
      <Route path="/:tenantId" element={<TenantLayout />}>
        <Route path="dashboard" element={<Dashboard />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}
```

---

### 2. Tenant-Specific Branding & Theming (Dynamic UI)

#### Q: How do you dynamically apply tenant-specific branding (logos, primary colors, typography) at runtime in React without hardcoding styles?

- **Answer:**

1. Fetch tenant metadata (theme config JSON) from the backend API during the initial app boot or route resolution phase.
2. Inject these values dynamically into **CSS Custom Properties (CSS Variables)** on the root HTML element or container wrapper.
3. Use CSS variables inside your Tailwind configuration or vanilla CSS modules.

- **Code Example:**

```jsx
import { useEffect } from "react";

const useTenantTheme = (themeConfig) => {
  useEffect(() => {
    if (!themeConfig) return;
    const root = document.documentElement;
    root.style.setProperty("--primary-color", themeConfig.primaryColor);
    root.style.setProperty("--border-radius", themeConfig.borderRadius);
    // Change favicon or document title dynamically
    document.title = themeConfig.companyName;
    document.getElementById("favicon").href = themeConfig.logoUrl;
  }, [themeConfig]);
};
```

---

### 3. State Management & API Data Isolation

#### Q: How do you ensure that all outgoing API requests from your React app automatically target the correct tenant data without manual overhead?

- **Answer:** Use an Axios or Fetch wrapper (instance) that automatically attaches the active tenant identifier either as a custom header (e.g., `X-Tenant-ID`) or includes it in the base URL configuration.
- **Code Example:**

```javascript
import axios from "axios";

const createTenantApi = (tenantId) => {
  const api = axios.create({
    baseURL: "https://api.saasplatform.com/v1",
    headers: {
      "X-Tenant-ID": tenantId,
    },
    withCredentials: true,
  });
  return api;
};

// Usage inside a React Context provider
export const TenantApiContext = React.createContext(null);
```

#### Q: How do you handle tenant-specific feature flags (e.g., Tenant A has a "Beta Analytics" feature enabled, but Tenant B does not)?

- **Answer:** Combine the tenant configuration payload fetched on boot with a React Higher-Order Component (HOC) or custom feature-flag hook.
- **Code Example:**

```jsx
const useFeatureFlag = (featureKey) => {
  const { features } = useTenantContext(); // Provided by Tenant Provider
  return !!features?.[featureKey];
};

const BetaAnalyticsWidget = () => {
  const isEnabled = useFeatureFlag("beta_analytics");
  if (!isEnabled) return null;
  return <AdvancedCharts />;
};
```

---

### 4. Security & Performance Challenges in Multi-Tenant Frontends

#### Q: What are the security risks of caching data in a client-side state manager (like Redux or React Query) in a shared multi-tenant device or public terminal?

- **Answer:** If a user logs out and another user from a *different* tenant logs into the same browser instance, cached queries in memory or persistent client storage (localStorage/IndexedDB) can leak sensitive cross-tenant data.
- **Mitigation:**

1. Implement a complete cache purge function (`queryClient.clear()` or Redux store reset) inside your global logout handler.
2. Avoid storing sensitive tenant payload data in `localStorage` long-term; rely on memory-based state caches with short TTLs.

Would you like to explore how to implement multi-tenant SSR (Server-Side Rendering) with Next.js for better SEO and initial load performance?

Providing a full, runnable code snippet for all 100 enterprise multi-tenant items in a single message would span thousands of lines. Instead, here is a **comprehensive, production-grade end-to-end architecture** that merges React frontend multi-tenancy (routing, dynamic branding, scoped caching, and API layers) with Node.js backend enforcement (subdomain parsing, tenant isolation, and secure middleware).

---

### Part 1: Node.js & Express Backend (Multi-Tenant API)

#### 1. Multi-Tenant Middleware (`middleware/tenantMiddleware.js`)

This middleware resolves the tenant from either a custom header (`X-Tenant-ID`) or a subdomain, validates it against the database, and injects it into `req.tenant`.

```javascript
const Tenant = require("../models/Tenant"); // Mongoose Model

const resolveTenant = async (req, res, next) => {
  try {
    // Extract tenant identifier from header or subdomain
    const tenantId = req.headers["x-tenant-id"] || req.subdomains[0];

    if (!tenantId) {
      return res.status(400).json({ error: "Tenant context missing" });
    }

    const tenant = await Tenant.findOne({ slug: tenantId, status: "ACTIVE" });
    if (!tenant) {
      return res.status(404).json({ error: "Tenant not found or inactive" });
    }

    req.tenant = tenant; // Attach tenant object to request
    next();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = resolveTenant;
```

#### 2. Tenant-Isolated Data Controller (`controllers/resourceController.js`)

Ensures data queries are strictly scoped to the current tenant ID to prevent data leakage (IDOR prevention).

```javascript
const Resource = require("../models/Resource");

exports.getResources = async (req, res) => {
  try {
    // Automatically scope database query using req.tenant._id
    const resources = await Resource.find({ tenantId: req.tenant._id });
    res.json(resources);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.createResource = async (req, res) => {
  try {
    const newResource = await Resource.create({
      ...req.body,
      tenantId: req.tenant._id, // Enforce tenant mapping on write
    });
    res.status(201).json(newResource);
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

#### 3. Express Server Setup (`server.js`)

```javascript
const express = require("express");
const cors = require("cors");
const resolveTenant = require("./middleware/tenantMiddleware");
const resourceRoutes = require("./routes/resourceRoutes");

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

// Apply tenant resolution middleware globally to all API routes
app.use("/api", resolveTenant, resourceRoutes);

app.listen(5000, () =>
  console.log("Multi-tenant backend running on port 5000"),
);
```

---

### Part 2: React Frontend (Multi-Tenant App)

#### 1. Tenant Context & Dynamic Branding Provider (`context/TenantContext.jsx`)

Resolves the tenant on initialization, injects CSS variables for custom branding, and provides tenant feature flags.

```jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const TenantContext = createContext(null);

export const TenantProvider = ({ children }) => {
  const [tenant, setTenant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTenantConfig = async () => {
      try {
        // Extract subdomain or fallback for local development
        const hostname = window.location.hostname;
        const tenantSlug =
          hostname.split(".")[0] === "localhost"
            ? "acme-corp"
            : hostname.split(".")[0];

        const { data } = await axios.get(
          `http://localhost:5000/api/tenant-config/${tenantSlug}`,
        );
        setTenant(data);

        // Dynamically inject CSS variables for branding
        const root = document.documentElement;
        root.style.setProperty("--primary-color", data.theme.primaryColor);
        root.style.setProperty("--border-radius", data.theme.borderRadius);

        // Dynamically update document metadata
        document.title = data.companyName;
      } catch (err) {
        console.error("Failed to load tenant configuration", err);
      } finally {
        setLoading(false);
      }
    };

    fetchTenantConfig();
  }, []);

  if (loading) return <div className="tenant-loader">Loading workspace...</div>;

  return (
    <TenantContext.Provider value={tenant}>{children}</TenantContext.Provider>
  );
};

export const useTenant = () => useContext(TenantContext);
```

#### 2. Tenant-Scoped API Client (`api/tenantApi.js`)

Automatically injects the active tenant ID into the headers of every outgoing HTTP request.

```javascript
import axios from "axios";

const createTenantApi = (tenantSlug) => {
  const api = axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
      "X-Tenant-ID": tenantSlug,
    },
    withCredentials: true,
  });

  return api;
};

export default createTenantApi;
```

#### 3. Tenant-Aware Routing Shell (`App.jsx`)

Handles path-based or subdomain-based routing blocks safely.

```jsx
import React from "react";
import {
  BrowserRouter,
  Routes,
  Route,
  useParams,
  Outlet,
} from "react-router-dom";
import { TenantProvider, useTenant } from "./context/TenantContext";

const TenantDashboardLayout = () => {
  const tenant = useTenant();

  return (
    <div className="app-shell" style={{ borderColor: "var(--primary-color)" }}>
      <header>
        <img src={tenant.logoUrl} alt={tenant.companyName} />
        <h1>Welcome to {tenant.companyName}</h1>
      </header>
      <main>
        <Outlet /> {/* Renders nested tenant modules */}
      </main>
    </div>
  );
};

export default function App() {
  return (
    <TenantProvider>
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<TenantDashboardLayout />}>
            <Route
              path="dashboard"
              element={<div>Tenant Dashboard View</div>}
            />
            <Route path="settings" element={<div>Tenant Settings View</div>} />
          </Route>
        </Routes>
      </BrowserRouter>
    </TenantProvider>
  );
}
```

### Real-World Multi-Tenant Scenario: SaaS Helpdesk Application (Node.js & React)

#### The Business Scenario

Imagine you are building a B2B SaaS Helpdesk platform (like Zendesk).

- **Tenant A** (`acme.helpdesk.com`) is a retail store. Their brand color is **Blue**, and they have a custom feature flag enabled for "Live Chat".
- **Tenant B** (`globex.helpdesk.com`) is a tech enterprise. Their brand color is **Green**, and they *do not* have live chat enabled; instead, they require strict AI ticket summarization.
- **The Goal:** A single React frontend and a single Node.js backend must dynamically brand themselves, isolate ticket data strictly between tenants, and conditionally render features based entirely on which subdomain or tenant slug the user accesses.

---

### Part 1: Node.js Backend (Tenant Resolution & Isolated Data APIs)

#### 1. Tenant Model & Configuration Seed (`models/Tenant.js`)

```javascript
const mongoose = require("mongoose");

const tenantSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true }, // e.g., 'acme'
  companyName: { type: String, required: true },
  theme: {
    primaryColor: { type: String, default: "#007bff" },
    logoUrl: { type: String },
  },
  features: {
    liveChat: { type: Boolean, default: false },
    aiSummary: { type: Boolean, default: false },
  },
  status: { type: String, enum: ["ACTIVE", "SUSPENDED"], default: "ACTIVE" },
});

module.exports = mongoose.model("Tenant", tenantSchema);
```

#### 2. Ticket Model (Data Isolation Model) (`models/Ticket.js`)

```javascript
const mongoose = require("mongoose");

const ticketSchema = new mongoose.Schema({
  tenantId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: "Tenant",
    required: true,
    index: true,
  },
  title: { type: String, required: true },
  description: { type: String, required: true },
  status: { type: String, enum: ["Open", "Resolved"], default: "Open" },
});

module.exports = mongoose.model("Ticket", ticketSchema);
```

#### 3. Tenant Resolver Middleware (`middleware/tenantMiddleware.js`)

```javascript
const Tenant = require("../models/Tenant");

const resolveTenant = async (req, res, next) => {
  try {
    // Read tenant from custom header or subdomain
    const tenantSlug = req.headers["x-tenant-slug"] || req.subdomains[0];

    if (!tenantSlug) {
      return res
        .status(400)
        .json({ error: "Multi-tenant context missing: No tenant specified" });
    }

    const tenant = await Tenant.findOne({ slug: tenantSlug, status: "ACTIVE" });
    if (!tenant) {
      return res
        .status(404)
        .json({ error: "Tenant workspace not found or inactive" });
    }

    req.tenant = tenant; // Attach tenant config to request
    next();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = resolveTenant;
```

#### 4. Express Server & Ticket Routes (`server.js`)

```javascript
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
const resolveTenant = require("./middleware/tenantMiddleware");
const Tenant = require("./models/Tenant");
const Ticket = require("./models/Ticket");

const app = express();
app.use(express.json());
app.use(cors({ origin: true, credentials: true }));

// 1. Public endpoint to fetch tenant branding and feature flags on frontend boot
app.get("/api/tenant-config/:slug", async (req, res) => {
  const tenant = await Tenant.findOne({
    slug: req.params.slug,
    status: "ACTIVE",
  });
  if (!tenant) return res.status(404).json({ error: "Tenant not found" });
  res.json(tenant);
});

// 2. Protected Multi-Tenant API Route Group
const ticketRouter = express.Router();
ticketRouter.use(resolveTenant); // Enforce tenant lookup

// Get tickets strictly scoped to current tenant
ticketRouter.get("/tickets", async (req, res) => {
  const tickets = await Ticket.find({ tenantId: req.tenant._id });
  res.json(tickets);
});

// Create ticket mapped to current tenant
ticketRouter.post("/tickets", async (req, res) => {
  const ticket = await Ticket.create({
    ...req.body,
    tenantId: req.tenant._id, // Enforce secure mapping
  });
  res.status(201).json(ticket);
});

app.use("/api", ticketRouter);

mongoose
  .connect("mongodb://localhost:27017/multitenant_helpdesk")
  .then(() =>
    app.listen(5000, () => console.log("Backend running on port 5000")),
  );
```

---

### Part 2: React Frontend (Dynamic Branding, Context, and Scoped UI)

#### 1. Tenant Provider (`context/TenantContext.jsx`)

```jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const TenantContext = createContext(null);

export const TenantProvider = ({ children }) => {
  const [tenant, setTenant] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const initTenant = async () => {
      try {
        // Extract subdomain (e.g., "acme" from "acme.localhost" or "acme.helpdesk.com")
        const hostParts = window.location.hostname.split(".");
        const tenantSlug = hostParts.length > 2 ? hostParts[0] : "acme"; // Fallback to 'acme' for local testing

        const { data } = await axios.get(
          `http://localhost:5000/api/tenant-config/${tenantSlug}`,
        );
        setTenant(data);

        // Dynamically apply brand theme variables
        const root = document.documentElement;
        root.style.setProperty("--primary-brand", data.theme.primaryColor);
        document.title = `${data.companyName} Support Portal`;
      } catch (err) {
        console.error("Failed to resolve tenant workspace", err);
      } finally {
        setLoading(false);
      }
    };

    initTenant();
  }, []);

  if (loading)
    return (
      <div style={{ textAlign: "center", marginTop: "20vh" }}>
        Loading Workspace...
      </div>
    );
  if (!tenant)
    return (
      <div style={{ textAlign: "center", marginTop: "20vh" }}>
        Workspace Not Found
      </div>
    );

  return (
    <TenantContext.Provider value={tenant}>{children}</TenantContext.Provider>
  );
};

export const useTenant = () => useContext(TenantContext);
```

#### 2. Tenant-Scoped API Client (`api/axiosInstance.js`)

```javascript
import axios from "axios";

// Factory function creates an axios client pre-configured with the tenant slug header
export const createTenantClient = (tenantSlug) => {
  return axios.create({
    baseURL: "http://localhost:5000/api",
    headers: {
      "X-Tenant-Slug": tenantSlug,
    },
    withCredentials: true,
  });
};
```

#### 3. Helpdesk Dashboard Component (`pages/Dashboard.jsx`)

```jsx
import React, { useState, useEffect } from "react";
import { useTenant } from "../context/TenantContext";
import { createTenantClient } from "../api/axiosInstance";

export default function Dashboard() {
  const tenant = useTenant();
  const [tickets, setTickets] = useState([]);

  useEffect(() => {
    const fetchTickets = async () => {
      const api = createTenantClient(tenant.slug);
      const { data } = await api.get("/tickets");
      setTickets(data);
    };
    fetchTickets();
  }, [tenant]);

  return (
    <div style={{ fontFamily: "sans-serif", padding: "2rem" }}>
      {/* Dynamic Header branded to Tenant */}
      <header
        style={{
          borderBottom: `4px solid var(--primary-brand)`,
          paddingBottom: "1rem",
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
        }}
      >
        <h2>{tenant.companyName} Helpdesk</h2>
        <span
          style={{
            background: "var(--primary-brand)",
            color: "#fff",
            padding: "0.4rem 0.8rem",
            borderRadius: "4px",
          }}
        >
          Workspace: {tenant.slug.toUpperCase()}
        </span>
      </header>

      {/* Conditionally Render Features based on Tenant Configuration */}
      <div style={{ display: "flex", gap: "2rem", marginTop: "2rem" }}>
        <main style={{ flex: 2 }}>
          <h3>Support Tickets</h3>
          <ul>
            {tickets.map((t) => (
              <li
                key={t._id}
                style={{
                  marginBottom: "1rem",
                  padding: "1rem",
                  border: "1px solid #ddd",
                  borderRadius: "6px",
                }}
              >
                <strong>{t.title}</strong> -{" "}
                <span style={{ color: "var(--primary-brand)" }}>
                  {t.status}
                </span>
              </li>
            ))}
          </ul>
        </main>

        <aside
          style={{
            flex: 1,
            background: "#f9f9f9",
            padding: "1.5rem",
            borderRadius: "8px",
          }}
        >
          <h3>Workspace Tools</h3>
          {tenant.features.liveChat ? (
            <div
              style={{
                background: "#e6f4ea",
                padding: "1rem",
                borderRadius: "4px",
                color: "#137333",
              }}
            >
              🟢 Live Chat Support is Active
            </div>
          ) : (
            <p style={{ color: "#666" }}>
              Live Chat is disabled for your plan.
            </p>
          )}

          {tenant.features.aiSummary && (
            <div
              style={{
                background: "#e8f0fe",
                padding: "1rem",
                borderRadius: "4px",
                color: "#1a73e8",
                marginTop: "1rem",
              }}
            >
              🤖 AI Ticket Summarization Enabled
            </div>
          )}
        </aside>
      </div>
    </div>
  );
}
```

### Architect-Level Multi-Tenant System Design Interview Question

> **The Question:**
> "Design a multi-tenant enterprise SaaS platform using React (frontend) and Node.js (backend) that supports **three isolation tiers** based on customer pricing:
>
> 1. **Pooled (Shared DB, Shared Schema):** Multiple tenants share the same database and collection, isolated entirely via software logic (`tenantId`).
> 2. **Isolated Schema (Shared DB, Separate Schemas/Namespaces):** Tenants share the same database instance, but each enterprise tenant has their own isolated namespace/schema (e.g., PostgreSQL schemas) to satisfy strict regulatory compliance.
> 3. **Isolated Database (Dedicated DB instance):** Enterprise VIP tenants get their own completely dedicated physical database cluster.
>
> *How do you architect your Node.js backend data access layer (ORM/ODM routing) and your React frontend state management/routing pipeline to handle this transparently without rewriting application logic for every tier?*

---

### Architectural Solution & Strategy

To achieve this without spaghetti code, you must implement **Dynamic Connection and Schema Routing** on the backend, paired with **Tenant-Context-Aware Client Boundary Hydration** on the frontend.

---

### Part 1: Node.js Enterprise Backend Architecture

Instead of hardcoding database queries, you build a **Tenant Connection Resolver & Data Access Layer (DAL) Factory**.

#### 1. Dynamic Database & Schema Connection Manager (`config/tenantDb.js`)

```javascript
const mongoose = require("mongoose"); // Or Sequelize/Knex for SQL schemas

// Caches active database connections or schema models to prevent connection pool exhaustion
const connectionCache = {};

const getTenantModel = async (tenant, ModelDefinition) => {
  let dbConnection;

  if (tenant.isolationTier === "DEDICATED_DB") {
    // Tier 3: Dedicated Database Instance per Tenant
    if (!connectionCache[tenant.slug]) {
      connectionCache[tenant.slug] = mongoose.createConnection(tenant.dbUri);
    }
    dbConnection = connectionCache[tenant.slug];
  } else {
    // Tier 1 (Pooled) & Tier 2 (Isolated Namespace/Schema)
    // For SQL (Postgres), you'd dynamically switch schemas. For MongoDB, you use a shared connection with tenantId query scoping.
    dbConnection = mongoose.connection;
  }

  // Return the model bound to the correct connection / schema context
  return (
    dbConnection.models[ModelDefinition.modelName] ||
    dbConnection.model(ModelDefinition.modelName, ModelDefinition.schema)
  );
};

module.exports = getTenantModel;
```

#### 2. Advanced Multi-Tier Tenant Middleware (`middleware/enterpriseTenantMiddleware.js`)

```javascript
const Tenant = require("../models/TenantMaster");

const enterpriseTenantResolver = async (req, res, next) => {
  try {
    const tenantSlug = req.headers["x-tenant-slug"] || req.subdomains[0];
    const tenant = await Tenant.findOne({ slug: tenantSlug });

    if (!tenant || tenant.status !== "ACTIVE") {
      return res
        .status(404)
        .json({ error: "Tenant workspace invalid or suspended" });
    }

    // Attach tenant profile and tier metadata to request
    req.tenant = tenant;
    next();
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

module.exports = enterpriseTenantResolver;
```

#### 3. Enterprise Repository / Controller Pattern (`controllers/ticketController.js`)

```javascript
const getTenantModel = require("../config/tenantDb");
const TicketSchemaDef = require("../models/schemas/TicketSchema");

exports.getTickets = async (req, res) => {
  try {
    // Dynamically resolve the correct model based on tenant's isolation tier
    const TicketModel = await getTenantModel(req.tenant, TicketSchemaDef);

    let query = {};
    // If Tier 1 (Pooled), enforce software-level tenantId filtering
    if (req.tenant.isolationTier === "POOLED") {
      query.tenantId = req.tenant._id;
    }

    const tickets = await TicketModel.find(query);
    res.json({ tier: req.tenant.isolationTier, data: tickets });
  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};
```

---

### Part 2: React Enterprise Frontend Architecture

On the frontend, the UI must abstract away how data is stored on the backend while managing strict tenant session persistence, micro-frontend module federation limits, and isolated global state caching.

#### 1. Enterprise Tenant Context & Feature Registry (`context/EnterpriseTenantContext.jsx`)

```jsx
import React, { createContext, useContext, useState, useEffect } from "react";
import axios from "axios";

const EnterpriseTenantContext = createContext(null);

export const EnterpriseTenantProvider = ({ children }) => {
  const [tenantContext, setTenantContext] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const bootstrapTenant = async () => {
      try {
        const subdomain = window.location.hostname.split(".")[0];
        // Fetch tenant metadata, security compliance flags, and tier capabilities
        const { data } = await axios.get(
          `https://api.saasplatform.com/v1/meta/resolve?subdomain=${subdomain}`,
        );

        setTenantContext(data); // { slug, isolationTier, branding, securityPolicies }

        // Apply strict enterprise security headers/policies client-side if mandated
        if (data.securityPolicies.forceStrictCSP) {
          console.info("Enterprise strict CSP enforced for tenant:", data.slug);
        }
      } catch (err) {
        window.location.href = "/error/tenant-not-found";
      } finally {
        setLoading(false);
      }
    };

    bootstrapTenant();
  }, []);

  if (loading)
    return (
      <div className="enterprise-loader">Initializing Secure Workspace...</div>
    );

  return (
    <EnterpriseTenantContext.Provider value={tenantContext}>
      {children}
    </EnterpriseTenantContext.Provider>
  );
};

export const useEnterpriseTenant = () => useContext(EnterpriseTenantContext);
```

#### 2. Tenant-Scoped API Client Factory (`api/enterpriseApiClient.js`)

```javascript
import axios from "axios";

export const createEnterpriseApiClient = (tenantSlug, isolationTier) => {
  const client = axios.create({
    baseURL: "https://api.saasplatform.com/v1",
    headers: {
      "X-Tenant-Slug": tenantSlug,
      "X-Isolation-Tier": isolationTier, // Assists edge load balancers in routing requests to appropriate DB shards
    },
    withCredentials: true,
  });

  // Enterprise Error Interceptor: Handle cross-tenant leakage or shard migrations gracefully
  client.interceptors.response.use(
    (response) => response,
    (error) => {
      if (
        error.response?.status === 409 &&
        error.response?.data?.code === "DB_MIGRATION_IN_PROGRESS"
      ) {
        window.location.href = "/maintenance/shard-migrating";
      }
      return Promise.reject(error);
    },
  );

  return client;
};
```

# **MultiTenant.md – Senior React / Full Stack Interview Review**

Your document covers the main multi-tenant architecture concepts: tenant resolution, dynamic branding, feature flags, tenant-aware APIs, data isolation, and database routing.

However, there are several important production-level corrections. The biggest one is:

**Multi-tenancy is primarily a backend security and data-isolation problem. React provides tenant context and presentation; it must never be trusted to enforce tenant isolation.**

I'll review the document in terms of what is correct, what needs improvement, and what an interviewer might challenge.

## **1. Tenant resolution – good approach, but don't trust the frontend**

Your three strategies are valid:

| Strategy      | Example                  | Suitable for               |
| ------------- | ------------------------ | -------------------------- |
| Subdomain     | `acme.app.com`           | SaaS applications          |
| Path          | `app.com/acme/dashboard` | Shared application portals |
| Custom domain | `portal.acme.com`        | Enterprise customers       |

Your subdomain extraction function is acceptable as a UI hint:

```javascript
const getTenantFromSubdomain = () => {
  const host = window.location.hostname;
  const parts = host.split(".");

  if (parts.length > 2 && parts[0] !== "www") {
    return parts[0];
  }

  return null;
};
```

But there are two important corrections:

- Hostname parsing must account for domains such as `localhost`, multi-level public suffixes and custom domains.
- The backend must independently resolve and validate the tenant using trusted host/domain configuration.

**Never assume that a tenant ID supplied by React or an&#x20;**`X-Tenant-ID`**&#x20;header is trustworthy.**

The backend should verify that the authenticated user is actually a member of that tenant.

## **2. Backend tenant middleware – critical security corrections**

Your middleware currently does this:

```javascript
const tenantSlug =
  req.headers["x-tenant-id"] || req.subdomains[0];
```

This is risky because a caller can manipulate the custom header.

A safer approach is:

1. Resolve the requested tenant from a configured hostname or validated routing identifier.
2. Look up the tenant in the tenant registry.
3. Authenticate the user.
4. Verify the user has membership in that tenant.
5. Attach the validated tenant context to the request.
6. Enforce tenant scope in every database operation.

For example:

```javascript
const resolveTenant = async (req, res, next) => {
  try {
    const hostname = req.hostname.toLowerCase();

    const tenant = await Tenant.findOne({
      verifiedDomains: hostname,
      status: "ACTIVE"
    });

    if (!tenant) {
      return res.status(404).json({
        code: "TENANT_NOT_FOUND"
      });
    }

    req.tenant = {
      id: tenant._id.toString(),
      slug: tenant.slug,
      isolationTier: tenant.isolationTier
    };

    next();
  } catch (error) {
    next(error);
  }
};
```

This is illustrative: `verifiedDomains` should be a controlled domain registry, and the authentication and tenant-membership middleware must also run before accessing protected resources.

For custom domains, configure trusted proxy behavior correctly. Do not blindly trust arbitrary forwarded-host headers.

### **Another important issue: tenant authorization**

Even if a user successfully logs in, that does not mean they can access every tenant.

For example:

```plaintext
User 101
  Tenant A: ADMIN
  Tenant B: No membership

Request:
  Host: tenant-b.app.com
  User: 101
```

The backend must reject the request.

Tenant resolution identifies the requested organization. Tenant authorization establishes whether the authenticated user can access it.

## **3. Data isolation – the most important backend concern**

Your controller uses:

```javascript
const resources = await Resource.find({
  tenantId: req.tenant._id
});
```

This is correct for a pooled database, but it must be applied consistently to every query.

Consider:

```javascript
Resource.findById(resourceId);
```

This query is dangerous if it does not also check the tenant.

A safer query is:

```javascript
Resource.findOne({
  _id: resourceId,
  tenantId: req.tenant.id
});
```

The same rule applies to:

- Updates
- Deletes
- Aggregations
- Exports
- Background jobs
- File access
- WebSocket subscriptions

### **Add database-level protection**

For PostgreSQL, consider row-level security (RLS) as an additional defense.

For pooled data, also use composite indexes and unique constraints:

```sql
CREATE UNIQUE INDEX unique_ticket_per_tenant
ON tickets (tenant_id, ticket_number);
```

This prevents two tenants from accidentally conflicting on a tenant-scoped business identifier.

The strongest approach is layered:

- Application-level tenant filtering.
- Database constraints.
- Database-level row security where appropriate.
- Automated cross-tenant isolation tests.

## **4. Dynamic branding – good, but validate configuration**

Your CSS variable approach is a good solution:

```javascript
root.style.setProperty(
  "--primary-color",
  themeConfig.primaryColor
);
```

However, tenant theme values are external configuration. Validate them before applying them.

For example:

```javascript
const isValidHexColor = (value) =>
  /^#[0-9A-Fa-f]{6}$/.test(value);

if (isValidHexColor(themeConfig.primaryColor)) {
  document.documentElement.style.setProperty(
    "--primary-color",
    themeConfig.primaryColor
  );
}
```

Also:

- Restrict logo URLs to approved HTTPS sources.
- Restore default theme values when switching tenants.
- Avoid allowing arbitrary CSS or HTML from tenant configuration.
- Restore the previous document title and favicon when appropriate.

One more production detail: if the application uses SSR, render the correct tenant theme before the initial HTML is sent to avoid a branding flash.

## **5. Tenant-specific feature flags – UI visibility is not authorization**

Your hook is fine for presentation:

```javascript
const useFeatureFlag = (featureKey) => {
  const { features } = useTenantContext();
  return Boolean(features?.[featureKey]);
};
```

But consider this scenario:

- Tenant A has `fund_transfer = true`.
- Tenant B has `fund_transfer = false`.
- A user manually calls the transfer API from Tenant B.

Hiding the transfer button does not protect the API.

The backend must independently enforce:

```javascript
if (!tenant.features.fundTransfer) {
  return res.status(403).json({
    code: "FEATURE_NOT_ENABLED"
  });
}
```

For a sensitive operation, it must also check the user's permission to perform that action.

**Feature flags control product availability. Permissions control who is authorized to perform an operation.**

They are different concepts.

## **6. React state and API cache isolation**

This section in your document is particularly important.

Imagine:

1. User logs into Tenant A.
2. React Query caches Tenant A's customer records.
3. User logs out.
4. Another user logs into Tenant B.
5. The old cache is accidentally reused.

Use tenant-aware query keys:

```javascript
useQuery({
  queryKey: [
    "customers",
    tenant.id,
    customerId
  ],
  queryFn: () => fetchCustomer(customerId)
});
```

The tenant ID must be part of the cache identity.

Also clear sensitive state when switching tenants or logging out:

```javascript
const handleTenantSwitch = async () => {
  queryClient.clear();

  dispatch({ type: "RESET_APP_STATE" });

  // Continue with new tenant bootstrap.
};
```

For Redux, reset tenant-scoped slices. For persistent caches, remove the corresponding persisted data too.

Do not rely only on cache keys: old requests may still be in flight. Cancel or invalidate them and ensure that responses from the previous tenant cannot populate the new tenant's state.

## **7. Three-tier database architecture – important corrections**

Your architecture proposes three isolation tiers. This is a good enterprise design, but your current `getTenantModel()` implementation does not fully implement all three.

Let's distinguish them clearly.

**Tier 1 – Pooled database**

Shared database and schema

[Kubernetes Resource Units Explained - Ajit Singh](https://images.openai.com/static-rsc-4/WCjtI8EgBltvV-KX6ZtFoG_1_8lp6_hav1YoBC14tczGWFMhUc-AWb9psXWRsLOOmoC-JrnyJbLIXAzkegLUIy9qP0LuyoLEv3ii0u65XgvWV4QW9c3B23oW7D5hKJw73sMwqz5Lkzcr73HK_q3zQEwulxinCInOSJeS6bS4rbA?purpose=inline)

[singhajit.com](https://singhajit.com/explainer/kubernetes-resource-units/?utm_source=chatgpt.com)

- Shared tables or collections.
- Every tenant-owned record contains `tenant_id`.
- Every query is tenant-scoped.
- Lowest infrastructure cost.

**Tier 2 – Isolated schema**

Shared database, separate schemas

[Kiến trúc Multi-tenant và database - Công ty phần mềm MAYTECH™](https://images.openai.com/static-rsc-4/OFt-YTWx-t_Dz8GxjuPccmqP_3n6w_T-U_Mwz58kOyAEhmUnkKMsDLiemS5PE1EKjxmem7lmMI7kU-HC7xv4sdBDpmM1-WYnjJ72sD-tC8MnNM39SIue_cR0oEUf_u1ZhSJMi3-qDhX5D5sN0EQnqrbBnWZstMTprtdGGozOWkY?purpose=inline)

[software.maytech.vn](https://software.maytech.vn/kien-truc-multi-tenant/?utm_source=chatgpt.com)

- Shared database instance.
- Separate PostgreSQL schemas, such as `tenant_acme` and `tenant_globex`.
- Database connection selects the validated tenant schema.
- Separate schema migrations and permissions.

**Tier 3 – Dedicated database**

Dedicated database infrastructure

[Kiến trúc Database cho SaaS Multi-Tenant: Phân tích sâu 3 mô hình và chiến lược Hybrid](https://images.openai.com/static-rsc-4/nUUVYx3gAXg5d6Wt92y2Or-vftKymltiyBr7vrcSkHoA6tC1MSSClzTmZspR3JcbQ6ZlpfdWSuF9xBZLXJREXxKcmHQqv7A4ArBQLpRrZ-9_Gjq4pqOTfxOHbE_aJRCw4lQgy-Y2bHKF4IXpzo0A2sL_BmxeEadpt1WELtubzi4?purpose=inline)

[cls.vn](https://cls.vn/vi/blog/kien-truc-database-cho-saas-multi-tenant-phan-tich-sau-3-mo-hinh-va-chien-luoc-hybrid.html?utm_source=chatgpt.com)

- Dedicated database or cluster.
- Separate credentials and connection pools.
- Stronger infrastructure isolation.
- Higher operational cost.

### **Problems with your current connection manager**

Your code:

```javascript
if (tenant.isolationTier === "DEDICATED_DB") {
  dbConnection = connectionCache[tenant.slug];
} else {
  dbConnection = mongoose.connection;
}
```

This implements a basic dedicated-database versus shared-connection distinction.

It does not implement PostgreSQL schema routing.

Also, production connection management needs:

- A bounded connection pool.
- Connection initialization and readiness checks.
- Safe connection reuse.
- Idle connection eviction.
- Failure handling and reconnection.
- Credentials managed through a secrets manager.
- Safe tenant-to-database mapping from trusted server-side metadata.

Do not create a new database connection for every request.

### **Better abstraction: Tenant-aware repository**

The application business logic should not care which isolation tier stores the data.

I would introduce a repository interface:

```javascript
class TicketRepository {
  async findById(tenantContext, ticketId) {}
  async findAll(tenantContext, filters) {}
  async create(tenantContext, ticketData) {}
  async update(tenantContext, ticketId, changes) {}
}
```

Then implement three adapters:

```plaintext
TicketRepository
       |
       v
Tenant Data Access Router
       |
       +---- PooledTicketRepository
       |
       +---- SchemaTicketRepository
       |
       +---- DedicatedDbTicketRepository
```

The router uses trusted tenant metadata:

```javascript
function getTicketRepository(tenant) {
  switch (tenant.isolationTier) {
    case "POOLED":
      return pooledRepository;

    case "SCHEMA_ISOLATED":
      return schemaRepository;

    case "DEDICATED_DB":
      return dedicatedRepository;

    default:
      throw new Error("Unsupported isolation tier");
  }
}
```

All three implementations expose the same business-level interface.

This means your controllers and services don't need separate business logic for every tenant tier.

## **8. React should remain independent of the database isolation tier**

This is an important architectural improvement.

Your React application should not need to know whether Tenant A uses a shared database or a dedicated database.

The backend should hide that infrastructure decision.

**React application**

Tenant Context + React Router

Tenant-aware API Client

**Node.js API**

Authentication + Tenant authorization

**Tenant Data Access Router**

Selects the storage adapter

Pooled

Schema

Dedicated

The React client should send the tenant context needed for routing, but it must not be allowed to choose its own isolation tier.

Remove this from the proposed client:

```javascript
"X-Isolation-Tier": isolationTier
```

The backend should derive the isolation tier from its trusted tenant registry. Otherwise, the client can claim to belong to a different infrastructure tier.

## **9. Other production issues in your code**

| Existing implementation                          | Recommended correction                                    |
| ------------------------------------------------ | --------------------------------------------------------- |
| `cors({ origin: true, credentials: true })`      | Explicitly allow trusted origins                          |
| `res.status(500).json({ error: error.message })` | Return generic errors; log internal details securely      |
| `...req.body` in resource creation               | Validate and whitelist writable fields                    |
| Hardcoded `"acme-corp"` fallback                 | Fail safely when tenant cannot be resolved                |
| No authentication in ticket routes               | Add authentication and tenant membership authorization    |
| No database-level isolation                      | Consider RLS, schema privileges and composite constraints |
| One global connection cache object               | Use bounded connection management                         |
| Tenant config fetched only once                  | Handle tenant changes and stale configuration             |
| Query cache without tenant identity              | Include tenant identity in cache keys                     |

One more issue: your `App.jsx` example places `TenantProvider` outside the route that captures `tenantId`. If using path-based tenancy, the provider should be inside the route layout that calls `useParams()`.

## **10. Final senior interview answer**

If the interviewer asks:

**"How would you design a multi-tenant enterprise SaaS application with three database isolation tiers without rewriting business logic?"**

I would answer:

> I would separate tenant resolution, tenant authorization, data access and business logic.
>
> On the backend, I would implement a trusted tenant registry that maps each tenant to its isolation tier and database configuration.
>
> I would create a tenant-aware data access layer with three repository implementations: pooled, schema-isolated and dedicated database. All implementations would expose the same repository interface, allowing business services to remain independent of the underlying storage architecture.
>
> For pooled tenants, I would enforce tenant ID filtering and database constraints. For schema-isolated tenants, I would use validated schema selection and appropriate database privileges. For dedicated tenants, I would use managed connection pools and tenant-specific credentials.
>
> On the frontend, I would use a Tenant Context to manage tenant branding, routing, feature flags and API configuration. I would include tenant identity in React Query or Redux cache boundaries and clear tenant-specific data during logout or tenant switching.
>
> Most importantly, tenant identification on the frontend would never be treated as authorization. The backend would validate tenant membership and enforce data isolation on every operation.
>
> This architecture allows us to scale from shared infrastructure to enterprise-dedicated databases without changing the business logic.

## **11. Next senior-level challenge: Tenant switching with in-flight API requests**

**Scenario:**

A user belongs to two banking organizations:

- Tenant A: Acme Bank
- Tenant B: Globex Bank

The user is currently viewing Tenant A.

1. The React application starts five API requests for Tenant A.
2. The user switches to Tenant B.
3. Tenant B's dashboard loads.
4. Two old Tenant A requests complete after the switch.
5. One old request updates Redux with Tenant A's account data.
6. Another old request returns an authorization error.

**Question:** How would you guarantee that no Tenant A response can contaminate Tenant B's UI or state?

Consider:

- Axios interceptors and tenant context.
- AbortController and request cancellation.
- Redux Toolkit request IDs.
- React Query cache isolation.
- In-flight response validation.
- Tenant-scoped authentication and backend authorization.

This is a strong senior React scenario because it tests both frontend concurrency and multi-tenant security.

# **Senior React solution: Tenant switching with in-flight API requests**

The key is to implement **tenant isolation at multiple layers**, not just cancel old API requests.

My approach would be:

1. Maintain a tenant identity and switching version.
2. Cancel all requests belonging to the previous tenant.
3. Reject stale responses before they update application state.
4. Scope Redux and React Query data by tenant.
5. Clear sensitive cached data during tenant switching.
6. Enforce tenant authorization on the backend.

**Important:** `AbortController` alone is not enough. A request may already have completed, cancellation may arrive too late, or an asynchronous action may already be queued to update Redux.

## **1. Maintain an active tenant context**

Keep a tenant ID and a monotonically increasing tenant version.

For example:

```javascript
{
  tenantId: "TENANT_B",
  tenantVersion: 2
}
```

When switching from Tenant A to Tenant B:

```plaintext
Tenant A:
tenantId = TENANT_A
tenantVersion = 1

       Switch tenant

Tenant B:
tenantId = TENANT_B
tenantVersion = 2
```

The version acts as a fencing mechanism for frontend responses.

Even if an old Tenant A request completes later, its captured version is `1`, while the current version is `2`.

It must not update the current tenant's state.

## **2. Axios: Attach tenant identity and cancel old requests**

Create a tenant-aware Axios client and maintain an `AbortController` for each tenant session.

```javascript
import axios from "axios";

export const api = axios.create({
  baseURL: "/api",
  withCredentials: true
});

let activeTenant = null;
let activeTenantVersion = 0;

let tenantController = new AbortController();

export const getTenantContext = () => ({
  tenantId: activeTenant,
  tenantVersion: activeTenantVersion
});

export const switchTenantContext = (tenantId) => {
  // Cancel all requests belonging to the previous tenant.
  tenantController.abort();

  // Create a fresh controller for the new tenant.
  tenantController = new AbortController();

  activeTenant = tenantId;
  activeTenantVersion += 1;

  return activeTenantVersion;
};

api.interceptors.request.use((config) => {
  if (!activeTenant) {
    throw new Error("Tenant context is missing");
  }

  config.headers["X-Tenant-ID"] = activeTenant;
  config.headers["X-Tenant-Version"] =
    String(activeTenantVersion);

  config.tenantVersion = activeTenantVersion;

  config.signal = tenantController.signal;

  return config;
});
```

This provides:

- Automatic tenant context.
- Automatic cancellation of previous requests.
- A version attached to every request.

The tenant header is a routing hint, not proof of authorization. The backend must validate tenant membership against the authenticated session.

## **3. Validate responses before updating the UI**

Cancellation is an optimization. The actual safety check is response validation.

Add an Axios response interceptor:

```javascript
api.interceptors.response.use(
  (response) => {
    const requestVersion = response.config.tenantVersion;

    if (requestVersion !== activeTenantVersion) {
      return Promise.reject(
        new Error("STALE_TENANT_RESPONSE")
      );
    }

    return response;
  },
  (error) => {
    const requestVersion = error.config?.tenantVersion;

    if (
      requestVersion !== undefined &&
      requestVersion !== activeTenantVersion
    ) {
      return Promise.reject(
        new Error("STALE_TENANT_RESPONSE")
      );
    }

    return Promise.reject(error);
  }
);
```

This prevents an old response from being treated as a valid response for the new tenant.

However, there is an important improvement to make to the Axios example: **capture the tenant context when creating the request**, rather than relying only on mutable global state inside an interceptor. Otherwise, a request queued before a tenant switch could be dispatched with the new tenant's header.

A safer pattern is to create a client bound to an immutable tenant session:

```javascript
import axios from "axios";

export const createTenantApi = ({
  tenantId,
  tenantVersion,
  signal
}) => {
  const client = axios.create({
    baseURL: "/api",
    withCredentials: true
  });

  client.interceptors.request.use((config) => {
    config.headers["X-Tenant-ID"] = tenantId;
    config.signal = signal;
    config.tenantVersion = tenantVersion;

    return config;
  });

  return client;
};
```

In a TypeScript project, extend Axios's request config type to declare the custom `tenantVersion` property.

The application should also check the version at the state-update boundary. An Axios interceptor cannot protect against every asynchronous callback or state update that happens after the response has been received.

## **4. Redux Toolkit: Protect reducers using tenant version**

This is one of the most important parts of the solution.

Suppose the application uses `createAsyncThunk`.

```javascript
export const fetchAccounts = createAsyncThunk(
  "accounts/fetch",
  async ({ tenantId, tenantVersion, signal }) => {
    const api = createTenantApi({
      tenantId,
      tenantVersion,
      signal
    });

    const response = await api.get("/accounts");

    return {
      tenantId,
      tenantVersion,
      data: response.data
    };
  }
);
```

Now protect the reducer:

```javascript
const accountsSlice = createSlice({
  name: "accounts",

  initialState: {
    activeTenantId: null,
    activeTenantVersion: 0,
    data: [],
    loading: false
  },

  reducers: {
    tenantSwitched(state, action) {
      state.activeTenantId = action.payload.tenantId;
      state.activeTenantVersion = action.payload.tenantVersion;

      // Remove previous tenant data immediately.
      state.data = [];
      state.loading = false;
    }
  },

  extraReducers: (builder) => {
    builder.addCase(fetchAccounts.fulfilled, (state, action) => {
      const { tenantId, tenantVersion, data } = action.payload;

      // Reject stale responses.
      if (
        tenantId !== state.activeTenantId ||
        tenantVersion !== state.activeTenantVersion
      ) {
        return;
      }

      state.data = data;
      state.loading = false;
    });

    builder.addCase(fetchAccounts.pending, (state, action) => {
      const { tenantId, tenantVersion } = action.meta.arg;

      if (
        tenantId !== state.activeTenantId ||
        tenantVersion !== state.activeTenantVersion
      ) {
        return;
      }

      state.loading = true;
    });

    builder.addCase(fetchAccounts.rejected, (state, action) => {
      const { tenantId, tenantVersion } = action.meta.arg;

      if (
        tenantId !== state.activeTenantId ||
        tenantVersion !== state.activeTenantVersion
      ) {
        return;
      }

      state.loading = false;
    });
  }
});
```

The important rule is:

**Never allow a response to update Redux unless its tenant ID and tenant version match the currently active tenant.**

This protects against stale successes and stale failures.

In production, I would also handle `requestId` if multiple requests for the same tenant and resource can overlap. It helps prevent an older request from overwriting a newer result.

### **One improvement to the Redux example**

Do not pass an `AbortSignal` through `createAsyncThunk` arguments. Redux Toolkit provides one through `thunkAPI.signal`:

```javascript
export const fetchAccounts = createAsyncThunk(
  "accounts/fetch",
  async ({ tenantId, tenantVersion }, thunkAPI) => {
    const api = createTenantApi({
      tenantId,
      tenantVersion,
      signal: thunkAPI.signal
    });

    const response = await api.get("/accounts");

    return {
      tenantId,
      tenantVersion,
      data: response.data
    };
  }
);
```

You can keep references to dispatched thunk promises and call their `.abort()` methods when switching tenants. The reducer's tenant/version checks remain necessary even when cancellation is implemented.

## **5. React Query: Include tenant ID in query keys**

React Query should treat each tenant's data as a separate cache entry.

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

  queryFn: async ({ signal }) => {
    const response = await api.get("/accounts", { signal });
    return response.data;
  },

  enabled: Boolean(tenantId)
});
```

For a specific account:

```javascript
useQuery({
  queryKey: ["account", tenantId, accountId],

  queryFn: async ({ signal }) => {
    const response = await api.get(
      `/accounts/${accountId}`,
      { signal }
    );

    return response.data;
  },

  enabled: Boolean(tenantId && accountId)
});
```

Now Tenant A and Tenant B have separate cache identities.

### **What happens during tenant switching?**

```javascript
const switchTenant = async (newTenantId) => {
  // Cancel old tenant requests.
  await queryClient.cancelQueries();

  // Remove sensitive cached data from the previous tenant.
  queryClient.clear();

  // Reset Redux tenant-specific state.
  dispatch({
    type: "tenant/tenantSwitched",
    payload: {
      tenantId: newTenantId,
      tenantVersion: nextTenantVersion
    }
  });

  // Update the active tenant context.
  setActiveTenant(newTenantId);
};
```

Here, `nextTenantVersion` should come from a centrally managed tenant-session controller, not be independently calculated by different components.

For a larger application, I would use a dedicated tenant-switch service to coordinate:

- Request cancellation.
- Tenant version changes.
- Query cache cleanup.
- Redux reset.
- New tenant configuration loading.
- New dashboard initialization.

One subtle point: `queryClient.clear()` clears the entire QueryClient. If the application has global, non-tenant data that should remain, remove only the previous tenant's queries using their tenant-specific query-key prefix.

## **6. Handle stale authorization errors correctly**

Consider this sequence:

```plaintext
Tenant A request starts
       |
User switches to Tenant B
       |
Tenant B dashboard loads
       |
Old Tenant A request returns 401
       |
Global Axios interceptor receives 401
```

A common bug is that the interceptor automatically logs out the user or starts a token refresh for the current session.

That could incorrectly affect Tenant B.

The response handler must distinguish:

- A current Tenant B authentication failure.
- A stale Tenant A response.
- A cancellation caused by tenant switching.

Example:

```javascript
api.interceptors.response.use(
  response => response,
  async error => {
    const requestVersion = error.config?.tenantVersion;

    if (
      requestVersion !== undefined &&
      requestVersion !== getTenantContext().tenantVersion
    ) {
      return Promise.reject(error);
    }

    if (axios.isCancel(error) || error.code === "ERR_CANCELED") {
      return Promise.reject(error);
    }

    if (error.response?.status === 401) {
      // Handle only the current tenant/session's auth failure.
      // Refresh or logout logic goes here.
    }

    return Promise.reject(error);
  }
);
```

**Senior-level point:** Authentication and tenant switching are related but different. A tenant switch does not necessarily mean the user needs a new login session. The backend should validate the user's membership in the requested tenant and apply the appropriate tenant-specific permissions.

## **7. Backend: Enforce tenant isolation independently**

Frontend protections prevent accidental data contamination. They are not a security boundary.

For every API request, the backend must validate:

1. Is the user authenticated?
2. Is the requested tenant valid and active?
3. Does this user belong to that tenant?
4. Does the user have permission to access this resource?
5. Does the requested record belong to that tenant?

Example:

```javascript
const authorizeTenant = async (req, res, next) => {
  const tenantId = req.tenant.id;
  const userId = req.user.id;

  const membership = await TenantMembership.findOne({
    tenantId,
    userId,
    status: "ACTIVE"
  });

  if (!membership) {
    return res.status(403).json({
      code: "TENANT_ACCESS_DENIED"
    });
  }

  req.tenantMembership = membership;
  next();
};
```

And always scope database queries:

```javascript
const account = await Account.findOne({
  _id: req.params.accountId,
  tenantId: req.tenant.id
});

if (!account) {
  return res.status(404).json({
    code: "ACCOUNT_NOT_FOUND"
  });
}
```

The server must not trust a tenant ID merely because it came from an Axios header.

## **8. Complete tenant-switching workflow**

Here is the sequence I would implement.

## **Tenant A → Tenant B**

1. **User initiates tenant switch**

   Immediately hide or unmount Tenant A's sensitive UI.
2. **Advance tenant version**

   Increment the version so old responses are immediately considered stale.
3. **Cancel previous requests**

   Abort Tenant A's Axios requests and Redux thunks.
4. **Clear previous tenant state**

   Clear tenant-specific Redux slices and React Query caches.
5. **Resolve Tenant B**

   Validate membership and fetch Tenant B's configuration from the backend.
6. **Initialize new tenant context**

   Apply branding, feature flags and API configuration.
7. **Load Tenant B dashboard**

   Accept only responses matching Tenant B's current tenant ID and version.

## **9. Expected behavior for the five original requests**

| Request            | Result after switching                       |
| ------------------ | -------------------------------------------- |
| Tenant A request 1 | Cancelled if possible                        |
| Tenant A request 2 | Cancelled if possible                        |
| Tenant A request 3 | Stale response rejected                      |
| Tenant A request 4 | Stale 401 ignored by current-session handler |
| Tenant A request 5 | Stale Redux update rejected                  |

The important distinction is that cancellation is best effort, whereas stale-response validation is mandatory.

## **10. Final interview answer**

I would explain it this way:

> I would implement tenant switching as a controlled application-level transition.
>
> First, I maintain an active tenant ID and a monotonically increasing tenant version. Every API request captures that context when it starts.
>
> When the user switches tenants, I immediately advance the version, cancel requests belonging to the previous tenant, clear tenant-specific Redux and React Query caches, and initialize the new tenant context.
>
> In Redux Toolkit, I validate the tenant ID and version inside reducers before accepting fulfilled or rejected actions. In React Query, I include tenant identity in query keys and use its AbortSignal for request cancellation.
>
> I also protect Axios interceptors against stale responses, especially old 401 responses that could otherwise trigger an incorrect logout or token refresh.
>
> Finally, the backend independently validates tenant membership, permissions and resource ownership. The frontend tenant header is never trusted as an authorization mechanism.
>
> This gives us defense in depth against stale requests, race conditions and cross-tenant data leakage.

## **11. Follow-up interview challenge**

**Scenario: Same user, two browser tabs, different tenants**

The user opens:

- Tab 1: Acme Bank
- Tab 2: Globex Bank

Both tabs share the same browser cookies.

The user switches Tenant A to Tenant B in Tab 1. Meanwhile:

- Tab 2 is still displaying Globex Bank.
- The backend rotates the refresh token.
- Tab 2 makes an API request using its existing session.
- One tab receives a 401 while the other is refreshing the token.

**How would you design cross-tab authentication, refresh-token coordination and tenant isolation without logging out the user or exposing one tenant's data to another?**

This is a particularly good next step because it combines React concurrency, browser session management and secure multi-tenant architecture.

# **Senior-level solution: Cross-tab authentication and tenant isolation**

The most important design decision is to **separate the user's authentication session from each tab's active tenant context**.

Both tabs belong to the same authenticated user, but they can operate in different tenant contexts:

```plaintext
Browser
│
├── Tab 1
│    Tenant: Acme Bank
│    Tenant context: ACME
│
└── Tab 2
     Tenant: Globex Bank
     Tenant context: GLOBEX

          │
          ▼
   Shared authentication session
   HttpOnly refresh-token cookie
```

Switching Tab 1 from Acme to Globex must not automatically change Tab 2's tenant.

Likewise, refreshing the authentication token must not accidentally replace one tab's tenant context with another.

I would design this using five mechanisms:

1. Shared authentication session.
2. Single-flight refresh coordination across tabs.
3. `BroadcastChannel` for cross-tab notifications.
4. Tenant-scoped API and cache isolation.
5. Backend session and tenant-membership validation.

## **1. Separate authentication from tenant context**

Avoid storing one global `activeTenantId` in shared browser storage.

Instead, each tab maintains its own tenant context:

```javascript
// Tab 1
const tenantContext = {
  tenantId: "ACME",
  tenantVersion: 1
};

// Tab 2
const tenantContext = {
  tenantId: "GLOBEX",
  tenantVersion: 1
};
```

Authentication is shared through the server-managed session:

```plaintext
User Session
  ├── User ID
  ├── Session ID
  ├── Refresh token family
  └── Authorized tenant memberships
```

The refresh token should be stored in an `HttpOnly`, `Secure` cookie, with an appropriate `SameSite` policy.

The access token can be held in memory, rather than shared through `localStorage`.

**Important:** An HttpOnly cookie is shared according to its domain and path rules. Therefore, two tabs using the same origin normally share the same cookie jar. A tenant switch must not overwrite a global tenant cookie if tabs are intended to operate independently.

## **2. Coordinate refresh requests across tabs**

A JavaScript variable such as:

```javascript
let refreshPromise = null;
```

only coordinates requests within one tab. It does not coordinate Tab 1 and Tab 2.

For cross-tab coordination, use the **Web Locks API** where supported.

The lock ensures only one tab performs the refresh operation at a time.

```javascript
async function refreshAccessToken() {
  return navigator.locks.request(
    "auth-refresh-lock",
    async () => {
      // Another tab may already have refreshed the session.
      if (await isAccessTokenFresh()) {
        return getAccessTokenFromMemory();
      }

      const response = await fetch("/api/auth/refresh", {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json"
        }
      });

      if (!response.ok) {
        throw new Error("SESSION_REFRESH_FAILED");
      }

      const data = await response.json();

      setAccessToken(data.accessToken);

      // Notify other tabs that authentication was refreshed.
      authChannel.postMessage({
        type: "TOKEN_REFRESHED",
        expiresAt: data.expiresAt
      });

      return data.accessToken;
    }
  );
}
```

Here, `isAccessTokenFresh()` and `getAccessTokenFromMemory()` represent functions that check the current tab's token state. A tab must not assume that another tab's in-memory token is automatically available.

The browser automatically processes the refresh response's `Set-Cookie` header, subject to cookie rules.

### **Why do we need a lock?**

Consider this race condition:

```plaintext
Tab 1                         Tab 2
  |                              |
  | API request                  | API request
  |                              |
  | 401                          | 401
  |                              |
  | Acquire refresh lock         |
  |                              | Wait for lock
  | Refresh token                |
  |                              |
  | New cookie stored            |
  | Release lock                 |
  |                              |
  |                              | Acquire lock
  |                              | Check session state
  |                              | Already refreshed
  |                              | Skip refresh
  |                              |
  | Retry API                    | Retry API
```

This prevents two tabs from unnecessarily rotating the same refresh token simultaneously.

**Important:** The lock alone is not enough. The backend must also handle concurrent refresh requests safely because network retries, other browser contexts or unsupported browsers can still create races.

## **3. Broadcast authentication events between tabs**

Use `BroadcastChannel` to communicate authentication state changes.

```javascript
const authChannel = new BroadcastChannel("auth-channel");

authChannel.onmessage = (event) => {
  const message = event.data;

  switch (message.type) {
    case "TOKEN_REFRESHED":
      // Reconcile this tab's authentication state.
      notifyAuthStateChanged();
      break;

    case "SESSION_REVOKED":
      clearLocalAuthentication();
      clearTenantData();
      redirectToLogin();
      break;

    default:
      break;
  }
};
```

When one tab refreshes successfully:

```javascript
authChannel.postMessage({
  type: "TOKEN_REFRESHED",
  expiresAt: Date.now() + 10 * 60 * 1000
});
```

When a user logs out:

```javascript
authChannel.postMessage({
  type: "SESSION_REVOKED"
});
```

### **Security rule**

Never broadcast:

- Access tokens.
- Refresh tokens.
- Session secrets.
- Sensitive account information.

Broadcast only non-sensitive events and metadata.

`BroadcastChannel` is a coordination mechanism, not an authentication authority. Every tab must still validate its own session with the backend when necessary.

## **4. Handle refresh-token rotation safely on the backend**

This is where the senior-level design becomes important.

Suppose the current refresh token is `RT1`.

The backend receives a refresh request:

```plaintext
RT1 → RT2
```

It should perform rotation atomically.

A possible database model:

| Field         | Purpose                 |
| ------------- | ----------------------- |
| `token_id`    | Unique token identifier |
| `family_id`   | Refresh-token family    |
| `user_id`     | Associated user         |
| `token_hash`  | Hash of refresh token   |
| `status`      | ACTIVE, USED, REVOKED   |
| `expires_at`  | Expiration              |
| `replaced_by` | Successor token ID      |

The refresh operation should:

1. Validate the refresh token.
2. Lock the token-family or token record.
3. Check that the token is active.
4. Mark the old token as used.
5. Create the replacement token.
6. Commit the transaction.
7. Set the replacement token in an HttpOnly cookie.

However, there is a tricky situation.

### **What if both tabs submit RT1?**

```plaintext
Tab 1 submits RT1
Tab 2 submits RT1

Backend:
Tab 1 rotates RT1 → RT2
Tab 2 arrives with RT1
```

The backend must distinguish a legitimate duplicate refresh attempt from genuine token reuse.

A robust solution is an idempotent refresh operation:

- Generate a unique refresh-operation ID for the refresh attempt.
- Associate it with the token family.
- Store the result of the operation securely for a short retry window.
- If the same operation is retried, return the same logical outcome rather than rotating again.
- If an old token is presented in a different operation after rotation, apply the token-reuse policy.

This avoids treating every concurrent retry as an attack.

Do not simply allow all old refresh tokens for a long grace period. That would weaken replay detection.

The server should serialize refresh operations and enforce token-family state transitions in the database. `BroadcastChannel` and Web Locks reduce contention, but server-side correctness is mandatory.

## **5. Avoid unnecessary token rotation after another tab refreshes**

There is one subtle issue in the previous example.

Tab 2 cannot automatically access the new access token held in Tab 1's memory.

I would use this approach:

```plaintext
Tab 1                         Tab 2
  |                              |
  | Refresh RT1 → RT2            |
  |                              |
  | Broadcast TOKEN_REFRESHED    |
  |                              |
  |                              | Receives notification
  |                              | Does not reuse old token
  |                              | Calls session bootstrap endpoint
  |                              |
  |                              | Backend validates RT2 cookie
  |                              | Issues a fresh access token
  |                              |
  |                              | Stores token in its own memory
```

For example:

```javascript
async function getFreshAccessToken() {
  const response = await fetch("/api/auth/access-token", {
    method: "POST",
    credentials: "include"
  });

  if (!response.ok) {
    throw new Error("SESSION_INVALID");
  }

  const data = await response.json();

  setAccessToken(data.accessToken);

  return data.accessToken;
}
```

This endpoint is illustrative: it should validate the current refresh session and issue an access token without unnecessarily rotating the refresh token again. It needs the same CSRF protections as other cookie-authenticated endpoints.

An alternative is to let each tab perform its own serialized refresh using the latest cookie, but the session-bootstrap approach avoids repeated refresh-token rotations.

## **6. Keep tenant data isolated independently in each tab**

The two tabs must have separate tenant contexts and cache namespaces.

Example:

```javascript
// Tab 1
["accounts", "ACME", "123"]

// Tab 2
["accounts", "GLOBEX", "456"]
```

React Query:

```javascript
useQuery({
  queryKey: [
    "accounts",
    tenantId,
    accountId
  ],
  queryFn: ({ signal }) =>
    fetchAccount({
      tenantId,
      accountId,
      signal
    }),
  enabled: Boolean(tenantId)
});
```

For Redux, store the tenant identity alongside the data and validate it before accepting an asynchronous result.

```javascript
if (
  action.payload.tenantId !== state.activeTenantId ||
  action.payload.tenantVersion !== state.tenantVersion
) {
  return;
}
```

When Tab 1 switches from Acme to Globex:

- Clear Tab 1's Acme cache.
- Update Tab 1's tenant context.
- Do not change Tab 2's Globex context.
- Do not broadcast a global tenant-switch event.
- Do not clear Tab 2's data unnecessarily.

Only authentication events such as session revocation or account logout should be shared across tabs.

## **7. Handle 401 and 403 correctly**

| HTTP response          | Meaning                                    | Action                                         |
| ---------------------- | ------------------------------------------ | ---------------------------------------------- |
| 401                    | Missing, expired or invalid authentication | Attempt coordinated refresh if appropriate     |
| 403                    | Authenticated, but operation not permitted | Do not automatically refresh                   |
| 404                    | Resource not found or deliberately hidden  | Show appropriate result                        |
| Network error          | Connectivity problem                       | Retry according to policy                      |
| 401 from stale request | Old request/session context                | Ignore stale result; don't log out current tab |

The Axios interceptor should retry a failed request at most once:

```javascript
if (
  error.response?.status === 401 &&
  !originalRequest._retry
) {
  originalRequest._retry = true;

  try {
    await refreshAccessTokenAcrossTabs();

    return api(originalRequest);
  } catch (refreshError) {
    handleAuthenticationFailure(refreshError);
    return Promise.reject(refreshError);
  }
}
```

The actual implementation must also verify that the original request still belongs to the tab's current tenant before retrying it.

A network failure during refresh should not automatically be treated as proof that the session has expired. Preserve the session state and provide a recoverable error until the backend can be reached.

## **8. Backend tenant authorization remains independent**

Even though both tabs share an authenticated session, every API request must carry its own tenant context.

For example:

```http
GET /api/accounts
Cookie: refresh_token=...
Authorization: Bearer <access-token>
X-Tenant-ID: ACME
```

The backend validates:

```javascript
const authorizeTenant = async (req, res, next) => {
  const userId = req.user.id;
  const tenantId = req.headers["x-tenant-id"];

  const membership = await TenantMembership.findOne({
    userId,
    tenantId,
    status: "ACTIVE"
  });

  if (!membership) {
    return res.status(403).json({
      code: "TENANT_ACCESS_DENIED"
    });
  }

  req.tenant = {
    id: tenantId
  };

  next();
};
```

In production, validate the tenant identifier against trusted tenant metadata and the user's authenticated membership. Never use the header alone as proof of access.

Also:

- Use CSRF protection for cookie-authenticated endpoints.
- Validate resource ownership using the resolved tenant ID.
- Keep logout and session revocation separate from tenant switching.
- A global logout should revoke the shared session and notify all tabs.
- A tenant switch in one tab should not change another tab's tenant.

## **9. Complete architecture**

**Browser authentication coordination**

**Tab 1**

Acme Bank

Own tenant context

Own API/cache state

**Tab 2**

Globex Bank

Own tenant context

Own API/cache state

**Web Locks + BroadcastChannel**

Coordinate refresh and authentication events; never share secrets through messages

**Shared server-managed authentication session**

HttpOnly refresh cookie + session family

**Node.js API**

Token validation + tenant membership + resource authorization

**Tenant-isolated data access**

Acme data | Globex data

## **10. Interview-ready answer**

I would explain it this way:

> I would separate authentication from tenant context. Both browser tabs share the same server-managed authentication session, but each tab maintains its own active tenant context and tenant-scoped application state.
>
> For refresh-token coordination, I would use the Web Locks API to ensure only one tab performs a refresh at a time. I would use BroadcastChannel to notify other tabs about refresh completion or session revocation, without broadcasting access or refresh tokens.
>
> On the backend, refresh-token rotation would be atomic and idempotent, with token-family tracking and reuse detection. This is essential because browser-side coordination alone cannot guarantee that duplicate refresh requests never occur.
>
> Each tab would obtain its own in-memory access token, while the refresh token remains in an HttpOnly Secure cookie. I would avoid storing sensitive tokens in localStorage.
>
> For tenant isolation, each tab would maintain its own tenant ID, tenant version, Redux state and React Query cache. Switching tenants in one tab would not change the other tab's context.
>
> Finally, every backend request would independently validate the authenticated user's membership and permissions for the requested tenant.
>
> This design supports independent tenant experiences across tabs while maintaining one coordinated authentication session.

## **11. Senior-level concepts to remember**

| Technology                    | Responsibility                               |
| ----------------------------- | -------------------------------------------- |
| Web Locks API                 | Cross-tab mutual exclusion                   |
| BroadcastChannel              | Cross-tab event notification                 |
| HttpOnly cookie               | Protect refresh token from JavaScript access |
| Refresh-token rotation        | Limit refresh-token replay                   |
| Token-family tracking         | Detect refresh-token reuse                   |
| React Query keys              | Tenant-specific cache identity               |
| Redux tenant version          | Reject stale asynchronous updates            |
| Backend membership validation | Enforce tenant authorization                 |

**One critical distinction for the interview:** Web Locks prevents normal concurrent refresh operations in cooperating tabs. It does not replace database-level concurrency control, idempotency or refresh-token reuse detection on the server.

## **Next challenge: Tenant switching during refresh-token rotation**

**Scenario:**

Tab 1 is refreshing the shared authentication session.

At exactly the same time:

- An administrator revokes the user's membership in Acme Bank.
- The user's Globex Bank membership remains active.
- Tab 1 switches to Globex Bank.
- The refresh request completes successfully.
- A previously initiated Acme Bank API request returns a successful response.

**Question:** How would you guarantee that the revoked Acme membership cannot be used to access Acme data, while allowing the same user to continue working in Globex without logging out?

This tests the difference between **authentication-session validity, tenant membership validity and in-flight request authorization**.

# **Senior-level solution: Tenant membership revocation during token refresh**

The key architectural principle is:

**Revoking a user's membership in Acme Bank must not revoke the user's entire authentication session or their Globex Bank membership.**

We need to separate three independent states:

1. **Authentication:** Is this user logged in?
2. **Tenant membership:** Is this user still a member of Acme or Globex?
3. **Request authorization:** Is this specific operation allowed at the time it is executed?

A successful refresh proves that the user's authentication session is valid. It does not prove that the user still has access to every tenant.

## **1. Separate session validity from tenant membership**

Consider this example:

```plaintext
User: 101

Authentication session:
  Status: ACTIVE

Tenant memberships:
  Acme Bank:
    Status: REVOKED

  Globex Bank:
    Status: ACTIVE
```

The administrator revokes only:

```plaintext
(userId = 101, tenantId = ACME)
```

The backend must not revoke:

```plaintext
sessionId = SESSION_101
```

Otherwise, the user would unnecessarily lose access to Globex.

A suitable data model:

**User session**

| Field              | Value  |
| ------------------ | ------ |
| sessionId          | S101   |
| userId             | U101   |
| status             | ACTIVE |
| refreshTokenFamily | RF101  |

**Tenant membership**

| User | Tenant | Status  | Version |
| ---- | ------ | ------- | ------- |
| U101 | ACME   | REVOKED | 8       |
| U101 | GLOBEX | ACTIVE  | 3       |

Membership versions are useful for detecting stale authorization decisions.

## **2. Refresh endpoint must not restore revoked tenant access**

A common mistake is putting all tenant permissions into the access token:

```json
{
  "sub": "U101",
  "tenants": ["ACME", "GLOBEX"],
  "permissions": ["ACCOUNT_READ", "TRANSFER"]
}
```

If the token remains valid after Acme membership is revoked, the token may contain stale authorization information.

A safer approach is to keep access tokens focused on authentication:

```json
{
  "sub": "U101",
  "sid": "S101",
  "iat": 1798370000,
  "exp": 1798370600,
  "iss": "auth.example.com",
  "aud": "banking-api"
}
```

The backend resolves current tenant membership independently.

The refresh endpoint should:

1. Validate the refresh token and session.
2. Perform refresh-token rotation safely.
3. Issue a new access token for the authenticated user.
4. Not restore or assume revoked tenant memberships.

The user can receive a valid access token and still receive `403 TENANT_ACCESS_DENIED` when requesting Acme data.

## **3. Validate membership on every tenant-sensitive API request**

For example:

```javascript
const authorizeTenant = async (req, res, next) => {
  try {
    const userId = req.user.id;
    const tenantId = req.headers["x-tenant-id"];

    const membership = await TenantMembership.findOne({
      userId,
      tenantId,
      status: "ACTIVE"
    });

    if (!membership) {
      return res.status(403).json({
        code: "TENANT_ACCESS_REVOKED"
      });
    }

    req.tenant = {
      id: tenantId,
      membershipVersion: membership.version
    };

    next();
  } catch (error) {
    next(error);
  }
};
```

This is illustrative middleware; the database query must use a trusted, validated tenant identity and be integrated with the resource authorization and transaction boundary.

For high-security banking operations, I would not rely on a long-lived membership cache without a reliable invalidation strategy.

Possible approaches:

- Read current membership from the authoritative database.
- Use a strongly consistent authorization service.
- Use short-lived cached membership with explicit version validation.
- Fail closed for sensitive operations when authorization cannot be established.

**Kafka or WebSocket notifications can accelerate invalidation, but they should not be the only enforcement mechanism.**

## **4. Handle the in-flight Acme request**

This is the hardest part of the scenario.

Consider:

```plaintext
Time 1: Acme API request starts
Time 2: Backend validates Acme membership
Time 3: Administrator revokes Acme membership
Time 4: Acme API request finishes
Time 5: Response reaches browser
```

A membership check at Time 2 alone does not guarantee that a sensitive operation remains authorized at Time 4.

I would distinguish two cases.

### **Case A: The API request has not passed authorization yet**

The membership is revoked before the authorization check.

Expected behavior

```plaintext
Acme API request
      |
      v
Check membership
      |
      v
REVOKED
      |
      v
403 TENANT_ACCESS_REVOKED
```

No Acme data is returned.

### **Case B: The request was already authorized**

The request passed authorization before the administrator's revocation committed.

Now we need to define the business security guarantee.

For ordinary reads, an already-authorized response may still be in flight. The client should discard it after the tenant switch or membership-revocation notification.

For sensitive operations such as transfers, the backend must establish a strict ordering between membership revocation and the financial commit.

For example, use a database transaction and lock the membership row:

```sql
BEGIN;

SELECT status, version
FROM tenant_memberships
WHERE user_id = 'U101'
  AND tenant_id = 'ACME'
FOR UPDATE;

-- Verify status = ACTIVE.
-- Validate account and operation permissions.
-- Perform the financial operation.

COMMIT;
```

The administrator's revocation must update the same membership row under the same locking protocol.

This establishes an ordering:

- If revocation commits first, the transfer sees `REVOKED` and fails.
- If the transfer obtains the lock and commits first, the transfer completes before revocation can commit.

For a requirement that no financial operation may commit after membership revocation commits, this shared serialization boundary is essential.

**Important distinction:** Database locking can order authorization and financial commits. It cannot retroactively retract data that has already been sent over the network. For sensitive reads, revalidate immediately before response dispatch where practical, but even that cannot guarantee the network delivers no previously authorized bytes after revocation. The system must define the authorization linearization point.

## **5. Discard the old Acme response in React**

Even if the backend returns a successful response for an earlier authorized request, Tab 1 must not display it after switching to Globex.

Use a tenant generation/version.

```javascript
let tenantGeneration = 1;

function switchTenant(newTenantId) {
  tenantGeneration += 1;

  setActiveTenant({
    tenantId: newTenantId,
    generation: tenantGeneration
  });
}
```

Capture the generation when making a request:

```javascript
async function fetchAccounts(tenantId, generation) {
  const response = await api.get("/accounts", {
    headers: {
      "X-Tenant-ID": tenantId
    }
  });

  // Reject responses belonging to an old tenant context.
  if (generation !== tenantGeneration) {
    throw new Error("STALE_TENANT_RESPONSE");
  }

  return response.data;
}
```

Usage:

```javascript
const currentGeneration = tenantGeneration;

const accounts = await fetchAccounts(
  activeTenant.tenantId,
  currentGeneration
);

if (currentGeneration === tenantGeneration) {
  dispatch(setAccounts(accounts));
}
```

The check immediately before the state update is important. Do not rely only on Axios interceptors because other asynchronous operations can also update state.

For Redux Toolkit, store `tenantId` and `tenantVersion` in the action payload and validate both inside reducers.

For React Query, include tenant identity in query keys:

```javascript
["accounts", tenantId, tenantVersion]
```

On membership revocation or tenant switching, cancel and remove the affected tenant's queries.

## **6. Detect membership revocation in real time**

The user may remain on the Acme dashboard while an administrator revokes access.

I would use WebSockets or Server-Sent Events to notify active tabs.

Example event:

```json
{
  "type": "TENANT_MEMBERSHIP_REVOKED",
  "tenantId": "ACME",
  "membershipVersion": 8
}
```

Client handler:

```javascript
function handleMembershipRevoked(event) {
  if (event.tenantId !== activeTenant.tenantId) {
    return;
  }

  // Immediately hide the revoked tenant's UI.
  clearTenantData(event.tenantId);

  queryClient.removeQueries({
    predicate: query =>
      query.queryKey.includes(event.tenantId)
  });

  dispatch({
    type: "tenant/membershipRevoked",
    payload: {
      tenantId: event.tenantId,
      membershipVersion: event.membershipVersion
    }
  });

  // Navigate to an authorized tenant or access-denied page.
  navigate("/tenant-access-revoked");
}
```

The event should be published through a transactional outbox so that a committed membership revocation is not lost if the notification publisher crashes.

The frontend notification is a fast response mechanism. The backend authorization check remains authoritative if the notification is delayed or missed.

## **7. What happens to each operation?**

Let's walk through the original scenario.

**Initial state**

**Acme**

Revoked

**Globex**

Active

**Expected outcomes**

| Operation                       | Outcome                               |
| ------------------------------- | ------------------------------------- |
| Refresh authentication          | Success                               |
| Globex API request              | Allowed, subject to permissions       |
| New Acme API request            | 403                                   |
| Old Acme response               | Discarded by stale-context guard      |
| Acme transfer not yet committed | Revalidate; reject if revocation wins |
| Globex session                  | Remains active                        |
| User logout                     | Not required                          |

The browser should clear Acme's sensitive data but preserve Globex's valid data.

## **8. Final architecture**

```plaintext
              AUTHENTICATION SESSION
                       |
                 Refresh RT1 → RT2
                       |
                Session remains ACTIVE
                       |
             +---------+---------+
             |                   |
          ACME TAB            GLOBEX TAB
             |                   |
       Membership check     Membership check
             |                   |
          REVOKED               ACTIVE
             |                   |
          HTTP 403             HTTP 200
             |                   |
       Clear Acme data       Continue working
```

Backend responsibilities:

- Authentication session management.
- Independent tenant membership validation.
- Membership versioning.
- Resource-level authorization.
- Transactional ordering for sensitive operations.
- Durable revocation events.

Frontend responsibilities:

- Independent tenant contexts.
- Stale response rejection.
- Tenant-scoped cache cleanup.
- Real-time revocation notifications.
- Preserve unaffected tenant sessions and data.

## **9. Interview-ready answer**

> I would separate authentication session validity from tenant membership validity.
>
> When the administrator revokes Acme membership, I would update only the Acme membership record. I would not revoke the user's shared authentication session or Globex membership.
>
> Refresh-token rotation would continue normally because it validates the authentication session, not every tenant entitlement.
>
> Every tenant-sensitive backend request would independently validate current membership and permissions. For sensitive financial operations, I would serialize membership revocation and transaction commit using a shared database locking or equivalent coordination mechanism.
>
> On the frontend, I would use tenant IDs and tenant generations to reject stale responses. When the user switches to Globex, I would cancel Acme requests, clear Acme-specific cache and state, and initialize Globex without logging the user out.
>
> I would also publish membership-revocation events through an outbox and WebSocket or SSE so active tabs can immediately hide revoked tenant data.
>
> This ensures that Acme access is revoked independently while Globex access continues uninterrupted.

## **10. Next challenge: Membership revocation during a high-value transfer**

**Scenario:**

A user initiates a ₹50,000 transfer from Acme Bank.

- The transfer passes the membership authorization check.
- The backend debits the account.
- The administrator revokes Acme membership.
- The payment service sends the transfer to an external payment provider.
- The provider accepts the transfer.
- The user receives the revocation notification before the payment confirmation reaches the browser.

**Question:** How would you handle this situation without incorrectly refunding a successful transfer, allowing further unauthorized transfers, or losing the transaction status?

This tests the boundary between authorization, database transactions, external side effects, idempotency, and distributed transaction recovery.
