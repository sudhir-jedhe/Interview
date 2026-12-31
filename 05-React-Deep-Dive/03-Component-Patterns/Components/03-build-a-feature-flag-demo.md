# **Feature Flag Demo – Remote Config + Percentage Rollout**

Let's build a practical **React Feature Flag Management demo** similar to what you might implement in a real-world production application.

### **1. What we will implement**

The application will support:

1. **Remote configuration** – Fetch feature flag configurations from an API.
2. **Feature toggling** – Enable or disable features without deploying frontend code.
3. **Percentage rollout** – Release a feature to 10%, 25%, 50%, or 100% of users.
4. **User targeting** – Enable features for specific users.
5. **Stable assignment** – The same user consistently receives the same feature experience.
6. **Fallback configuration** – Use default flags if the remote configuration API fails.
7. **Refresh configuration** – Fetch updated flags without reloading the application.

### **2. Architecture**

**Remote Config API**

Feature flags, rollout percentages, targeting rules

Fetch configuration

**React Feature Flag Provider**

Stores configuration and exposes feature evaluation

Evaluate user + rollout rules

**Enabled**

New feature UI

**Disabled**

Old feature UI

### **3. Remote configuration structure**

Imagine the backend returns this JSON:

```json
{
  "flags": {
    "newDashboard": {
      "enabled": true,
      "rolloutPercentage": 50,
      "allowUsers": ["user-101"],
      "denyUsers": []
    },
    "newCheckout": {
      "enabled": true,
      "rolloutPercentage": 25,
      "allowUsers": [],
      "denyUsers": ["user-105"]
    },
    "darkMode": {
      "enabled": false,
      "rolloutPercentage": 100,
      "allowUsers": [],
      "denyUsers": []
    }
  }
}
```

Important: `enabled` is the master switch. A feature is not available if it is false, even if rollout is 100%.

### **4. Complete React implementation**

Create `App.jsx`.

```javascript
import React, {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useState,
} from "react";

// ----------------------------------
// 1. Mock remote configuration server
// ----------------------------------

let remoteConfig = {
  flags: {
    newDashboard: {
      enabled: true,
      rolloutPercentage: 50,
      allowUsers: ["user-101"],
      denyUsers: [],
    },
    newCheckout: {
      enabled: true,
      rolloutPercentage: 25,
      allowUsers: [],
      denyUsers: ["user-105"],
    },
    darkMode: {
      enabled: false,
      rolloutPercentage: 100,
      allowUsers: [],
      denyUsers: [],
    },
  },
};

// Simulate GET /api/feature-flags
async function fetchRemoteConfig() {
  await new Promise((resolve) => setTimeout(resolve, 500));

  return JSON.parse(JSON.stringify(remoteConfig));
}

// Simulate PUT /api/feature-flags
async function updateRemoteConfig(config) {
  await new Promise((resolve) => setTimeout(resolve, 300));

  remoteConfig = JSON.parse(JSON.stringify(config));

  return remoteConfig;
}

// ----------------------------------
// 2. Stable percentage bucketing
// ----------------------------------

function hashUser(userId, flagName) {
  const input = `${userId}:${flagName}`;

  let hash = 2166136261;

  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0) % 100;
}

// ----------------------------------
// 3. Feature flag evaluation
// ----------------------------------

function evaluateFlag(flagName, userId, config) {
  const flag = config?.flags?.[flagName];

  if (!flag) return false;

  if (!flag.enabled) return false;

  // Explicit deny takes priority.
  if (flag.denyUsers?.includes(userId)) {
    return false;
  }

  // Explicit allow takes priority over percentage.
  if (flag.allowUsers?.includes(userId)) {
    return true;
  }

  const bucket = hashUser(userId, flagName);

  return bucket < flag.rolloutPercentage;
}

// ----------------------------------
// 4. Feature Flag Context
// ----------------------------------

const FeatureFlagContext = createContext(null);

function FeatureFlagProvider({ children, userId }) {
  const [config, setConfig] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const loadConfig = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const remote = await fetchRemoteConfig();
      setConfig(remote);
    } catch (err) {
      setError(err.message);
      setConfig({ flags: {} });
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadConfig();
  }, [loadConfig]);

  const isEnabled = useCallback(
    (flagName) => {
      if (!config) return false;

      return evaluateFlag(flagName, userId, config);
    },
    [config, userId],
  );

  const value = useMemo(
    () => ({
      config,
      loading,
      error,
      isEnabled,
      refreshConfig: loadConfig,
    }),
    [config, loading, error, isEnabled, loadConfig],
  );

  return (
    <FeatureFlagContext.Provider value={value}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

function useFeatureFlags() {
  const context = useContext(FeatureFlagContext);

  if (!context) {
    throw new Error("useFeatureFlags must be used inside FeatureFlagProvider");
  }

  return context;
}

// ----------------------------------
// 5. Feature components
// ----------------------------------

function Dashboard() {
  return <h3>Old Dashboard</h3>;
}

function NewDashboard() {
  return <h3>New Dashboard Experience 🚀</h3>;
}

function Checkout() {
  return <h3>Old Checkout</h3>;
}

function NewCheckout() {
  return <h3>New Checkout Experience 🛒</h3>;
}

function FeatureRenderer() {
  const { isEnabled, loading, error } = useFeatureFlags();

  if (loading) return <p>Loading configuration...</p>;

  if (error) return <p>Using fallback configuration.</p>;

  return (
    <div>
      {isEnabled("newDashboard") ? <NewDashboard /> : <Dashboard />}

      {isEnabled("newCheckout") ? <NewCheckout /> : <Checkout />}

      {isEnabled("darkMode") && <p>Dark mode feature is enabled 🌙</p>}
    </div>
  );
}

// ----------------------------------
// 6. Feature flag management UI
// ----------------------------------

function FlagManager({ userId }) {
  const { config, refreshConfig, loading } = useFeatureFlags();

  const [draft, setDraft] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    if (config) {
      setDraft(JSON.parse(JSON.stringify(config)));
    }
  }, [config]);

  if (!draft) return <p>Preparing configuration...</p>;

  const updateFlag = (flagName, changes) => {
    setDraft((previous) => ({
      ...previous,
      flags: {
        ...previous.flags,
        [flagName]: {
          ...previous.flags[flagName],
          ...changes,
        },
      },
    }));
  };

  async function publishConfig() {
    setSaving(true);

    try {
      await updateRemoteConfig(draft);
      await refreshConfig();
      alert("Remote configuration published!");
    } finally {
      setSaving(false);
    }
  }

  return (
    <section>
      <h2>Feature Flag Manager</h2>

      {Object.entries(draft.flags).map(([name, flag]) => (
        <div
          key={name}
          style={{
            border: "1px solid #ccc",
            padding: 16,
            marginBottom: 12,
            borderRadius: 8,
          }}
        >
          <h3>{name}</h3>

          <label>
            <input
              type="checkbox"
              checked={flag.enabled}
              onChange={(e) =>
                updateFlag(name, {
                  enabled: e.target.checked,
                })
              }
            />
            Feature enabled
          </label>

          <p>Rollout: {flag.rolloutPercentage}%</p>

          <input
            type="range"
            min="0"
            max="100"
            value={flag.rolloutPercentage}
            onChange={(e) =>
              updateFlag(name, {
                rolloutPercentage: Number(e.target.value),
              })
            }
          />

          <p>
            User {userId}:{" "}
            <strong>
              {evaluateFlag(name, userId, draft) ? "ENABLED" : "DISABLED"}
            </strong>
          </p>
        </div>
      ))}

      <button onClick={publishConfig} disabled={saving || loading}>
        {saving ? "Publishing..." : "Publish Remote Config"}
      </button>

      <button
        onClick={refreshConfig}
        disabled={loading || saving}
        style={{ marginLeft: 8 }}
      >
        Refresh Config
      </button>
    </section>
  );
}

// ----------------------------------
// 7. Main application
// ----------------------------------

export default function App() {
  const [userId, setUserId] = useState("user-101");

  return (
    <FeatureFlagProvider userId={userId}>
      <main style={{ padding: 24 }}>
        <h1>Feature Flag Demo</h1>

        <label>
          Select User:{" "}
          <select value={userId} onChange={(e) => setUserId(e.target.value)}>
            <option value="user-101">User 101</option>
            <option value="user-102">User 102</option>
            <option value="user-103">User 103</option>
            <option value="user-104">User 104</option>
            <option value="user-105">User 105</option>
          </select>
        </label>

        <hr />

        <h2>Application Features</h2>
        <FeatureRenderer />

        <hr />

        <FlagManager userId={userId} />
      </main>
    </FeatureFlagProvider>
  );
}
```

### **5. Example rollout behavior**

Suppose `newDashboard` has a 50% rollout.

| User     | Bucket | Result              |
| -------- | ------ | ------------------- |
| user-101 | Any    | Enabled (allowlist) |
| user-102 | 72     | Disabled            |
| user-103 | 18     | Enabled             |
| user-104 | 45     | Enabled             |
| user-105 | 81     | Disabled            |

_Bucket values above are illustrative; actual values are calculated by the hash function._

The important point is that the assignment is deterministic. Refreshing the application does not randomly change a user's experience.

### **6. Real-world production considerations**

For production, improve this demo in these areas:

| Area          | Recommended approach                 |
| ------------- | ------------------------------------ |
| Remote config | REST API or configuration service    |
| Caching       | Cache last successful configuration  |
| Fallback      | Static default configuration         |
| Rollout       | Stable hashing by user ID            |
| Targeting     | User ID, country, subscription, etc. |
| Monitoring    | Track flag evaluations               |
| Security      | Validate permissions on backend      |
| Cleanup       | Remove obsolete feature flags        |

**Important security point:** Client-side feature flags are not authorization. A user can inspect JavaScript and modify client state. Sensitive operations and access permissions must always be validated by the backend.

For a static fallback, define `DEFAULT_CONFIG` and replace the error handler with:

```javascript
catch (err) {
  setError(err.message);
  setConfig(DEFAULT_CONFIG);
}
```

### **7. Senior React interview questions**

1. How would you prevent unnecessary re-renders when remote configuration changes?
2. How would you implement feature flags using a custom React hook?
3. How would you support gradual rollout from 10% to 50% to 100%?
4. How do you ensure the same user always receives the same feature?
5. What happens when the remote configuration API is unavailable?
6. How would you implement country-based feature targeting?
7. How would you prevent race conditions when refreshing remote configuration?
8. How would you implement feature flags across multiple micro-frontends?
9. How would you test feature flags using Jest and React Testing Library?
10. How would you implement A/B testing using feature flags?

**Key senior-level concept:** Feature flag evaluation should be deterministic, configuration-driven, independent of component rendering, and easy to test.

This demo uses a mocked remote API. Replacing `fetchRemoteConfig()` and `updateRemoteConfig()` with real HTTP calls gives you the foundation for a production-style implementation.

# **Senior React Interview – Feature Flags (10 Scenario-Based Answers)**

These are important senior-level questions because they test React performance, custom hooks, API handling, JavaScript logic, architecture, and scalability.

I'll explain each with a **real-world scenario, implementation, and interview answer**.

## **1. How would you prevent unnecessary re-renders when remote configuration changes?**

**Real-world scenario:**

Imagine an application with 50 components and 20 feature flags. The remote configuration refreshes every 30 seconds.

If the entire application subscribes to one Context, every consumer could re-render whenever the Context value changes.

<details><summary>Show Solution</summary>


- Use separate contexts for configuration and actions.
- Memoize context values.
- Use selector-based subscriptions for individual flags.
- Avoid creating new objects unnecessarily.

Example using `useSyncExternalStore`:

```javascript
import { useSyncExternalStore } from "react";

const listeners = new Set();

let config = {
  newDashboard: true,
  newCheckout: false,
};

function subscribe(callback) {
  listeners.add(callback);

  return () => listeners.delete(callback);
}

function updateConfig(newConfig) {
  config = newConfig;

  listeners.forEach((callback) => callback());
}

function getSnapshot() {
  return config;
}

export function useFeatureFlag(flagName) {
  return useSyncExternalStore(
    subscribe,
    () => getSnapshot()[flagName],
    () => false,
  );
}
```

Usage:

```javascript
function Dashboard() {
  const enabled = useFeatureFlag("newDashboard");

  return enabled ? <NewDashboard /> : <OldDashboard />;
}
```

**Important:** For production, use per-flag subscriptions or a selector-aware external store so unrelated flag changes do not notify every subscriber. Also ensure snapshot values remain referentially stable.

**Interview answer:**

"I would avoid putting the entire remote configuration into a frequently changing Context. I would use a centralized external store with `useSyncExternalStore`, memoization, and selector-based subscriptions so components only update when their relevant feature flag changes."


</details>

## **2. How would you implement feature flags using a custom React hook?**

**Real-world scenario:**

The product team wants to release a new checkout experience without changing every component when the feature flag changes.

**Solution:** Create a reusable `useFeatureFlag` hook.

```javascript
import { useContext } from "react";

const FeatureContext = React.createContext(null);

export function useFeatureFlag(flagName) {
  const context = useContext(FeatureContext);

  if (!context) {
    throw new Error("FeatureProvider is missing");
  }

  return context.isEnabled(flagName);
}
```

Usage:

```javascript
function CheckoutPage() {
  const isNewCheckout = useFeatureFlag("newCheckout");

  return <>{isNewCheckout ? <NewCheckout /> : <OldCheckout />}</>;
}
```

Provider:

```javascript
function FeatureProvider({ config, userId, children }) {
  const isEnabled = (flagName) => {
    const flag = config.flags[flagName];

    if (!flag || !flag.enabled) return false;

    if (flag.denyUsers?.includes(userId)) return false;

    if (flag.allowUsers?.includes(userId)) return true;

    return hashUser(userId, flagName) < flag.rolloutPercentage;
  };

  const value = React.useMemo(() => ({ isEnabled }), [config, userId]);

  return (
    <FeatureContext.Provider value={value}>{children}</FeatureContext.Provider>
  );
}
```

**Interview answer:**

"I would centralize flag evaluation in a custom hook and expose it through a Provider. This keeps business logic out of UI components, improves reusability, and makes testing easier."

## **3. How would you support gradual rollout from 10% to 50% to 100%?**

**Real-world scenario:**

A banking application introduces a new dashboard.

The product team wants to release it gradually:

- Day 1: 10% of users.
- Day 2: 50% of users.
- Day 3: 100% of users.

**Solution: Deterministic hashing**

```javascript
function hashUser(userId, flagName) {
  const input = `${userId}:${flagName}`;

  let hash = 0;

  for (let i = 0; i < input.length; i++) {
    hash = Math.imul(31, hash) + input.charCodeAt(i);
    hash |= 0;
  }

  return (hash >>> 0) % 100;
}

function isFeatureEnabled(userId, flagName, percentage) {
  const bucket = hashUser(userId, flagName);

  return bucket < percentage;
}
```

Usage:

```javascript
isFeatureEnabled("user-101", "newDashboard", 10);
isFeatureEnabled("user-101", "newDashboard", 50);
isFeatureEnabled("user-101", "newDashboard", 100);
```

Why does this work?

Each user gets a stable bucket between 0 and 99.

| Bucket | 10% rollout | 50% rollout | 100% rollout |
| ------ | ----------- | ----------- | ------------ |
| 5      | ON          | ON          | ON           |
| 25     | OFF         | ON          | ON           |
| 75     | OFF         | OFF         | ON           |
| 95     | OFF         | OFF         | ON           |

This also ensures monotonic rollout: increasing the percentage does not remove previously included users.

**Interview answer:**

"I would use deterministic hashing instead of random numbers. Each user receives a stable bucket, and increasing the rollout percentage gradually includes more users without changing existing assignments."

## **4. How do you ensure the same user always receives the same feature?**

**Real-world scenario:**

A user opens an application, sees the new checkout page, refreshes the browser, and unexpectedly sees the old checkout page.

This creates a poor user experience.

**Incorrect implementation:**

```javascript
function isEnabled(percentage) {
  return Math.random() * 100 < percentage;
}
```

Every execution can produce a different result.

**Correct implementation:**

```javascript
function isEnabled(userId, percentage) {
  const bucket = hashUser(userId, "newCheckout");

  return bucket < percentage;
}
```

Important considerations:

1. Use a stable user ID, not a random session ID.
2. Include the feature name in the hash.
3. Keep the hashing algorithm consistent across applications.
4. Use the same bucketing logic on the backend if server-side evaluation is required.

**Interview answer:**

"I would use deterministic hashing based on user ID and feature key. This guarantees consistent feature assignment across refreshes and sessions, provided the identity and hashing algorithm remain unchanged."

## **5. What happens when the remote configuration API is unavailable?**

**Real-world scenario:**

The remote configuration service goes down while customers are using the application.

The React application should continue functioning.

**Solution: Use fallback configuration and cached configuration.**

```javascript
const DEFAULT_CONFIG = {
  flags: {
    newDashboard: false,
    newCheckout: false,
  },
};

async function getFeatureConfig() {
  try {
    const response = await fetch("/api/feature-flags");

    if (!response.ok) {
      throw new Error("Config API failed");
    }

    const config = await response.json();

    localStorage.setItem("featureConfig", JSON.stringify(config));

    return config;
  } catch (error) {
    const cachedConfig = localStorage.getItem("featureConfig");

    if (cachedConfig) {
      return JSON.parse(cachedConfig);
    }

    return DEFAULT_CONFIG;
  }
}
```

Production improvements:

- Add a cache expiration policy.
- Validate configuration schema.
- Use request timeouts.
- Handle malformed cached configuration.
- Log configuration failures.
- Avoid using stale configuration beyond an acceptable TTL.

**Interview answer:**

"I would use a layered fallback strategy: remote configuration first, last-known-good cached configuration second, and safe default configuration as the final fallback. Critical application functionality should not depend on the flag service being available."

## **6. How would you implement country-based feature targeting?**

**Real-world scenario:**

An e-commerce company launches a new payment method.

Initially:

- India: Enabled.
- USA: Disabled.
- UK: Disabled.

**Remote configuration:**

```javascript
const config = {
  newPayment: {
    enabled: true,
    rolloutPercentage: 100,
    allowedCountries: ["IN"],
  },
};
```

**Implementation:**

```javascript
function evaluateFeature(flag, user) {
  if (!flag.enabled) return false;

  if (flag.allowedCountries && !flag.allowedCountries.includes(user.country)) {
    return false;
  }

  return true;
}
```

Usage:

```javascript
const user = {
  id: "user-101",
  country: "IN",
};

const enabled = evaluateFeature(config.newPayment, user);

console.log(enabled); // true
```

For more complex requirements, combine targeting conditions:

```javascript
const flag = {
  enabled: true,
  allowedCountries: ["IN", "UK"],
  allowedPlans: ["premium"],
  rolloutPercentage: 50,
};
```

The evaluator can check all targeting conditions before applying percentage rollout.

**Interview answer:**

"I would maintain targeting rules in remote configuration and evaluate them against a user context containing country, subscription, and other relevant attributes. I would ensure the backend independently validates region-specific business restrictions."

## **7. How would you prevent race conditions when refreshing remote configuration?**

**Real-world scenario:**

Two configuration requests are triggered:

- Request A starts first but takes 2 seconds.
- Request B starts second but takes 200 milliseconds.

Request B returns first, followed by request A.

Without protection, the older configuration could overwrite the latest one.

[Why You Want React Query](https://images.openai.com/static-rsc-4/NCaBqhLl3tTEsSilyVfWVDixRT553qInT8ENruAayo6-jpvFlx6Tz02UNI6dNxHLmqCJtZKO3m7ArqVr8HxxoV48NFJA5zTPw_C4mqT4bB8t0DYoj4_4RmNgZFJS44ygkb0LR5bIVIQXWAEJrpe98befBpf1qtBx-AOZ2r3C0fo?purpose=inline)

[tkdodo.eu](https://tkdodo.eu/blog/why-you-want-react-query?utm_source=chatgpt.com)

**Solution 1: AbortController**

```javascript
import { useEffect, useState } from "react";

function useRemoteConfig() {
  const [config, setConfig] = useState(null);

  useEffect(() => {
    const controller = new AbortController();

    async function loadConfig() {
      try {
        const response = await fetch("/api/feature-flags", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Request failed");
        }

        const data = await response.json();

        setConfig(data);
      } catch (error) {
        if (error.name !== "AbortError") {
          console.error(error);
        }
      }
    }

    loadConfig();

    return () => controller.abort();
  }, []);

  return config;
}
```

**Solution 2: Request ID**

For manually triggered refreshes:

```javascript
function useRemoteConfig() {
  const [config, setConfig] = useState(null);
  const requestId = React.useRef(0);

  const refresh = async () => {
    const currentRequest = ++requestId.current;

    const response = await fetch("/api/feature-flags");

    const data = await response.json();

    if (currentRequest === requestId.current) {
      setConfig(data);
    }
  };

  return { config, refresh };
}
```

**Interview answer:**

"I would use AbortController to cancel obsolete requests where possible. For refresh operations that cannot be cancelled, I would maintain a monotonically increasing request ID and only allow the latest request to update application state."

## **8. How would you implement feature flags across multiple micro-frontends?**

**Real-world scenario:**

A banking application has three independently deployed React applications:

- Account Dashboard
- Payments
- Transactions

All applications need to use the same feature flag configuration.

**Central Feature Flag Service**

Shared remote configuration and evaluation rules

**Dashboard**

**Payments**

**Transactions**

**Solution: Shared SDK**

Create a reusable package:

```plaintext
@company/feature-flags
    |
    |-- FeatureFlagProvider
    |-- useFeatureFlag
    |-- evaluateFlag
    |-- hashUser
    |-- refreshConfig
    |-- cacheManager
```

Each micro-frontend installs the shared package:

```bash
npm install @company/feature-flags
```

Usage:

```javascript
import { FeatureFlagProvider, useFeatureFlag } from "@company/feature-flags";

function Payments() {
  const enabled = useFeatureFlag("newPayment");

  return enabled ? <NewPayment /> : <OldPayment />;
}
```

**Important architectural considerations:**

- Use a common configuration schema.
- Ensure consistent hashing across applications.
- Share configuration version information.
- Use a common user identity.
- Define configuration refresh and cache policies.
- Avoid conflicting SDK versions.
- Consider Module Federation shared dependencies.

**Interview answer:**

"I would create a shared feature flag SDK consumed by all micro-frontends. The SDK would handle remote configuration, caching, targeting, and evaluation consistently, while each micro-frontend would independently render its feature UI."

## **9. How would you test feature flags using Jest and React Testing Library?**

**Real-world scenario:**

A checkout component supports two implementations:

- Old checkout.
- New checkout.

We need to verify that both implementations render correctly based on feature configuration.

**Component:**

```javascript
function Checkout({ enabled }) {
  return enabled ? <div>New Checkout</div> : <div>Old Checkout</div>;
}
```

**Test cases:**

```javascript
import { render, screen } from "@testing-library/react";

import "@testing-library/jest-dom";

import Checkout from "./Checkout";

describe("Checkout Feature Flag", () => {
  test("renders old checkout when disabled", () => {
    render(<Checkout enabled={false} />);

    expect(screen.getByText("Old Checkout")).toBeInTheDocument();
  });

  test("renders new checkout when enabled", () => {
    render(<Checkout enabled={true} />);

    expect(screen.getByText("New Checkout")).toBeInTheDocument();
  });
});
```

**Test rollout logic:**

```javascript
describe("Feature rollout", () => {
  test("enables feature for bucket below percentage", () => {
    expect(isFeatureEnabled("user-1", "flag-a", 100)).toBe(true);
  });

  test("disables feature at zero percentage", () => {
    expect(isFeatureEnabled("user-1", "flag-a", 0)).toBe(false);
  });

  test("maintains stable user assignment", () => {
    const first = hashUser("user-1", "flag-a");

    const second = hashUser("user-1", "flag-a");

    expect(first).toBe(second);
  });
});
```

Additional scenarios to test:

| Scenario         | Expected result        |
| ---------------- | ---------------------- |
| API success      | Remote config loaded   |
| API failure      | Fallback config used   |
| Flag disabled    | Old component rendered |
| Flag enabled     | New component rendered |
| User allowlisted | Feature enabled        |
| User denylisted  | Feature disabled       |
| Zero rollout     | Nobody included        |
| 100% rollout     | Everyone included      |
| Config refresh   | UI updates correctly   |

**Interview answer:**

"I would separate feature evaluation from UI rendering. I would unit-test the evaluation logic and use React Testing Library to test both enabled and disabled UI states. I would also test API failure, caching, and configuration refresh scenarios."

## **10. How would you implement A/B testing using feature flags?**

**Real-world scenario:**

An e-commerce company wants to compare two checkout experiences.

- Group A: Existing checkout.
- Group B: New checkout.

The goal is to measure checkout conversion.

**Remote configuration:**

```javascript
const config = {
  checkoutExperiment: {
    enabled: true,
    variants: {
      control: 50,
      treatment: 50,
    },
  },
};
```

**Implementation:**

```javascript
function getExperimentVariant(userId) {
  const bucket = hashUser(userId, "checkoutExperiment");

  return bucket < 50 ? "control" : "treatment";
}
```

**React component:**

```javascript
function CheckoutExperiment({ userId }) {
  const variant = getExperimentVariant(userId);

  return variant === "treatment" ? <NewCheckout /> : <OldCheckout />;
}
```

**Track experiment events:**

```javascript
function trackExperiment(userId, variant) {
  analytics.track("checkout_viewed", {
    userId,
    experiment: "checkoutExperiment",
    variant,
  });
}

function trackConversion(userId, variant) {
  analytics.track("checkout_completed", {
    userId,
    experiment: "checkoutExperiment",
    variant,
  });
}
```

**A/B testing workflow:**

**Eligible users**

**Group A**

# **50%**

Control

Old checkout

**Group B**

# **50%**

Treatment

New checkout

**Measure conversion and compare results**

**Important A/B testing considerations:**

- Assign users consistently to experiment groups.
- Avoid counting the same user multiple times.
- Track exposure events and conversion events separately.
- Define experiment start and end dates.
- Ensure variants differ only in the intended experience.
- Use appropriate statistical analysis before declaring a winner.

**Interview answer:**

"I would use feature flags to assign users deterministically to control and treatment groups. I would track exposure and conversion events, then analyze the results to determine whether the new experience improves the target business metric."

# **11. Quick senior-level revision**

| Question           | Key concept                       |
| ------------------ | --------------------------------- |
| Prevent re-renders | `useSyncExternalStore`, selectors |
| Custom hook        | `useFeatureFlag`                  |
| Gradual rollout    | Deterministic hashing             |
| Stable assignment  | User ID + flag key                |
| API failure        | Cache + fallback                  |
| Country targeting  | User context + rules              |
| Race conditions    | AbortController + request ID      |
| Micro-frontends    | Shared SDK                        |
| Testing            | Jest + RTL                        |
| A/B testing        | Control + treatment + analytics   |

## **12. Additional coding challenges for interview practice**

These are good follow-up problems for a senior React developer round:

1. Build a feature flag SDK without using Context API.
2. Implement a feature flag hook that updates when remote configuration changes.
3. Implement a rollout algorithm that guarantees stable user assignment.
4. Build a feature flag dashboard with live configuration updates.
5. Implement feature flag evaluation with AND/OR targeting rules.
6. Build a feature flag system supporting multiple environments (Development, QA, Production).
7. Implement configuration versioning and rollback.
8. Build a feature flag system with localStorage caching and TTL.
9. Implement an experiment assignment system supporting three variants.
10. Build a feature flag system that works across browser tabs.

**My recommendation for interview preparation:** Focus especially on challenges 2, 3, 5, 7 and 8. They combine React hooks, JavaScript fundamentals, asynchronous programming, and system design.

# **10 Advanced React Feature Flag Coding Challenges – Senior Developer**

Let's approach these as a real-world feature flag SDK rather than ten disconnected snippets.

We'll use **React + JavaScript + a centralized external store**, without Context API.

The implementation will cover:

- Remote configuration and REST API integration.
- Custom hooks using `useSyncExternalStore`.
- Stable percentage rollout.
- Live dashboard updates.
- AND/OR targeting rules.
- Development, QA and Production environments.
- Configuration versioning and rollback.
- localStorage caching with TTL.
- Three-variant A/B/C experiments.
- Cross-tab synchronization.

## **1. Overall architecture**

**Remote Feature Flag API**

Configuration · Versions · Environments · Rollout rules

**Feature Flag SDK (JavaScript)**

External store · Evaluation engine · Cache · Event subscriptions

**React Hooks**

useFeatureFlag

useExperiment

**Admin Dashboard**

Toggle · Rollout · Publish · Rollback

**React Application Components**

Old UI / New UI / Experiment variants

### **Suggested project structure**

```plaintext
src/
├── feature-flags/
│   ├── sdk/
│   │   ├── FeatureFlagClient.js
│   │   ├── evaluator.js
│   │   ├── hash.js
│   │   ├── cache.js
│   │   ├── experiments.js
│   │   └── storageSync.js
│   ├── hooks/
│   │   ├── useFeatureFlag.js
│   │   └── useExperiment.js
│   ├── dashboard/
│   │   └── FeatureFlagDashboard.jsx
│   └── config/
│       └── defaultConfig.js
├── components/
└── App.jsx
```

# **Challenge 1. Build a Feature Flag SDK without Context API**

**Scenario:** Your organization has multiple React applications. You want one reusable SDK that works without wrapping the application in a Context Provider.

### **Solution: External store pattern**

Create `FeatureFlagClient.js`.

```javascript
class FeatureFlagClient {
  constructor(initialConfig = {}) {
    this.config = initialConfig;
    this.listeners = new Map();
  }

  subscribe(flagName, callback) {
    if (!this.listeners.has(flagName)) {
      this.listeners.set(flagName, new Set());
    }

    const subscribers = this.listeners.get(flagName);
    subscribers.add(callback);

    return () => {
      subscribers.delete(callback);

      if (subscribers.size === 0) {
        this.listeners.delete(flagName);
      }
    };
  }

  isEnabled(flagName, user) {
    return evaluateFlag(flagName, user, this.config);
  }

  updateConfig(newConfig) {
    const previous = this.config;
    this.config = newConfig;

    const names = new Set([
      ...Object.keys(previous.flags || {}),
      ...Object.keys(newConfig.flags || {}),
    ]);

    names.forEach((name) => {
      const oldFlag = previous.flags?.[name];
      const newFlag = newConfig.flags?.[name];

      if (JSON.stringify(oldFlag) !== JSON.stringify(newFlag)) {
        this.listeners.get(name)?.forEach((callback) => callback());
      }
    });
  }

  getSnapshot(flagName, user) {
    return this.isEnabled(flagName, user);
  }
}

const featureFlagClient = new FeatureFlagClient();

export default featureFlagClient;
```

Here, the SDK owns the configuration and subscribers.

There is no Context API and no need to wrap the React application.

# **Challenge 2. Implement a custom hook that updates when remote configuration changes**

**Scenario:** The admin changes `newDashboard` from disabled to enabled. All components using that flag should update automatically.

Use React's `useSyncExternalStore`.

Create `useFeatureFlag.js`.

```javascript
import { useSyncExternalStore } from "react";
import featureFlagClient from "../sdk/FeatureFlagClient";

export function useFeatureFlag(flagName, user) {
  const subscribe = (callback) =>
    featureFlagClient.subscribe(flagName, callback);

  const getSnapshot = () => featureFlagClient.getSnapshot(flagName, user);

  const getServerSnapshot = () => false;

  return useSyncExternalStore(subscribe, getSnapshot, getServerSnapshot);
}
```

Usage:

```javascript
function Dashboard({ user }) {
  const enabled = useFeatureFlag("newDashboard", user);

  return enabled ? <NewDashboard /> : <OldDashboard />;
}
```

**Why **`useSyncExternalStore`**?**

- Supports subscriptions to external state.
- Handles React concurrent rendering safely.
- Avoids unnecessary updates when the snapshot hasn't changed.
- Automatically unsubscribes when a component unmounts.

Important: The snapshot must be immutable or primitive and return a stable value when nothing relevant changes.

# **Challenge 3. Implement stable percentage rollout**

**Scenario:** Release a new feature to 10% of users, then 50%, then 100%.

We must ensure users already included in the 10% rollout remain included when the percentage increases.

### **Solution: Deterministic hashing**

Create `hash.js`.

```javascript
export function hashUser(userId, flagName) {
  const input = `${userId}:${flagName}`;

  let hash = 2166136261;

  for (let i = 0; i < input.length; i++) {
    hash ^= input.charCodeAt(i);

    hash = Math.imul(hash, 16777619);
  }

  return (hash >>> 0) % 100;
}

export function isInRollout(userId, flagName, percentage) {
  const bucket = hashUser(userId, flagName);

  return bucket < percentage;
}
```

Example:

```javascript
const userId = "user-101";

console.log(isInRollout(userId, "newDashboard", 10));

console.log(isInRollout(userId, "newDashboard", 50));

console.log(isInRollout(userId, "newDashboard", 100));
```

The hash always produces the same bucket for the same user and flag.

| Rollout | Included buckets |
| ------- | ---------------- |
| 10%     | 0–9              |
| 50%     | 0–49             |
| 100%    | 0–99             |

**Senior-level consideration:** If you need consistent assignment across different languages, define the exact hash algorithm, character encoding, and input normalization as part of the SDK contract.

# **Challenge 4. Build a feature flag dashboard with live configuration updates**

**Scenario:** Product managers want to change feature rollout percentages without deploying the React application.

Dashboard requirements:

- Enable/disable flags.
- Change rollout percentage.
- Publish configuration.
- Immediately notify subscribed components.

Create `FeatureFlagDashboard.jsx`.

```javascript
import React, { useState } from "react";
import featureFlagClient from "../sdk/FeatureFlagClient";

export default function FeatureFlagDashboard() {
  const [flags, setFlags] = useState(featureFlagClient.config.flags || {});

  const [saving, setSaving] = useState(false);

  function updateFlag(name, changes) {
    setFlags((previous) => ({
      ...previous,
      [name]: {
        ...previous[name],
        ...changes,
      },
    }));
  }

  async function publish() {
    setSaving(true);

    try {
      const response = await fetch("/api/feature-flags", {
        method: "PUT",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ flags }),
      });

      if (!response.ok) {
        throw new Error("Publish failed");
      }

      const config = await response.json();

      featureFlagClient.updateConfig(config);

      alert("Configuration published!");
    } catch (error) {
      alert(error.message);
    } finally {
      setSaving(false);
    }
  }

  return (
    <div>
      <h2>Feature Flag Dashboard</h2>

      {Object.entries(flags).map(([name, flag]) => (
        <div key={name}>
          <h3>{name}</h3>

          <label>
            <input
              type="checkbox"
              checked={flag.enabled}
              onChange={(e) =>
                updateFlag(name, {
                  enabled: e.target.checked,
                })
              }
            />
            Enabled
          </label>

          <p>Rollout: {flag.rolloutPercentage}%</p>

          <input
            type="range"
            min="0"
            max="100"
            value={flag.rolloutPercentage}
            onChange={(e) =>
              updateFlag(name, {
                rolloutPercentage: Number(e.target.value),
              })
            }
          />
        </div>
      ))}

      <button onClick={publish} disabled={saving}>
        {saving ? "Publishing..." : "Publish"}
      </button>
    </div>
  );
}
```

**Important architecture distinction:**

The dashboard is an administrative interface. The application SDK is the evaluation engine.

In production, the dashboard should publish to an authorized backend API, which persists a new configuration version and distributes updates through polling, Server-Sent Events, or WebSockets.

# **Challenge 5. Implement feature flag evaluation with AND/OR targeting rules**

**Scenario:** A banking company wants to enable a new dashboard only when:

- Country is India AND subscription is Premium.
- OR the user belongs to a specific allowlist.

### **Remote configuration**

```javascript
const config = {
  flags: {
    newDashboard: {
      enabled: true,
      rolloutPercentage: 100,

      rules: {
        operator: "OR",
        conditions: [
          {
            operator: "AND",
            conditions: [
              {
                attribute: "country",
                operator: "equals",
                value: "IN",
              },
              {
                attribute: "plan",
                operator: "equals",
                value: "premium",
              },
            ],
          },
          {
            attribute: "userId",
            operator: "in",
            value: ["user-101", "user-102"],
          },
        ],
      },
    },
  },
};
```

### **Evaluator implementation**

Create `evaluator.js`.

```javascript
function evaluateCondition(condition, user) {
  const actual = user[condition.attribute];
  const expected = condition.value;

  switch (condition.operator) {
    case "equals":
      return actual === expected;

    case "notEquals":
      return actual !== expected;

    case "in":
      return Array.isArray(expected) && expected.includes(actual);

    case "greaterThan":
      return typeof actual === "number" && actual > expected;

    case "lessThan":
      return typeof actual === "number" && actual < expected;

    default:
      return false;
  }
}

export function evaluateRules(rules, user) {
  if (!rules) return true;

  const results = rules.conditions.map((condition) => {
    if (condition.conditions) {
      return evaluateRules(condition, user);
    }

    return evaluateCondition(condition, user);
  });

  if (rules.operator === "AND") {
    return results.every(Boolean);
  }

  if (rules.operator === "OR") {
    return results.some(Boolean);
  }

  return false;
}

export function evaluateFlag(flagName, user, config) {
  const flag = config.flags?.[flagName];

  if (!flag || !flag.enabled) return false;

  if (flag.denyUsers?.includes(user.userId)) {
    return false;
  }

  if (flag.allowUsers?.includes(user.userId)) {
    return true;
  }

  if (!evaluateRules(flag.rules, user)) {
    return false;
  }

  return isInRollout(user.userId, flagName, flag.rolloutPercentage);
}
```

**Evaluation order:**

1. Check whether the flag exists.
2. Check the master enabled switch.
3. Apply denylist.
4. Apply explicit allowlist.
5. Evaluate targeting rules.
6. Apply percentage rollout.

This example uses allowlist as an explicit override of targeting rules. That policy should be documented and consistent across SDKs.

**Interview answer:**

"I would implement a generic rule engine supporting nested AND/OR conditions. Instead of hardcoding country or subscription checks inside React components, I would evaluate rules against a user context in the SDK."

# **Challenge 6. Support multiple environments**

**Scenario:** A feature should be enabled in Development, tested in QA, and gradually released in Production.

### **Configuration**

```javascript
const configurations = {
  development: {
    flags: {
      newDashboard: {
        enabled: true,
        rolloutPercentage: 100,
      },
    },
  },

  qa: {
    flags: {
      newDashboard: {
        enabled: true,
        rolloutPercentage: 50,
      },
    },
  },

  production: {
    flags: {
      newDashboard: {
        enabled: true,
        rolloutPercentage: 10,
      },
    },
  },
};
```

### **SDK implementation**

```javascript
class FeatureFlagClient {
  constructor(environment) {
    this.environment = environment;
    this.config = { flags: {} };
  }

  async initialize() {
    const response = await fetch(`/api/feature-flags/${this.environment}`);

    if (!response.ok) {
      throw new Error("Config loading failed");
    }

    this.config = await response.json();
  }

  getEnvironment() {
    return this.environment;
  }
}
```

Usage:

```javascript
const client = new FeatureFlagClient(
  import.meta.env.VITE_APP_ENV || "development",
);

await client.initialize();
```

Environment variables:

```plaintext
Development: VITE_APP_ENV=development
QA:          VITE_APP_ENV=qa
Production:  VITE_APP_ENV=production
```

**Senior-level considerations:**

- Keep configurations isolated by environment.
- Never allow a development SDK to modify production configuration.
- Use separate backend credentials and authorization.
- Never expose administrative credentials in frontend environment variables.

# **Challenge 7. Implement configuration versioning and rollback**

**Scenario:** A product manager increases rollout from 10% to 100%, but the new feature causes application errors.

They need to restore the previous configuration.

### **Versioned configuration**

```javascript
const versions = [
  {
    version: 1,
    flags: {
      newDashboard: {
        enabled: true,
        rolloutPercentage: 10,
      },
    },
  },
  {
    version: 2,
    flags: {
      newDashboard: {
        enabled: true,
        rolloutPercentage: 50,
      },
    },
  },
  {
    version: 3,
    flags: {
      newDashboard: {
        enabled: true,
        rolloutPercentage: 100,
      },
    },
  },
];
```

### **Version manager**

```javascript
class ConfigVersionManager {
  constructor(initialConfig) {
    this.versions = [initialConfig];
    this.activeVersion = initialConfig.version;
  }

  publish(config) {
    const nextVersion = Math.max(...this.versions.map((v) => v.version)) + 1;

    const newConfig = {
      ...config,
      version: nextVersion,
    };

    this.versions.push(newConfig);
    this.activeVersion = nextVersion;

    return newConfig;
  }

  rollback(version) {
    const previous = this.versions.find((item) => item.version === version);

    if (!previous) {
      throw new Error("Version not found");
    }

    const rollbackConfig = this.publish({
      flags: structuredClone(previous.flags),
    });

    return rollbackConfig;
  }

  getActiveConfig() {
    return this.versions.find((item) => item.version === this.activeVersion);
  }
}
```

Usage:

```javascript
const manager = new ConfigVersionManager({
  version: 1,
  flags: {},
});

manager.publish({
  flags: {
    newDashboard: {
      enabled: true,
      rolloutPercentage: 100,
    },
  },
});

// Restore version 1.
// This publishes a new version containing
// the configuration from version 1.

const restored = manager.rollback(1);

console.log(restored.version);
```

**Important:** Rollback should create a new immutable version rather than deleting or rewriting history.

In production, version history belongs on the backend database, not just in browser memory.

# **Challenge 8. Implement localStorage caching with TTL**

**Scenario:** Every time a user opens the application, the SDK requests feature configuration from the server.

This creates unnecessary API requests.

We want to:

1. Cache the configuration.
2. Set an expiration time.
3. Use cached configuration while valid.
4. Fetch fresh configuration after expiration.
5. Fall back to defaults if both remote and cache fail.

### **Cache implementation**

Create `cache.js`.

```javascript
const CACHE_KEY = "feature_flags_config";

const DEFAULT_TTL = 5 * 60 * 1000;

export function saveConfig(config, ttl = DEFAULT_TTL) {
  const cacheData = {
    config,
    expiresAt: Date.now() + ttl,
  };

  localStorage.setItem(CACHE_KEY, JSON.stringify(cacheData));
}

export function getCachedConfig() {
  try {
    const cached = localStorage.getItem(CACHE_KEY);

    if (!cached) return null;

    const data = JSON.parse(cached);

    if (Date.now() > data.expiresAt) {
      localStorage.removeItem(CACHE_KEY);
      return null;
    }

    return data.config;
  } catch (error) {
    localStorage.removeItem(CACHE_KEY);
    return null;
  }
}

export function clearConfigCache() {
  localStorage.removeItem(CACHE_KEY);
}
```

### **Integrate with remote API**

```javascript
import { saveConfig, getCachedConfig } from "./cache";

const DEFAULT_CONFIG = {
  version: 0,
  flags: {
    newDashboard: {
      enabled: false,
      rolloutPercentage: 0,
    },
  },
};

async function loadFeatureConfig() {
  try {
    const response = await fetch("/api/feature-flags");

    if (!response.ok) {
      throw new Error("Remote API failed");
    }

    const config = await response.json();

    saveConfig(config);

    return config;
  } catch (error) {
    const cached = getCachedConfig();

    return cached || DEFAULT_CONFIG;
  }
}
```

**Configuration loading flow**

Application starts

Check localStorage cache

**Valid cache**

Use cached config and optionally refresh in background.

**Expired / missing**

Fetch remote configuration.

If remote request fails, use valid cache or safe defaults

**Senior-level considerations:**

- Validate the configuration schema before accepting it.
- Use a TTL appropriate for the application.
- Consider stale-while-revalidate.
- Handle storage quota and access errors.
- Use environment-specific cache keys.
- Never store secrets or authorization decisions in client-side cache.

# **Challenge 9. Implement an experiment assignment system supporting three variants**

**Scenario:** An e-commerce company wants to test three checkout experiences.

| Variant                 | Traffic allocation |
| ----------------------- | ------------------ |
| A – Existing checkout   | 40%                |
| B – New checkout        | 30%                |
| C – Simplified checkout | 30%                |

We need stable user assignments.

### **Experiment configuration**

```javascript
const experiment = {
  key: "checkoutExperiment",
  enabled: true,

  variants: [
    {
      name: "A",
      weight: 40,
    },
    {
      name: "B",
      weight: 30,
    },
    {
      name: "C",
      weight: 30,
    },
  ],
};
```

### **Assignment algorithm**

Create `experiments.js`.

```javascript
import { hashUser } from "./hash";

export function getExperimentVariant(userId, experiment) {
  if (!experiment.enabled) {
    return null;
  }

  const variants = experiment.variants;

  // Validate weights.
  if (
    !Array.isArray(variants) ||
    variants.length === 0 ||
    variants.some((v) => !Number.isFinite(v.weight) || v.weight < 0)
  ) {
    throw new Error("Invalid experiment weights");
  }

  const totalWeight = variants.reduce(
    (sum, variant) => sum + variant.weight,
    0,
  );

  if (totalWeight !== 100) {
    throw new Error("Weights must total 100");
  }

  const bucket = hashUser(userId, experiment.key);

  let cumulativeWeight = 0;

  for (const variant of variants) {
    cumulativeWeight += variant.weight;

    if (bucket < cumulativeWeight) {
      return variant.name;
    }
  }

  return null;
}
```

### **React integration**

```javascript
function CheckoutExperiment({ userId }) {
  const variant = getExperimentVariant(userId, experiment);

  switch (variant) {
    case "A":
      return <CheckoutA />;

    case "B":
      return <CheckoutB />;

    case "C":
      return <CheckoutC />;

    default:
      return <OldCheckout />;
  }
}
```

### **Expected assignment**

A

B

C

**Important interview discussion:**

Why not use `Math.random()`?

Because a user might see Variant A initially and Variant C after refreshing the page.

Deterministic assignment prevents this problem.

For production A/B testing, also consider:

- Persisting assignment across experiment configuration changes.
- Recording an exposure event once per user/experiment.
- Avoiding overlapping experiments that affect the same user experience.
- Statistical significance and sample size.
- Excluding ineligible users before assignment.

# **Challenge 10. Build a feature flag system that works across browser tabs**

**Scenario:**

A user opens the application in two browser tabs.

- Tab 1: Admin updates `newDashboard` to enabled.
- Tab 2: Should receive the latest configuration without refreshing.

### **Solution: BroadcastChannel API**

The BroadcastChannel API allows same-origin browser tabs to communicate.

Create `storageSync.js`.

```javascript
const CHANNEL_NAME = "feature-flags";

export function createTabSync(onConfigUpdate) {
  if (typeof BroadcastChannel === "undefined") {
    return () => {};
  }

  const channel = new BroadcastChannel(CHANNEL_NAME);

  channel.onmessage = (event) => {
    if (event.data?.type === "CONFIG_UPDATED") {
      onConfigUpdate(event.data.config);
    }
  };

  return () => channel.close();
}

export function broadcastConfig(config) {
  if (typeof BroadcastChannel === "undefined") {
    return;
  }

  const channel = new BroadcastChannel(CHANNEL_NAME);

  channel.postMessage({
    type: "CONFIG_UPDATED",
    config,
  });

  channel.close();
}
```

### **Integrate into SDK**

When one tab receives new remote configuration:

```javascript
featureFlagClient.updateConfig(newConfig);

broadcastConfig(newConfig);
```

Other tabs listen:

```javascript
import { useEffect } from "react";
import { createTabSync } from "./storageSync";

function FeatureFlagSync() {
  useEffect(() => {
    const unsubscribe = createTabSync((config) => {
      featureFlagClient.updateConfig(config);
    });

    return unsubscribe;
  }, []);

  return null;
}
```

Render this component once near the application root.

### **Alternative: localStorage storage event**

If BroadcastChannel is unavailable, use the browser's `storage` event:

```javascript
export function listenForStorageUpdates(onUpdate) {
  function handleStorage(event) {
    if (event.key !== "feature_flags_config") {
      return;
    }

    if (!event.newValue) return;

    try {
      const data = JSON.parse(event.newValue);

      onUpdate(data.config);
    } catch {
      // Ignore malformed storage data.
    }
  }

  window.addEventListener("storage", handleStorage);

  return () => {
    window.removeEventListener("storage", handleStorage);
  };
}
```

**Important:** The `storage` event fires in other tabs, not the tab that performed the write.

For production, include configuration version numbers and reject older updates so delayed messages cannot overwrite newer configurations.

# **12. How all 10 challenges fit together**

The following is the recommended execution flow when combining the modules into one SDK.

\#chatgpt-mermaid-\_r_kv\_{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;fill:rgb(13, 13, 13);}@keyframes edge-animation-frame{from{stroke-dashoffset:0;}}@keyframes dash{to{stroke-dashoffset:0;}}#chatgpt-mermaid-\_r_kv\_ .edge-animation-slow{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 50s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_kv\_ .edge-animation-fast{stroke-dasharray:9,5!important;stroke-dashoffset:900;animation:dash 20s linear infinite;stroke-linecap:round;}#chatgpt-mermaid-\_r_kv\_ .error-icon{fill:rgb(243, 243, 243);}#chatgpt-mermaid-\_r_kv\_ .error-text{fill:rgb(13, 13, 13);stroke:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kv\_ .edge-thickness-normal{stroke-width:1px;}#chatgpt-mermaid-\_r_kv\_ .edge-thickness-thick{stroke-width:3.5px;}#chatgpt-mermaid-\_r_kv\_ .edge-pattern-solid{stroke-dasharray:0;}#chatgpt-mermaid-\_r_kv\_ .edge-thickness-invisible{stroke-width:0;fill:none;}#chatgpt-mermaid-\_r_kv\_ .edge-pattern-dashed{stroke-dasharray:3;}#chatgpt-mermaid-\_r_kv\_ .edge-pattern-dotted{stroke-dasharray:2;}#chatgpt-mermaid-\_r_kv\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kv\_ .marker.cross{stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kv\_ svg{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:16px;}#chatgpt-mermaid-\_r_kv\_ p{margin:0;}#chatgpt-mermaid-\_r_kv\_ .label{font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kv\_ .cluster-label text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kv\_ .cluster-label span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kv\_ .cluster-label span p{background-color:transparent;}#chatgpt-mermaid-\_r_kv\_ .label text,#chatgpt-mermaid-\_r_kv\_ span{fill:rgb(13, 13, 13);color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kv\_ .node rect,#chatgpt-mermaid-\_r_kv\_ .node circle,#chatgpt-mermaid-\_r_kv\_ .node ellipse,#chatgpt-mermaid-\_r_kv\_ .node polygon,#chatgpt-mermaid-\_r_kv\_ .node path{fill:rgb(222, 234, 251);stroke:rgb(83, 154, 248);stroke-width:1px;}#chatgpt-mermaid-\_r_kv\_ .rough-node .label text,#chatgpt-mermaid-\_r_kv\_ .node .label text,#chatgpt-mermaid-\_r_kv\_ .image-shape .label,#chatgpt-mermaid-\_r_kv\_ .icon-shape .label{text-anchor:middle;}#chatgpt-mermaid-\_r_kv\_ .node .katex path{fill:#000;stroke:#000;stroke-width:1px;}#chatgpt-mermaid-\_r_kv\_ .rough-node .label,#chatgpt-mermaid-\_r_kv\_ .node .label,#chatgpt-mermaid-\_r_kv\_ .image-shape .label,#chatgpt-mermaid-\_r_kv\_ .icon-shape .label{text-align:center;}#chatgpt-mermaid-\_r_kv\_ .node.clickable{cursor:pointer;}#chatgpt-mermaid-\_r_kv\_ .root .anchor path{fill:rgb(143, 143, 143)!important;stroke-width:0;stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kv\_ .arrowheadPath{fill:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kv\_ .edgePath .path{stroke:rgb(143, 143, 143);stroke-width:1px;}#chatgpt-mermaid-\_r_kv\_ .flowchart-link{stroke:rgb(143, 143, 143);fill:none;}#chatgpt-mermaid-\_r_kv\_ .edgeLabel{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_kv\_ .edgeLabel p{background-color:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_kv\_ .edgeLabel rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_kv\_ .labelBkg{background-color:rgba(252, 252, 252, 0.5);}#chatgpt-mermaid-\_r_kv\_ .cluster rect{fill:rgb(243, 243, 243);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_kv\_ .cluster text{fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kv\_ .cluster span{color:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kv\_ div.mermaidTooltip{position:absolute;text-align:center;max-width:200px;padding:2px;font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";font-size:12px;background:rgb(243, 243, 243);border:1px solid rgba(0, 0, 0, 0.1);border-radius:2px;pointer-events:none;z-index:100;}#chatgpt-mermaid-\_r_kv\_ .flowchartTitleText{text-anchor:middle;font-size:18px;fill:rgb(13, 13, 13);}#chatgpt-mermaid-\_r_kv\_ rect.text{fill:none;stroke-width:0;}#chatgpt-mermaid-\_r_kv\_ .icon-shape,#chatgpt-mermaid-\_r_kv\_ .image-shape{background-color:rgb(252, 252, 252);text-align:center;}#chatgpt-mermaid-\_r_kv\_ .icon-shape p,#chatgpt-mermaid-\_r_kv\_ .image-shape p{background-color:rgb(252, 252, 252);padding:2px;}#chatgpt-mermaid-\_r_kv\_ .icon-shape .label rect,#chatgpt-mermaid-\_r_kv\_ .image-shape .label rect{opacity:0.5;background-color:rgb(252, 252, 252);fill:rgb(252, 252, 252);}#chatgpt-mermaid-\_r_kv\_ .label-icon{display:inline-block;height:1em;overflow:visible;vertical-align:-0.125em;}#chatgpt-mermaid-\_r_kv\_ .node .label-icon path{fill:currentColor;stroke:revert;stroke-width:revert;}#chatgpt-mermaid-\_r_kv\_ .node .neo-node{stroke:rgb(83, 154, 248);}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].node rect,#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].cluster rect,#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].node polygon{stroke:url(#chatgpt-mermaid-\_r_kv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].swimlane.cluster rect{filter:none;}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].node path{stroke:url(#chatgpt-mermaid-\_r_kv\_-gradient);stroke-width:1px;}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].node .outer-path{filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].node .neo-line path{stroke:rgb(83, 154, 248);filter:none;}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].node circle{stroke:url(#chatgpt-mermaid-\_r_kv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].node circle .state-start{fill:#000000;}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].icon-shape .icon{fill:url(#chatgpt-mermaid-\_r_kv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kv\_ [data-look="neo"].icon-shape .icon-neo path{stroke:url(#chatgpt-mermaid-\_r_kv\_-gradient);filter:drop-shadow( 1px 2px 2px rgba(185,185,185,1));}#chatgpt-mermaid-\_r_kv\_ .node text{font-size:14px;font-weight:600;letter-spacing:normal;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_kv\_ .edgeLabels text{font-size:13px;font-weight:600;letter-spacing:-0.08px;fill:rgb(0, 79, 153);}#chatgpt-mermaid-\_r_kv\_ .node tspan[font-weight="normal"],#chatgpt-mermaid-\_r_kv\_ .edgeLabels tspan[font-weight="normal"]{font-weight:600;}#chatgpt-mermaid-\_r_kv\_ .edgeLabel .label rect{opacity:1;rx:13px;ry:13px;fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-width:1px;}#chatgpt-mermaid-\_r_kv\_ .node rect,#chatgpt-mermaid-\_r_kv\_ .node circle,#chatgpt-mermaid-\_r_kv\_ .node ellipse,#chatgpt-mermaid-\_r_kv\_ .node polygon,#chatgpt-mermaid-\_r_kv\_ .node path{fill:rgb(229, 243, 255);stroke:rgba(0, 0, 0, 0.1);stroke-width:1px;}#chatgpt-mermaid-\_r_kv\_ .node rect{rx:16px;ry:16px;}#chatgpt-mermaid-\_r_kv\_ .mermaid-decision .label-container{fill:rgb(245, 250, 255);stroke:rgb(206, 219, 229);stroke-dasharray:2,2;}#chatgpt-mermaid-\_r_kv\_ .edgePaths .flowchart-link{stroke:rgb(143, 143, 143);stroke-width:1px;stroke-linecap:round;stroke-linejoin:round;}#chatgpt-mermaid-\_r_kv\_ .marker{fill:rgb(143, 143, 143);stroke:rgb(143, 143, 143);}#chatgpt-mermaid-\_r_kv\_ :root{--mermaid-font-family:-apple-system-body,ui-sans-serif,-apple-system,system-ui,"Segoe UI",Helvetica,"Apple Color Emoji",Arial,sans-serif,"Segoe UI Emoji","Segoe UI Symbol";}Application startsInitialize Feature Flag SDKLoad environmentconfigurationValid cached config?Load cached configFetch remote configValidate and cache configInitialize external storeEvaluate targeting rulesEvaluate rollout percentageAssign experiment variantReact custom hookRender feature UIAdmin publishes configCreate new config versionBroadcast updateYesNo

## **13. Important production improvements**

Before calling this a production-ready SDK, consider these additional requirements.

| Area               | Improvement                             |
| ------------------ | --------------------------------------- |
| SDK initialization | Prevent duplicate initialization        |
| Remote API         | Add timeout and retry strategy          |
| External store     | Notify only affected subscribers        |
| Rollout            | Use consistent hashing across platforms |
| Targeting          | Validate rules and user attributes      |
| Environment        | Separate credentials and configurations |
| Versioning         | Persist immutable versions on backend   |
| Cache              | Validate schema and TTL                 |
| Experiments        | Persist assignments and exposure events |
| Browser tabs       | Synchronize configuration versions      |
| Security           | Enforce permissions on backend          |

### **Five important traps to avoid**

1. **Do not use **`Math.random()` for stable rollout.
2. **Do not rely on React Context** if your requirement is a Context-free external SDK.
3. **Do not store admin secrets** in localStorage or frontend environment variables.
4. **Do not assume a hidden button protects an API.** Backend authorization is mandatory.
5. **Do not notify every component** when only one feature flag changes.

Also, the code snippets above are individual learning modules. Before combining them, align their configuration schemas, imports, and client interfaces. For example, the external store's `evaluateFlag()` must use the same evaluator and user identity contract as the targeting module.

## **14. Senior React interview practice – test your understanding**

Try answering these without looking at the solutions.

**Interview self-assessment**

7/7 reviewed

**1. Why would you choose useSyncExternalStore instead of Context API?**

**EXPECTED ANSWER**

It lets React subscribe directly to an external store, provides consistent snapshots during concurrent rendering, and supports fine-grained subscriptions.

Hide answer

**2. Why does deterministic hashing support gradual rollout?**

**EXPECTED ANSWER**

Each user receives a stable bucket. Increasing the threshold includes additional buckets without randomly reassigning existing users.

Hide answer

**3. What happens if two remote configuration requests finish out of order?**

**EXPECTED ANSWER**

An older response could overwrite a newer one. Use AbortController or request sequencing/version checks.

Hide answer

**4. Why should rollback create a new configuration version?**

**EXPECTED ANSWER**

It preserves immutable audit history and makes it possible to identify exactly when and why configuration changed.

Hide answer

**5. How do you prevent every component from rendering after one flag changes?**

**EXPECTED ANSWER**

Use per-flag subscriptions and primitive snapshots, notifying only subscribers whose evaluated flag value changed.

Hide answer

**6. Why is client-side feature flagging not authorization?**

**EXPECTED ANSWER**

Client code can be modified or bypassed. The backend must independently enforce access permissions.

Hide answer

**7. How do you prevent experiment assignment from changing after refresh?**

**EXPECTED ANSWER**

Use a stable user identifier and experiment key with deterministic hashing, or persist the assigned variant.

Hide answer

**My suggested implementation order:** Challenges 1 → 2 → 3 → 5 → 8 → 7 → 10 → 4 → 9 → 6.

This order builds the core evaluation engine first, then adds React integration, reliability, administration, experimentation, and deployment architecture.
