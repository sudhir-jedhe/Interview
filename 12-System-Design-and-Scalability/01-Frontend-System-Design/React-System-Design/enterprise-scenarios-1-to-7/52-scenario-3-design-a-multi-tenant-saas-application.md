# **Scenario 3: Design a Multi-Tenant SaaS Application**

Important enterprise architecture scenario

[SaaS Admin Dashboard for Multi-Tenant Platform UX/UI Design by Atiq Ahmad on Dribbble](https://images.openai.com/static-rsc-4/aYYc9piid7hOMUHTBWGtTae-V1KxVMSRXrhF139g4uJmPhfXS_hn6r5hhs8OM9Px95xt9qLakp-K9m-wUXW3_dqtKHNesjoTvPbXbmwtbPzvr43QAUOYAiWmSV_L_uCMrHhSI3s2Lxc_W2MIZX3bg_PW9VlPk9h1w3vuvcHKr5U?purpose=inline)

[dribbble.com](https://dribbble.com/shots/27211115-SaaS-Admin-Dashboard-for-Multi-Tenant-Platform-UX-UI-Design?utm_source=chatgpt.com)

## **3.1 What is multi-tenancy?**

Multi-tenancy means a single software platform serves multiple organizations or customers, called tenants.

Example:

- Company A uses the platform.
- Company B uses the platform.
- Company C uses the platform.

Each tenant has its own users, settings, data, roles, and permissions.

### **Functional requirements**

- Tenant registration.
- Tenant switching.
- User management.
- Role-based access.
- Tenant-specific branding.
- Subscription plans.
- Tenant-specific dashboards.
- Data isolation.

## **3.2 Architecture**

```text
                 SaaS Platform
                      |
              Authentication
                      |
                Tenant Resolver
                      |
          ┌───────────┼───────────┐
          |           |           |
       Tenant A    Tenant B    Tenant C
          |           |           |
       Dashboard   Dashboard   Dashboard
          |           |           |
          └───────────┼───────────┘
                      |
                 Backend APIs
                      |
              Tenant Data Isolation
```

## **3.3 Tenant-aware React architecture**

```text
src/
├── app/
│   ├── providers/
│   │   ├── AuthProvider.jsx
│   │   └── TenantProvider.jsx
│
├── features/
│   ├── dashboard/
│   ├── users/
│   ├── billing/
│   ├── settings/
│   └── reports/
│
├── shared/
│   ├── components/
│   └── hooks/
```

### **Tenant context example**

```jsx
import { createContext, useContext } from "react";

const TenantContext = createContext(null);

export function TenantProvider({ tenant, children }) {
  return (
    <TenantContext.Provider value={tenant}>
      {children}
    </TenantContext.Provider>
  );
}

export function useTenant() {
  const tenant = useContext(TenantContext);

  if (!tenant) {
    throw new Error("TenantProvider is missing");
  }

  return tenant;
}
```

Usage:

```js
function Dashboard() {
  const tenant = useTenant();

  return <h1>{tenant.organizationName} Dashboard</h1>;
}
```

## **3.4 Tenant isolation**

This is one of the most important security considerations.

A user from Tenant A must never access Tenant B's data.

The frontend can send a tenant identifier:

```text
fetch("/api/reports", {
  headers: {
    "X-Tenant-ID": selectedTenantId
  }
});
```

However, the backend must validate that:

- The authenticated user belongs to the requested tenant.
- The user has permission to access the resource.
- Every database query is correctly scoped.
- Tenant IDs cannot be manipulated to access another organization's data.

**Never trust a tenant ID merely because it came from React state or a request header.**

## **3.5 Tenant-specific branding**

Example:

```js
const tenantThemes = {
  companyA: {
    primary: "#2563EB",
    logo: "/company-a-logo.svg"
  },
  companyB: {
    primary: "#16A34A",
    logo: "/company-b-logo.svg"
  }
};
```

CSS variables:

```css
:root {
  --primary-color: #2563eb;
}

.tenant-theme {
  color: var(--primary-color);
}
```

For a real multi-tenant product, load validated theme configuration from the backend and use a controlled token system rather than accepting arbitrary CSS from tenants.

## **3.6 Interview questions**

- How would you implement tenant switching?
- How would you prevent cross-tenant data leakage?
- How would you implement tenant-specific themes?
- How would you handle different roles for different tenants?
- How would you cache data safely between tenants?

**Senior-level insight:** Include the tenant identity in server-side authorization checks and server-state cache keys. When users switch tenants, clear or isolate tenant-specific cached data so that stale information cannot appear across tenant boundaries.

