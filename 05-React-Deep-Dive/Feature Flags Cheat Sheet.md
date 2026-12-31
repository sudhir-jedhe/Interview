# **Feature Flags — Senior-Level Explanation**

**Tagline: Deploy Now, Release Later.**

A feature flag separates **deployment** from **release**.

You can deploy new code into production without making the feature available to everyone. Later, you can enable it for selected users, gradually expand access, monitor the results, and disable it if something goes wrong.

The important senior-level concept is that feature flags introduce multiple runtime experiences, which must be designed, tested and monitored.

## **1. What is a feature flag?**

A feature flag is a runtime configuration that controls whether a particular feature or behavior is enabled.

Example:

**NEW CHECKOUT**

OFF

OFFON

Old experience

**Classic Checkout**

Existing checkout flow remains available.Continue to payment

Illustrative example: switching the flag changes which checkout experience is displayed.

### **Why use feature flags?**

- Deploy without immediately releasing a feature.
- Test selected functionality in production.
- Roll out gradually.
- Reduce the impact of a problematic release.
- Enable controlled experiments.
- Disable a problematic feature without redeploying, if the system supports runtime flag updates.

**Important:** Turning a flag OFF does not undo database migrations, reverse completed transactions, or automatically roll back side effects.

## **2. How feature flags work**

1. **Write code** Implement old and new behavior.
2. **Deploy** Release application code into production.
3. **Feature OFF** Existing users continue using the old experience.
4. **Test** Verify the new behavior with approved test users.
5. **Enable gradually** Start with selected users or a small rollout percentage.
6. **Monitor** Check errors, performance and business outcomes.
7. **Full rollout** Enable the feature for the intended audience.

The flag evaluation can happen through:

- A frontend SDK.
- A backend configuration service.
- A locally cached configuration.
- A server-rendered configuration supplied to the browser.

For sensitive business operations, the backend must enforce the actual authorization and feature availability rules. Hiding a React component is not security.

## **3. Different feature flag strategies**

### **A. Percentage-based rollout**

Example:

| Rollout | Users receiving new experience  |
| ------- | ------------------------------- |
| 0%      | Nobody                          |
| 10%     | Approximately 10%               |
| 25%     | Approximately 25%               |
| 50%     | Approximately 50%               |
| 100%    | Everyone in the target audience |

A stable assignment is important.

For example:

```typescript
function isEnabledForUser(userId: string, rolloutPercentage: number) {
  const bucket = stableHash(userId) % 100;

  return bucket < rolloutPercentage;
}
```

`stableHash` represents a deterministic hash function.

Why deterministic assignment?

If the same user gets a different result on every page refresh, they may switch between old and new experiences.

Use a stable identifier and a flag-specific salt or namespace. Be careful with anonymous users, user identity changes and privacy requirements.

### **B. User or segment-based rollout**

| User segment   | Experience       |
| -------------- | ---------------- |
| New users      | New checkout     |
| Existing users | Classic checkout |
| QA users       | New checkout     |
| Admin users    | New checkout     |

### **C. Context-based rollout**

You can evaluate flags using:

- Account permissions.
- Browser or device capability.
- Geography.
- Subscription plan.
- Migration state.
- Environment.
- Organization or tenant.

Avoid using client-provided context as proof of authorization.

## **4. React implementation**

For a small application, a simple feature flag provider can demonstrate the concept.

```typescript
import {
  createContext,
  useContext
} from "react";

type Flags = {
  newCheckout: boolean;
};

const FlagContext = createContext<Flags>({
  newCheckout: false
});

export function FeatureFlagProvider({
  flags,
  children
}: {
  flags: Flags;
  children: React.ReactNode;
}) {
  return (
    <FlagContext.Provider value={flags}>
      {children}
    </FlagContext.Provider>
  );
}

export function useFeatureFlags() {
  return useContext(FlagContext);
}
```

Usage:

```typescript
function CheckoutPage() {
  const { newCheckout } = useFeatureFlags();

  return newCheckout
    ? <NewCheckout />
    : <ClassicCheckout />;
}
```

Application setup:

```typescript
<FeatureFlagProvider
  flags={{
    newCheckout: true
  }}
>
  <App />
</FeatureFlagProvider>
```

This is a simple local implementation. A production feature flag SDK would typically provide remote configuration, targeting rules, caching, refresh, environment separation and evaluation telemetry.

### **Senior-level consideration**

Don't scatter flag checks throughout every component:

```typescript
if (flags.newCheckout) { ... }
```

Instead, centralize evaluation and isolate the old/new experience behind a clear boundary.

Also define what happens when:

- The flag service is unavailable.
- The configuration is stale.
- The flag has not loaded.
- A user changes account.
- A user logs out and another user logs in.

For critical workflows, define an explicit safe fallback rather than assuming every flag defaults to `false`.

## **5. The biggest risk: Old and new flows sharing data**

Imagine two checkout implementations:

**Classic Checkout**

**New Checkout**

**Old API**

**New API**

**Shared database**

Both implementations read and write common business data.

Potential problems:

1. Old checkout writes a data format that new checkout cannot read.
2. New checkout changes a field required by the old checkout.
3. Both flows update the same order concurrently.
4. A user starts in the new flow but finishes in the old flow after a rollback.
5. A deployment changes the database schema while old application instances still run.

### **How to prevent these problems**

Use backward-compatible database migrations.

A common strategy is:

1. Add new optional fields.
2. Deploy code that supports both old and new formats.
3. Backfill existing records if needed.
4. Gradually migrate reads and writes.
5. Enable the new experience.
6. Verify old clients and rollback compatibility.
7. Remove obsolete fields only after all consumers have migrated.

**Important:** A feature flag rollback must be compatible with data already written by the new implementation.

## **6. Feature flag testing strategy**

Feature flags multiply the possible application states.

For a checkout flag, test:

| Scenario                 | Expected behavior                      |
| ------------------------ | -------------------------------------- |
| Flag OFF                 | Classic checkout                       |
| Flag ON                  | New checkout                           |
| 10% rollout              | Stable cohort assignment               |
| QA user                  | New checkout                           |
| Existing user            | Correct migration behavior             |
| Flag service unavailable | Defined fallback                       |
| Stale configuration      | Safe, predictable behavior             |
| Flag turned OFF          | Safe return to classic flow            |
| Shared data              | Both implementations remain compatible |

You do not need to test every possible combination of every flag. Prioritize high-risk combinations and use pairwise or risk-based coverage where appropriate.

### **Playwright example**

```typescript
import { test, expect } from "@playwright/test";

test("classic checkout is displayed when flag is OFF", async ({ page }) => {
  await page.route("**/api/feature-flags", async (route) => {
    await route.fulfill({
      json: {
        newCheckout: false,
      },
    });
  });

  await page.goto("/checkout");

  await expect(
    page.getByRole("heading", {
      name: "Classic Checkout",
    }),
  ).toBeVisible();
});

test("new checkout is displayed when flag is ON", async ({ page }) => {
  await page.route("**/api/feature-flags", async (route) => {
    await route.fulfill({
      json: {
        newCheckout: true,
      },
    });
  });

  await page.goto("/checkout");

  await expect(
    page.getByRole("heading", {
      name: "New Checkout",
    }),
  ).toBeVisible();
});
```

This tests the two basic experiences. A complete suite should also verify targeting, caching, identity changes, API compatibility and rollback.

## **7. Feature flags and frontend observability**

A flag should be monitored like any other production change.

Track:

- Flag key and variation.
- Environment.
- Application release.
- Evaluation errors.
- Configuration freshness.
- Feature usage.
- User journey completion.
- Error and performance changes by variation.

Example:

| Variation | Checkout completion |
| --------- | ------------------- |
| Classic   | 92%                 |
| New       | 89%                 |

This is a signal to investigate, not proof that the new checkout caused the difference. Compare equivalent user cohorts and account for sample size, assignment and other differences.

## **8. Feature flag categories**

| Type             | Purpose                        | Typical lifetime                                           |
| ---------------- | ------------------------------ | ---------------------------------------------------------- |
| Release flag     | Hide incomplete functionality  | Short                                                      |
| Experiment flag  | Compare user experiences       | Short                                                      |
| Operational flag | Disable risky functionality    | Variable                                                   |
| Permission flag  | Control access to capabilities | Long-lived, but authorization must be enforced server-side |

Avoid allowing temporary release flags to remain indefinitely. They create technical debt and increase the number of states that need testing.

## **9. Senior-level interview scenarios**

1. What happens if a feature flag service becomes unavailable?
2. How do you ensure a user receives the same rollout assignment after refresh?
3. How do you safely roll back a feature after new data has been written?
4. How would you manage feature flags across Dev, QA and Production?
5. How do you prevent a flag from hiding a critical business action?
6. How do you test multiple flags without testing every combination?
7. How do you handle a flag changing while a user is in the middle of checkout?
8. How do you prevent stale flag configuration from affecting users?
9. How do you monitor the success of a gradual rollout?
10. When should a feature flag be removed?

## **10. Production rollout checklist**

**Release readiness**

# **0/11**

Feature works with flag OFF

Feature works with flag ON

Stable user assignment verified

Fallback behavior tested

API and database compatibility verified

Old and new flows can safely share data

Authentication and permissions enforced by backend

Error rate and Web Vitals monitored

Business journey completion compared

Rollback procedure tested

Flag owner and cleanup date recorded

Reset checklist

## **Final interview answer**

> I use feature flags to separate deployment from release. I deploy the code with the new feature disabled, verify it with controlled users, and gradually increase exposure. I use stable user assignment, environment-specific configuration, explicit fallback behavior and monitoring of both technical signals and business outcomes. I pay particular attention to backward compatibility because old and new flows may share APIs and database records. I also test flag ON, OFF, partial rollout and rollback scenarios. Once the feature is fully adopted, I remove the temporary flag to avoid long-term complexity.

**Remember: Feature flags reduce rollout risk, but they increase runtime complexity.**

The next useful exercise is to implement a production-style React feature flag SDK with remote configuration, percentage rollout, AND/OR targeting, cache TTL, cross-tab synchronization and safe rollback.

# **Feature Flags — 10 Senior-Level Interview Answers**

These questions focus on production architecture, distributed configuration, consistency, backward compatibility, testing and operational safety.

A senior developer should remember one principle:

**A feature flag changes runtime behavior. It does not automatically make the underlying application, APIs or data safe.**

## **1. What happens if a feature flag service becomes unavailable?**

**Scenario:** The React application loads, but the remote feature flag service is unavailable.

The application should not become unusable just because the configuration service is down.

### **Recommended strategy: Cached configuration + safe defaults**

Use this priority:

1. Latest successfully fetched configuration.
2. Previously cached configuration, if still acceptable.
3. Explicit fallback defaults.

Example:

```typescript
type FeatureFlags = {
  newCheckout: boolean;
  newDashboard: boolean;
};

const DEFAULT_FLAGS: FeatureFlags = {
  newCheckout: false,
  newDashboard: false,
};

async function loadFlags(): Promise<FeatureFlags> {
  try {
    const response = await fetch("/api/feature-flags", {
      signal: AbortSignal.timeout(3000),
    });

    if (!response.ok) {
      throw new Error("Flag service unavailable");
    }

    const flags = await response.json();

    return flags;
  } catch {
    return getCachedFlags() ?? DEFAULT_FLAGS;
  }
}
```

`getCachedFlags()` represents a cache adapter with validation and expiry checks.

### **Important considerations**

| Situation                       | Expected behavior                           |
| ------------------------------- | ------------------------------------------- |
| Service available               | Fetch latest flags                          |
| Service temporarily unavailable | Use valid cached configuration              |
| Cache expired                   | Apply defined fallback                      |
| First application load          | Use safe defaults or server-provided config |
| Invalid configuration           | Reject it and use fallback                  |

### **Senior-level considerations**

- Set a timeout for flag requests.
- Avoid blocking the entire application on remote configuration.
- Cache the last known good configuration.
- Validate configuration schemas.
- Monitor cache age and evaluation failures.
- Decide whether each flag should fail open or fail closed.

**Fail-open vs fail-closed:**

- Fail-open: Enable functionality when configuration is unavailable.
- Fail-closed: Disable functionality when configuration is unavailable.

There is no universal default. A non-critical UI experiment might fail closed, while a critical operational capability might need a different fallback. Authorization must always be enforced independently by the backend.

**Interview takeaway:** Feature flag service availability should not become a single point of failure for the frontend.

## **2. How do you ensure a user receives the same rollout assignment after refresh?**

**Scenario:** A user receives the new checkout at 10% rollout. After refreshing, they unexpectedly receive the old checkout.

This happens when assignment uses random numbers on every page load.

### **Incorrect implementation**

```typescript
function isEnabled(percentage: number) {
  return Math.random() * 100 < percentage;
}
```

Every evaluation can produce a different result.

### **Correct approach: Deterministic assignment**

Use a stable user identifier and deterministic hashing.

```typescript
function hashString(value: string): number {
  let hash = 0;

  for (const char of value) {
    hash = (hash * 31 + char.charCodeAt(0)) >>> 0;
  }

  return hash;
}

function isEnabled(userId: string, flagKey: string, percentage: number) {
  const bucket = hashString(`${flagKey}:${userId}`) % 100;

  return bucket < percentage;
}
```

Example:

```typescript
isEnabled("user-123", "new-checkout", 10);
```

The same user and flag receive the same bucket, even after refresh.

### **Why include the flag key?**

Because two flags should not necessarily assign users to identical cohorts.

### **Additional considerations**

- Use a consistent identifier across devices if the product requires that.
- Define how anonymous users are assigned.
- Handle anonymous-to-authenticated identity transitions.
- Keep assignments stable when rollout percentages increase.
- Use a consistent hashing implementation across frontend and backend if both evaluate the flag.
- Do not expose sensitive user identifiers in telemetry.

For experiments that require stable treatment assignments even when rollout configuration changes, persist the experiment assignment or use a controlled assignment service.

**Interview takeaway:** Use deterministic hashing, not random evaluation on every render.

## **3. How do you safely roll back a feature after new data has been written?**

**Scenario:** New checkout is enabled for 20% of users. It writes a new order format into the database. A production issue forces us to turn the flag OFF.

Simply switching users to old checkout may break the application if the old code cannot understand the new data.

### **The solution: Backward-compatible changes**

Use an expand-and-contract migration strategy.

1. **Expand database schema** Add new optional fields without removing old fields.
2. **Deploy compatible backend** Support reading old and new formats.
3. **Deploy new frontend** Keep the new feature disabled initially.
4. **Enable gradually** Allow selected users to write the new format.
5. **Rollback if necessary** Disable new UI behavior while preserving the ability to read existing records.
6. **Contract later** Remove old fields only after all consumers have migrated.

### **Example**

Old order:

```json
{
  "orderId": "ORD-101",
  "status": "CREATED"
}
```

New order:

```json
{
  "orderId": "ORD-101",
  "status": "CREATED",
  "paymentStatus": "PENDING",
  "schemaVersion": 2
}
```

The old backend or UI must not assume every order has `paymentStatus`.

Use explicit version-aware mapping:

```typescript
function normalizeOrder(order: any) {
  if (order.schemaVersion === 2) {
    return {
      id: order.orderId,
      status: order.status,
      paymentStatus: order.paymentStatus,
    };
  }

  return {
    id: order.orderId,
    status: order.status,
    paymentStatus: "UNKNOWN",
  };
}
```

The `"UNKNOWN"` value is illustrative; the actual mapping must reflect business rules.

### **What if data cannot be backward-compatible?**

You may need:

- A data migration.
- A compatibility adapter.
- A compensating transaction.
- A separate read path.
- A controlled recovery process.

Never assume turning a flag OFF reverses database writes or external side effects.

**Interview takeaway:** Rollback must consider code compatibility, database compatibility and already-completed business operations.

## **4. How would you manage feature flags across Dev, QA and Production?**

I would separate configuration by environment while maintaining consistent flag definitions.

### **Example configuration**

| Flag          | Dev | QA  | Production |
| ------------- | --- | --- | ---------- |
| New checkout  | ON  | ON  | 10%        |
| New dashboard | ON  | ON  | OFF        |
| New search    | ON  | 50% | 0%         |

### **Recommended architecture**

```plaintext
Feature Flag Management
        |
        ├── Development
        |      └── All test features enabled
        |
        ├── QA
        |      └── Controlled test configuration
        |
        └── Production
               └── Gradual user rollout
```

### **Best practices**

1. Use separate environment configurations.
2. Keep flag keys consistent across environments.
3. Restrict who can change production flags.
4. Maintain an audit log of changes.
5. Use QA accounts and test segments.
6. Avoid copying production personal data into lower environments.
7. Validate production configuration before enabling a feature.

Example:

```typescript
type Environment = "dev" | "qa" | "prod";

const flagConfig = {
  dev: {
    newCheckout: true,
  },
  qa: {
    newCheckout: true,
  },
  prod: {
    newCheckout: false,
  },
};
```

This is a simple static example. A production system should generally load environment-specific remote configuration rather than hardcoding rollout values into the frontend bundle.

**Senior-level consideration:** Production flag changes should be auditable, permission-controlled and reversible.

**Interview takeaway:** Separate configuration, not necessarily application code, across environments.

## **5. How do you prevent a flag from hiding a critical business action?**

**Scenario:** A feature flag accidentally hides the Pay button or Submit Transaction button.

This is more serious than a visual bug because it blocks a business workflow.

### **Step 1: Identify critical functionality**

Examples:

- Submit payment.
- Save transaction.
- Confirm order.
- Cancel an operation.
- Sign out.
- Recover an interrupted workflow.

### **Step 2: Protect critical actions**

Avoid coupling critical actions to unrelated flags.

Bad:

```typescript
{flags.newDashboard && (
  <button onClick={submitPayment}>
    Pay
  </button>
)}
```

Here, disabling the new dashboard also hides payment functionality.

Better:

```typescript
<CheckoutLayout>
  {flags.newCheckout ? (
    <NewCheckoutDetails />
  ) : (
    <ClassicCheckoutDetails />
  )}

  <PaymentAction />
</CheckoutLayout>
```

The shared business action remains available independently of the presentation flag, assuming the user is authorized and the workflow is valid.

### **Step 3: Add safeguards**

- Define critical flag dependencies.
- Validate configurations before publishing.
- Add automated tests for flag ON and OFF.
- Monitor critical CTA visibility.
- Alert on unexpected drops in action availability.
- Provide a tested fallback path.

**Important:** Hiding a button is not authorization. The backend must validate permissions and business rules when the operation is submitted.

**Interview takeaway:** Separate presentation changes from essential business capabilities.

## **6. How do you test multiple flags without testing every combination?**

Imagine an application has 10 independent Boolean flags.

The total number of combinations is:

\\[ 2^{10}=1024 \\]

Testing every combination may be expensive and unnecessary.

### **Use risk-based and pairwise testing**

**Risk-based testing:**

Prioritize combinations that affect:

- Payments.
- Authentication.
- Data migrations.
- Navigation.
- Permissions.
- Shared components.
- Critical user journeys.

**Pairwise testing:**

Ensure that every pair of flag values appears together in at least one test case.

Example with three flags:

- A: New checkout.
- B: New payment API.
- C: New order summary.

| Test | A   | B   | C   |
| ---- | --- | --- | --- |
| 1    | OFF | OFF | OFF |
| 2    | OFF | ON  | ON  |
| 3    | ON  | OFF | ON  |
| 4    | ON  | ON  | OFF |

This example covers all pairs of Boolean values for these three flags.

It does not guarantee every three-way interaction. If a known dependency exists between all three flags, add a targeted test.

### **Additional testing strategies**

- Unit test individual flag evaluation.
- Component test important flag states.
- Integration test dependent flags.
- E2E test critical workflows.
- Test production fallback behavior.
- Use combinatorial test generation for larger flag sets.

**Interview takeaway:** Test combinations based on risk and interaction, not simply every possible permutation.

## **7. How do you handle a flag changing while a user is in the middle of checkout?**

**Scenario:**

1. User opens new checkout.
2. User enters address.
3. Admin disables the new checkout flag.
4. User clicks Continue.
5. Application suddenly switches to classic checkout.

This can lose form data or create inconsistent business behavior.

### **Recommended strategy: Snapshot the flag at workflow start**

Evaluate the flag when the checkout journey begins and keep the selected experience consistent for that workflow.

```typescript
type CheckoutSession = {
  experience: "classic" | "new";
  startedAt: number;
};

function startCheckout(newCheckoutEnabled: boolean): CheckoutSession {
  return {
    experience: newCheckoutEnabled ? "new" : "classic",
    startedAt: Date.now(),
  };
}
```

The workflow then uses that session decision until completion or safe termination.

### **Important distinction**

There are two different changes:

**Presentation flag changes**

- Usually safe to apply on the next workflow.
- Avoid switching UI halfway through a critical process.

**Emergency operational kill switch**

- May need to stop new operations immediately.
- Existing operations should enter a defined safe state.
- The backend must enforce whether the operation can continue.

### **Example behavior**

| Situation                           | Behavior                                                     |
| ----------------------------------- | ------------------------------------------------------------ |
| Flag changes before checkout starts | Use latest configuration                                     |
| Flag changes during checkout        | Keep current workflow consistent                             |
| Emergency payment disable           | Stop new payment submissions safely                          |
| User refreshes during checkout      | Restore the workflow's recorded experience where appropriate |

Do not trust a client-side snapshot as authorization. The backend should validate the operation and its current status.

**Interview takeaway:** Use workflow-level consistency instead of blindly re-evaluating flags during every React render.

## **8. How do you prevent stale flag configuration from affecting users?**

**Scenario:** An administrator disables a feature, but some users continue seeing it because their browser has an old cached configuration.

### **Use a cache freshness strategy**

Store metadata with the configuration:

```typescript
type FlagConfig = {
  flags: Record<string, boolean>;
  version: number;
  fetchedAt: number;
  expiresAt: number;
};
```

Example:

```typescript
function isConfigFresh(config: FlagConfig) {
  return Date.now() < config.expiresAt;
}
```

### **Recommended architecture**

```plaintext
Remote Flag Service
        |
        v
  Fetch Configuration
        |
        v
  Validate Version
        |
        v
  Update Local Cache
        |
        v
  React Application
```

### **Techniques**

1. **TTL:** Define how long cached configuration remains valid.
2. **Polling:** Periodically fetch updated configuration.
3. **Server-Sent Events/WebSockets:** Push changes when supported.
4. **Versioning:** Reject older configuration versions.
5. **Cross-tab synchronization:** Use `BroadcastChannel` or storage events.
6. **Fallback:** Apply a defined policy when configuration expires.

Example cross-tab notification:

```typescript
const channel = new BroadcastChannel("feature-flags");

channel.onmessage = (event) => {
  if (event.data.type === "FLAGS_UPDATED") {
    refreshFlags();
  }
};

function notifyOtherTabs() {
  channel.postMessage({
    type: "FLAGS_UPDATED",
  });
}
```

### **Important senior-level distinction**

A TTL does not guarantee immediate consistency.

If a flag controls an emergency operational shutdown, a browser cache may be too slow or unreliable to enforce it. The backend must enforce the shutdown independently.

Also, avoid accepting an older configuration just because it arrived later. Compare configuration versions or authoritative timestamps.

**Interview takeaway:** Use cache TTL, versioning, refresh and cross-tab synchronization, but enforce critical operational decisions on the server.

## **9. How do you monitor the success of a gradual rollout?**

**Scenario:** New checkout is enabled for 10% of users.

I would monitor technical health and business outcomes for both the new and control groups.

### **Step 1: Establish a baseline**

Before rollout, measure:

- Checkout completion rate.
- Payment failure rate.
- JavaScript exception rate.
- API latency.
- LCP and INP.
- Support issues.

### **Step 2: Compare rollout cohorts**

| Metric               | Old checkout | New checkout |
| -------------------- | ------------ | ------------ |
| Completion rate      | 92%          | 89%          |
| JS error rate        | 0.5%         | 1.8%         |
| p75 INP              | 170 ms       | 260 ms       |
| Payment failure rate | 2%           | 2.4%         |

These are illustrative numbers.

The new checkout has worse results, so I would investigate before increasing the rollout.

### **Step 3: Increase exposure gradually**

## **Example rollout progression**

**10%**

**25%**

**50%**

**100%**

Advance only after the rollout meets its defined health criteria.

### **Step 4: Define rollback criteria**

For example:

- Checkout completion falls below an agreed threshold.
- JavaScript errors increase significantly.
- Payment failures exceed the acceptable limit.
- Critical API latency increases.
- Users cannot recover from failures.

Use statistically meaningful sample sizes and account for traffic differences before drawing conclusions.

### **Step 5: Verify after rollback**

Turning the flag OFF is only the mitigation.

Check whether:

- New sessions receive the old experience.
- Existing workflows are handled safely.
- Error rates return to baseline.
- Checkout completion recovers.
- No inconsistent data remains.

**Senior-level takeaway:** A successful rollout is measured by improved user outcomes, not simply by reaching 100% exposure.

## **10. When should a feature flag be removed?**

A feature flag should be removed when it has completed its purpose and no longer needs to control runtime behavior.

### **Example lifecycle**

```plaintext
Create Flag
    |
    v
Deploy Feature
    |
    v
Controlled Rollout
    |
    v
100% Exposure
    |
    v
Observe and Verify
    |
    v
Remove Old Implementation
    |
    v
Delete Flag
```

### **Cleanup checklist**

- Feature is fully rolled out.
- Business stakeholders approve the release.
- Monitoring shows stable behavior.
- Old implementation is no longer required.
- No active workflow depends on the old path.
- Tests no longer need obsolete flag combinations.
- Backend and database compatibility has been verified.
- Flag configuration is removed from all environments.
- Dead code and unused tests are deleted.

### **Track flag ownership**

Maintain metadata:

```typescript
type FeatureFlagMetadata = {
  key: string;
  owner: string;
  purpose: string;
  createdAt: string;
  expiresAt: string;
  type: "release" | "experiment" | "operational";
};
```

For operational flags that are intentionally permanent, document their purpose and ownership rather than removing them automatically.

### **Why remove old flags?**

Suppose an application has 20 temporary Boolean flags.

The theoretical number of combinations is:

\\[ 2^{20}=1,048,576 \\]

You won't test all these combinations, but each unnecessary flag increases configuration, testing and maintenance complexity.

**Interview takeaway:** Feature flag cleanup is part of completing a release, not optional housekeeping.

# **Final revision: 10 questions and key answers**

| #   | Interview question            | Core answer                                            |
| --- | ----------------------------- | ------------------------------------------------------ |
| 1   | Flag service unavailable?     | Cached configuration + safe fallback                   |
| 2   | Stable rollout assignment?    | Deterministic hashing                                  |
| 3   | Rollback after data writes?   | Backward-compatible migrations                         |
| 4   | Dev, QA, Production?          | Environment-specific configuration                     |
| 5   | Critical action hidden?       | Separate business capabilities from presentation flags |
| 6   | Multiple flags testing?       | Risk-based and pairwise testing                        |
| 7   | Flag changes during checkout? | Workflow-level flag snapshot                           |
| 8   | Stale configuration?          | TTL, versioning and refresh                            |
| 9   | Gradual rollout success?      | Cohort comparison and business metrics                 |
| 10  | When remove flag?             | After rollout verification and cleanup                 |

## **Senior-level architecture: Production feature flag system**

**Feature Flag Management**

Flag definitions · Targeting rules · Rollout percentages · Audit history

**Evaluation Engine**

AND/OR targeting · Stable assignment

**Configuration Cache**

TTL · Version · Last-known-good config

**React SDK / Hooks**

useFeatureFlag() · Context · Cross-tab updates

**Application + Observability**

Feature behavior · Error monitoring · Journey completion · Rollback

## **Recommended hands-on senior React project**

Build a Feature Flag Management System with these capabilities:

1. React SDK and `useFeatureFlag()` hook.
2. Node.js configuration API.
3. Dev, QA and Production environments.
4. Percentage-based stable rollout.
5. AND/OR user targeting.
6. Remote configuration and cache TTL.
7. Cross-tab synchronization.
8. Feature flag versioning and rollback.
9. Feature usage and journey analytics.
10. Automated Playwright tests for flag ON, OFF, rollout and failure scenarios.

This project connects frontend architecture, React hooks, Node.js APIs, caching, distributed configuration, testing and observability—the main areas a senior full-stack frontend interview is likely to explore.
