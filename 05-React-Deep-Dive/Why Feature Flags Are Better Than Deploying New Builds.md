This is a strong explanation of **Feature Flags (Feature Toggles)**, especially from a senior frontend developer and software architect perspective.

The most important concept is:

**Deployment and release are two different things.**

- **Deployment:** Making new code available in the production environment.
- **Release:** Making that functionality available to users.

Feature flags allow you to deploy code once and control when, where, and to whom the functionality is released.

# **1. Feature flag architecture**

**React application starts**

**Load remote feature configuration**

API / Feature flag service / Cached configuration

**Evaluate feature flags**

User, environment, country, percentage, subscription

ENABLED

**New Checkout**

New UI

DISABLED

**New Checkout**

Existing UI

# **2. React implementation**

Let's implement a small feature flag system rather than putting conditional checks throughout the application.

### **Step 1: Define feature flags**

```typescript
export type FeatureFlags = {
  newCheckout: boolean;
  videoPlayer: boolean;
  newDashboard: boolean;
};

export const defaultFlags: FeatureFlags = {
  newCheckout: false,
  videoPlayer: false,
  newDashboard: false,
};
```

Keep safe defaults so the application has predictable behavior if remote configuration is unavailable.

### **Step 2: Create a feature flag provider**

```typescript
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";

type FeatureFlags = {
  newCheckout: boolean;
  videoPlayer: boolean;
  newDashboard: boolean;
};

const defaultFlags: FeatureFlags = {
  newCheckout: false,
  videoPlayer: false,
  newDashboard: false,
};

type FeatureFlagContextType = {
  flags: FeatureFlags;
  loading: boolean;
};

const FeatureFlagContext =
  createContext<FeatureFlagContextType | null>(null);

export function FeatureFlagProvider({
  children,
}: {
  children: ReactNode;
}) {
  const [flags, setFlags] =
    useState<FeatureFlags>(defaultFlags);

  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const controller = new AbortController();

    async function loadFlags() {
      try {
        const response = await fetch("/api/feature-flags", {
          signal: controller.signal,
        });

        if (!response.ok) {
          throw new Error("Failed to load feature flags");
        }

        const remoteFlags = await response.json();

        setFlags({
          ...defaultFlags,
          ...remoteFlags,
        });
      } catch (error) {
        if (
          error instanceof Error &&
          error.name !== "AbortError"
        ) {
          console.error("Feature flag loading failed", error);
        }
      } finally {
        if (!controller.signal.aborted) {
          setLoading(false);
        }
      }
    }

    loadFlags();

    return () => controller.abort();
  }, []);

  return (
    <FeatureFlagContext.Provider value={{ flags, loading }}>
      {children}
    </FeatureFlagContext.Provider>
  );
}

export function useFeatureFlags() {
  const context = useContext(FeatureFlagContext);

  if (!context) {
    throw new Error(
      "useFeatureFlags must be used inside FeatureFlagProvider"
    );
  }

  return context;
}
```

### **Step 3: Create a reusable feature component**

```typescript
type FeatureProps = {
  flag: keyof FeatureFlags;
  children: ReactNode;
  fallback?: ReactNode;
};

export function Feature({ flag, children, fallback = null }: FeatureProps) {
  const { flags, loading } = useFeatureFlags();

  if (loading) {
    return null;
  }

  return flags[flag] ? children : fallback;
}
```

### **Step 4: Use flags in your application**

```typescript
function CheckoutPage() {
  return (
    <Feature
      flag="newCheckout"
      fallback={<OldCheckout />}
    >
      <NewCheckout />
    </Feature>
  );
}
```

Wrap the application once:

```typescript
function App() {
  return (
    <FeatureFlagProvider>
      <CheckoutPage />
    </FeatureFlagProvider>
  );
}
```

The backend configuration might look like:

```json
{
  "newCheckout": true,
  "videoPlayer": false,
  "newDashboard": true
}
```

This is a basic implementation. A production implementation should also validate remote configuration, handle configuration versions, support refreshes, and define what happens when the flag service is unavailable.

# **3. Real-world feature flag strategies**

**Gradual rollout**

Example rollout percentages, not live user data.

**5% of users**

Internal testers and early users

**20% of users**

Small production audience

**50% of users**

Broader validation

**100% of users**

General availability

For percentage rollout, avoid choosing random users on every page load. Use a deterministic assignment based on a stable user identifier and flag key.

```typescript
function isUserInRollout(userId: string, flagKey: string, percentage: number) {
  const input = `${userId}:${flagKey}`;

  let hash = 0;

  for (let i = 0; i < input.length; i++) {
    hash = (hash * 31 + input.charCodeAt(i)) >>> 0;
  }

  return hash % 100 < percentage;
}
```

This ensures the same user consistently receives the same rollout assignment for that flag.

For production experimentation, use a well-defined hashing algorithm, stable bucketing rules, and experiment assignment tracking.

# **4. Advanced targeting**

A feature flag doesn't have to be a simple boolean.

For example:

```typescript
type FlagRule = {
  enabled: boolean;
  percentage: number;
  allowedCountries?: string[];
  allowedPlans?: string[];
  allowedUserIds?: string[];
};

const newCheckoutRule: FlagRule = {
  enabled: true,
  percentage: 20,
  allowedCountries: ["IN"],
  allowedPlans: ["premium"],
};
```

A targeting engine can evaluate:

1. Is the feature enabled in this environment?
2. Is the user explicitly allowed or denied?
3. Does the user's country match?
4. Does their subscription plan match?
5. Are they included in the rollout percentage?

Define precedence explicitly. For example, an explicit deny should override a percentage rollout.

**Important security rule:** Frontend flags control UI visibility, not authorization. The backend must independently verify permissions for premium features, financial operations and protected APIs.

# **5. Production scenarios senior developers should understand**

| Scenario                                    | Recommended solution                           |
| ------------------------------------------- | ---------------------------------------------- |
| Bug in new checkout                         | Disable the checkout flag                      |
| Only premium users can see a feature        | Plan-based targeting + backend authorization   |
| Release to selected countries               | Geographic targeting                           |
| Compare two checkout designs                | Experiment variants + analytics                |
| Remote config service unavailable           | Safe defaults or last-known-good configuration |
| Different environments need different flags | Dev, QA and production configurations          |
| A feature needs to be gradually released    | Percentage-based rollout                       |

## **6. Important limitations of the "turn OFF without redeploy" idea**

This is a useful capability, but there are some important qualifications.

**1. Flag changes aren't necessarily instantaneous.**

They depend on configuration refresh intervals, polling, streaming updates and client caching.

**2. Turning off a flag doesn't undo completed operations.**

If a user already submitted an order, disabling the feature doesn't reverse that transaction.

**3. Both implementations must remain compatible.**

If your new UI requires a new backend API or database schema, the old UI must still work with the deployed backend.

**4. Feature flags aren't a replacement for rollback.**

A flag can disable a feature, but a faulty shared dependency, database migration or infrastructure change may still require a deployment rollback.

**5. Feature flags create technical debt.**

Remove temporary flags and obsolete implementations once the rollout is complete.

**React Native consideration:** Remote flags can switch between implementations already included in an installed app. They cannot deliver new native modules, permissions or native code that wasn't shipped in the app binary.

# **7. Popular feature flag tools**

- LaunchDarkly — managed feature management and targeting.
- Unleash — open-source feature flag management.
- Flagsmith — feature flags and remote configuration.
- GrowthBook — feature flags and experimentation.
- OpenFeature — vendor-neutral feature flag API standard.

# **8. Senior React interview scenarios**

Try answering these without looking at the answers first.

**Senior-level assessment**

6 scenarios

**1. Your new checkout is enabled for 20% of users. How do you ensure the same user doesn't randomly switch between old and new checkout?**

Hide hint

Think deterministic user bucketing and stable assignment.

**2. A feature flag service becomes unavailable after application startup. What should happen?**

Hide hint

Think last-known-good configuration, safe defaults, caching and failure policy.

**3. You disable a payment feature flag, but users can still call the payment API directly. What went wrong?**

Hide hint

Think frontend visibility versus backend authorization.

**4. You release a new feature that requires a new backend response format. How do you avoid breaking users still on the old feature?**

Hide hint

Think backward compatibility and expand-and-contract migrations.

**5. A feature flag is disabled in the dashboard, but some users still see the new UI. What would you investigate?**

Hide hint

Think cache TTL, polling, streaming, stale configuration and evaluation location.

**6. How would you implement feature flags across Dev, QA and Production with version history and rollback?**

Hide hint

Think environment isolation, config versioning, audit logs and controlled promotion.

## **Key takeaway**

A senior engineer should understand feature flags as more than conditional rendering.

They are a **release-management and operational-control mechanism** involving:

- Configuration management
- User targeting
- Progressive delivery
- Experimentation
- Observability
- Failure handling
- Security boundaries
- Rollback and cleanup

The real engineering benefit is separating the decision to deploy code from the decision to expose functionality to users.
