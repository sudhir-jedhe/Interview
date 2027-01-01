When building multi-step forms with dynamic branching, steps and validation rules are not linear. A choice in Step 1 (e.g., _Account Type: Individual vs. Business_) alters the required steps, schemas, and backward navigation history.

The standard architectural pattern models this as a **Directed Acyclic Graph (DAG) State Machine** within a React 19 Server Action using `useActionState` and Zod discriminated validation.

---

### Transition Graph Architecture

```text
                       ┌──▶ [Step: Business KYC] ──▶ [Step: Ownership] ──┐
                       │                                                 │
[Step: Account Type] ──┤                                                 ├──▶ [Step: Review]
                       │                                                 │
                       └──▶ [Step: Individual KYC] ──────────────────────┘

```

- **Dynamic History Stack:** Going "Back" pops the previous step from an explicit history stack rather than subtracting an index counter.
- **Orphan Data Pruning:** If a user backtracks and changes a root branching field, stale attributes belonging to abandoned branches are stripped before validation.
- **Isolated Step Validation:** Intermediate steps validate only their active branch schema, while the final step runs an end-to-end discriminated union.

---

### Step 1: Define Dynamic Step Types and Discriminated Schemas

```typescript
// types/dynamic-branch-wizard.ts
import { z } from "zod";

export type StepId =
  | "ACCOUNT_TYPE"
  | "INDIVIDUAL_KYC"
  | "BUSINESS_KYC"
  | "BUSINESS_OWNERSHIP"
  | "REVIEW";

export const AccountTypeSchema = z.object({
  accountType: z.enum(["INDIVIDUAL", "BUSINESS"]),
  email: z.string().email("Valid email is required"),
});

export const IndividualKycSchema = z.object({
  legalFullName: z.string().min(2, "Full name is required"),
  nationalIdNumber: z.string().min(4, "National ID is required"),
});

export const BusinessKycSchema = z.object({
  legalEntityName: z.string().min(2, "Entity name is required"),
  taxIdentificationNumber: z.string().min(4, "Tax ID is required"),
});

export const BusinessOwnershipSchema = z.object({
  ultimateBeneficiary: z.string().min(2, "Beneficiary name is required"),
  ownershipPercentage: z.coerce
    .number()
    .min(1)
    .max(100, "Must be between 1 and 100"),
});

// Final Master Schema (Discriminated Union)
export const MasterOnboardingSchema = z.discriminatedUnion("accountType", [
  z.object({
    accountType: z.literal("INDIVIDUAL"),
    email: z.string().email(),
    legalFullName: z.string().min(2),
    nationalIdNumber: z.string().min(4),
  }),
  z.object({
    accountType: z.literal("BUSINESS"),
    email: z.string().email(),
    legalEntityName: z.string().min(2),
    taxIdentificationNumber: z.string().min(4),
    ultimateBeneficiary: z.string().min(2),
    ownershipPercentage: z.coerce.number().min(1).max(100),
  }),
]);

export type OnboardingData = {
  accountType?: "INDIVIDUAL" | "BUSINESS";
  email?: string;
  legalFullName?: string;
  nationalIdNumber?: string;
  legalEntityName?: string;
  taxIdentificationNumber?: string;
  ultimateBeneficiary?: string;
  ownershipPercentage?: number;
};

export interface WizardState {
  currentStep: StepId;
  history: StepId[];
  data: OnboardingData;
  error?: string | null;
  fieldErrors?: Record<string, string[]>;
  isComplete?: boolean;
}
```

---

### Step 2: Transition Graph & Pruning Engine

Encapsulate step routing and cleanup functions:

```typescript
// lib/wizard-machine.ts
import { StepId, OnboardingData } from "@/types/dynamic-branch-wizard";

export function getNextStep(current: StepId, data: OnboardingData): StepId {
  switch (current) {
    case "ACCOUNT_TYPE":
      return data.accountType === "BUSINESS"
        ? "BUSINESS_KYC"
        : "INDIVIDUAL_KYC";
    case "INDIVIDUAL_KYC":
      return "REVIEW";
    case "BUSINESS_KYC":
      return "BUSINESS_OWNERSHIP";
    case "BUSINESS_OWNERSHIP":
      return "REVIEW";
    case "REVIEW":
      return "REVIEW";
  }
}

/**
 * Prunes orphaned branch fields when a branch pivot occurs in Step 1.
 */
export function pruneObsoleteBranchData(
  previousData: OnboardingData,
  newAccountType: "INDIVIDUAL" | "BUSINESS",
): OnboardingData {
  if (previousData.accountType === newAccountType) {
    return previousData;
  }

  const { email } = previousData;

  if (newAccountType === "INDIVIDUAL") {
    return { accountType: "INDIVIDUAL", email };
  } else {
    return { accountType: "BUSINESS", email };
  }
}
```

---

### Step 3: Server Action with Branch State Machine

```typescript
// app/actions/dynamic-branch-action.ts
"use server";

import {
  AccountTypeSchema,
  IndividualKycSchema,
  BusinessKycSchema,
  BusinessOwnershipSchema,
  MasterOnboardingSchema,
  type WizardState,
  type StepId,
} from "@/types/dynamic-branch-wizard";
import { getNextStep, pruneObsoleteBranchData } from "@/lib/wizard-machine";
import db from "@/lib/db";

export async function dynamicBranchWizardAction(
  prevState: WizardState,
  formData: FormData,
): Promise<WizardState> {
  const intent = formData.get("intent") as "next" | "back" | "submit";

  // 1. Handle Backward Navigation via History Stack
  if (intent === "back") {
    const history = [...prevState.history];
    const previousStep = history.pop() || "ACCOUNT_TYPE";

    return {
      ...prevState,
      currentStep: previousStep,
      history,
      error: null,
      fieldErrors: undefined,
    };
  }

  // 2. Validate Step: ACCOUNT_TYPE
  if (prevState.currentStep === "ACCOUNT_TYPE") {
    const parsed = AccountTypeSchema.safeParse({
      accountType: formData.get("accountType"),
      email: formData.get("email"),
    });

    if (!parsed.success) {
      return {
        ...prevState,
        fieldErrors: parsed.error.flatten().fieldErrors,
        error: "Please fix the errors before continuing.",
      };
    }

    const prunedData = pruneObsoleteBranchData(
      prevState.data,
      parsed.data.accountType,
    );
    const mergedData = { ...prunedData, ...parsed.data };
    const next = getNextStep("ACCOUNT_TYPE", mergedData);

    return {
      currentStep: next,
      history: [...prevState.history, "ACCOUNT_TYPE"],
      data: mergedData,
      error: null,
      fieldErrors: undefined,
    };
  }

  // 3. Validate Step: INDIVIDUAL_KYC
  if (prevState.currentStep === "INDIVIDUAL_KYC") {
    const parsed = IndividualKycSchema.safeParse({
      legalFullName: formData.get("legalFullName"),
      nationalIdNumber: formData.get("nationalIdNumber"),
    });

    if (!parsed.success) {
      return {
        ...prevState,
        fieldErrors: parsed.error.flatten().fieldErrors,
        error: "Please verify personal details.",
      };
    }

    const mergedData = { ...prevState.data, ...parsed.data };
    const next = getNextStep("INDIVIDUAL_KYC", mergedData);

    return {
      currentStep: next,
      history: [...prevState.history, "INDIVIDUAL_KYC"],
      data: mergedData,
      error: null,
      fieldErrors: undefined,
    };
  }

  // 4. Validate Step: BUSINESS_KYC
  if (prevState.currentStep === "BUSINESS_KYC") {
    const parsed = BusinessKycSchema.safeParse({
      legalEntityName: formData.get("legalEntityName"),
      taxIdentificationNumber: formData.get("taxIdentificationNumber"),
    });

    if (!parsed.success) {
      return {
        ...prevState,
        fieldErrors: parsed.error.flatten().fieldErrors,
        error: "Please verify company details.",
      };
    }

    const mergedData = { ...prevState.data, ...parsed.data };
    const next = getNextStep("BUSINESS_KYC", mergedData);

    return {
      currentStep: next,
      history: [...prevState.history, "BUSINESS_KYC"],
      data: mergedData,
      error: null,
      fieldErrors: undefined,
    };
  }

  // 5. Validate Step: BUSINESS_OWNERSHIP
  if (prevState.currentStep === "BUSINESS_OWNERSHIP") {
    const parsed = BusinessOwnershipSchema.safeParse({
      ultimateBeneficiary: formData.get("ultimateBeneficiary"),
      ownershipPercentage: formData.get("ownershipPercentage"),
    });

    if (!parsed.success) {
      return {
        ...prevState,
        fieldErrors: parsed.error.flatten().fieldErrors,
        error: "Please verify ownership details.",
      };
    }

    const mergedData = { ...prevState.data, ...parsed.data };
    const next = getNextStep("BUSINESS_OWNERSHIP", mergedData);

    return {
      currentStep: next,
      history: [...prevState.history, "BUSINESS_OWNERSHIP"],
      data: mergedData,
      error: null,
      fieldErrors: undefined,
    };
  }

  // 6. Final Step: End-to-End Submission
  if (intent === "submit" && prevState.currentStep === "REVIEW") {
    const masterValidation = MasterOnboardingSchema.safeParse(prevState.data);

    if (!masterValidation.success) {
      return {
        ...prevState,
        currentStep: "ACCOUNT_TYPE",
        history: [],
        error: "State corruption detected. Please review all steps.",
      };
    }

    try {
      await db.onboardingRecord.create({
        data: masterValidation.data,
      });

      return {
        currentStep: "ACCOUNT_TYPE",
        history: [],
        data: {},
        isComplete: true,
      };
    } catch (err: any) {
      return {
        ...prevState,
        error: err.message || "Database error during submission.",
      };
    }
  }

  return prevState;
}
```

---

### Step 4: Client Multi-Step Component (`useActionState`)

```js
// app/components/DynamicBranchWizardClient.tsx
'use client';

import { useActionState } from 'react';
import { dynamicBranchWizardAction } from '@/app/actions/dynamic-branch-action';
import type { WizardState } from '@/types/dynamic-branch-wizard';

const initialState: WizardState = {
  currentStep: 'ACCOUNT_TYPE',
  history: [],
  data: { accountType: 'INDIVIDUAL' },
  error: null,
};

export function DynamicBranchWizardClient() {
  const [state, formAction, isPending] = useActionState(
    dynamicBranchWizardAction,
    initialState
  );

  if (state.isComplete) {
    return (
      <div className="p-6 bg-emerald-50 border border-emerald-200 rounded-xl text-center space-y-2">
        <h3 className="text-emerald-900 font-bold text-lg">Onboarding Complete</h3>
        <p className="text-emerald-700 text-sm">Your application has passed validation and is submitted.</p>
      </div>
    );
  }

  const { currentStep, data, fieldErrors, error } = state;

  return (
    <div className="max-w-lg mx-auto bg-white border rounded-xl shadow-sm p-6 space-y-5">
      {/* Dynamic Progress Indicator */}
      <div className="flex justify-between items-center text-xs font-semibold uppercase tracking-wider text-gray-400 border-b pb-3">
        <span className={currentStep === 'ACCOUNT_TYPE' ? 'text-blue-600 font-bold' : ''}>
          1. Account
        </span>
        <span
          className={
            currentStep === 'INDIVIDUAL_KYC' || currentStep === 'BUSINESS_KYC'
              ? 'text-blue-600 font-bold'
              : ''
          }
        >
          2. KYC
        </span>
        {data.accountType === 'BUSINESS' && (
          <span className={currentStep === 'BUSINESS_OWNERSHIP' ? 'text-blue-600 font-bold' : ''}>
            3. Ownership
          </span>
        )}
        <span className={currentStep === 'REVIEW' ? 'text-blue-600 font-bold' : ''}>
          {data.accountType === 'BUSINESS' ? '4. Review' : '3. Review'}
        </span>
      </div>

      {error && (
        <div className="p-3 bg-red-50 text-red-700 text-xs border border-red-200 rounded">
          {error}
        </div>
      )}

      <form action={formAction} className="space-y-4">
        {/* STEP 1: Account Type Selection */}
        {currentStep === 'ACCOUNT_TYPE' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Account Category
              </label>
              <select
                name="accountType"
                defaultValue={data.accountType || 'INDIVIDUAL'}
                className="w-full border p-2 rounded-lg text-sm bg-white"
              >
                <option value="INDIVIDUAL">Individual Account</option>
                <option value="BUSINESS">Corporate / Business Account</option>
              </select>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Email Address
              </label>
              <input
                name="email"
                type="email"
                defaultValue={data.email || ''}
                className="w-full border p-2 rounded-lg text-sm"
                required
              />
              {fieldErrors?.email && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.email[0]}</p>
              )}
            </div>
          </div>
        )}

        {/* STEP 2 (BRANCH A): Individual KYC */}
        {currentStep === 'INDIVIDUAL_KYC' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Full Legal Name
              </label>
              <input
                name="legalFullName"
                defaultValue={data.legalFullName || ''}
                className="w-full border p-2 rounded-lg text-sm"
                required
              />
              {fieldErrors?.legalFullName && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.legalFullName[0]}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                National ID / Passport Number
              </label>
              <input
                name="nationalIdNumber"
                defaultValue={data.nationalIdNumber || ''}
                className="w-full border p-2 rounded-lg text-sm"
                required
              />
              {fieldErrors?.nationalIdNumber && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.nationalIdNumber[0]}</p>
              )}
            </div>
          </div>
        )}

        {/* STEP 2 (BRANCH B): Business KYC */}
        {currentStep === 'BUSINESS_KYC' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Legal Entity Name
              </label>
              <input
                name="legalEntityName"
                defaultValue={data.legalEntityName || ''}
                className="w-full border p-2 rounded-lg text-sm"
                required
              />
              {fieldErrors?.legalEntityName && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.legalEntityName[0]}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Tax Identification Number (TIN / EIN)
              </label>
              <input
                name="taxIdentificationNumber"
                defaultValue={data.taxIdentificationNumber || ''}
                className="w-full border p-2 rounded-lg text-sm"
                required
              />
              {fieldErrors?.taxIdentificationNumber && (
                <p className="text-red-500 text-xs mt-1">
                  {fieldErrors.taxIdentificationNumber[0]}
                </p>
              )}
            </div>
          </div>
        )}

        {/* STEP 3 (BRANCH B ONLY): Business Ownership */}
        {currentStep === 'BUSINESS_OWNERSHIP' && (
          <div className="space-y-3">
            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Ultimate Beneficial Owner (UBO)
              </label>
              <input
                name="ultimateBeneficiary"
                defaultValue={data.ultimateBeneficiary || ''}
                className="w-full border p-2 rounded-lg text-sm"
                required
              />
              {fieldErrors?.ultimateBeneficiary && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.ultimateBeneficiary[0]}</p>
              )}
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase text-gray-700 mb-1">
                Equity Ownership (%)
              </label>
              <input
                name="ownershipPercentage"
                type="number"
                defaultValue={data.ownershipPercentage || 100}
                min={1}
                max={100}
                className="w-full border p-2 rounded-lg text-sm"
                required
              />
              {fieldErrors?.ownershipPercentage && (
                <p className="text-red-500 text-xs mt-1">{fieldErrors.ownershipPercentage[0]}</p>
              )}
            </div>
          </div>
        )}

        {/* FINAL STEP: Dynamic Review */}
        {currentStep === 'REVIEW' && (
          <div className="p-4 bg-gray-50 border rounded-lg text-sm space-y-2">
            <h4 className="font-semibold text-gray-900 border-b pb-1">Review Details</h4>
            <p><strong>Account Type:</strong> {data.accountType}</p>
            <p><strong>Email:</strong> {data.email}</p>

            {data.accountType === 'INDIVIDUAL' ? (
              <>
                <p><strong>Full Name:</strong> {data.legalFullName}</p>
                <p><strong>National ID:</strong> {data.nationalIdNumber}</p>
              </>
            ) : (
              <>
                <p><strong>Entity Name:</strong> {data.legalEntityName}</p>
                <p><strong>Tax ID:</strong> {data.taxIdentificationNumber}</p>
                <p><strong>Beneficiary:</strong> {data.ultimateBeneficiary}</p>
                <p><strong>Ownership:</strong> {data.ownershipPercentage}%</p>
              </>
            )}
          </div>
        )}

        {/* Action Controls */}
        <div className="flex justify-between pt-4 border-t">
          {state.history.length > 0 && (
            <button
              type="submit"
              name="intent"
              value="back"
              disabled={isPending}
              className="px-4 py-2 border rounded-lg text-sm font-medium hover:bg-gray-50 transition"
            >
              Back
            </button>
          )}

          {currentStep !== 'REVIEW' ? (
            <button
              type="submit"
              name="intent"
              value="next"
              disabled={isPending}
              className="ml-auto px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white rounded-lg text-sm font-medium transition disabled:opacity-50"
            >
              {isPending ? 'Validating...' : 'Next Step'}
            </button>
          ) : (
            <button
              type="submit"
              name="intent"
              value="submit"
              disabled={isPending}
              className="ml-auto px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg text-sm font-medium transition disabled:opacity-50"
            >
              {isPending ? 'Submitting...' : 'Submit Application'}
            </button>
          )}
        </div>
      </form>
    </div>
  );
}

```

---

### Core Principles for Dynamic Step Validation

- **Explicit History Stack over Step Arithmetic:** By tracking `history: StepId[]`, going backwards pops the exact node the user just visited, regardless of whether their branch was 2 steps or 4 steps long.
- **Orphan Data Stripping:** Pruning inactive branch properties (`pruneObsoleteBranchData`) prevents leftover form values from conflicting with Zod's discriminated union at final submission.
- **Discriminated Union on Final Submit:** Validating `MasterOnboardingSchema` ensures complete type safety across all branch paths before the payload touches the database.

---

# **Principal-level solution: Reliable Kafka consumer recovery**

I would design this using five mechanisms:

1. **Transactional inbox** for duplicate detection.
2. **Version fencing** to reject stale events.
3. **Atomic database transactions** for consumer state and side effects.
4. **Retry with backoff** for temporary failures.
5. **Dead-letter handling and reconciliation** for events that cannot be processed automatically.

The central principle is:

**Kafka provides durable event delivery, but the consumer must guarantee that processing is safe to repeat.**

Let's walk through the failure scenario.

## **1. Proposed architecture**

**Kafka topic**

45 approval events

**Notification consumer**

Validate · Deduplicate · Version check

**Consumer database transaction**

Inbox record + version check + notification outbox

**Successful processing**

Commit and acknowledge offset

**Failed processing**

Retry / DLQ / alert

## **2. Step 1 — Implement the transactional inbox**

The consumer must recognize previously processed events.

I would create an inbox collection:

```typescript
interface InboxEvent {
  consumerName: string;
  eventId: string;
  transactionId: string;
  aggregateVersion: number;
  processedAt: Date;
}
```

Create a unique compound index:

```javascript
db.inbox.createIndex(
  {
    consumerName: 1,
    eventId: 1,
  },
  { unique: true },
);
```

Why include `consumerName`?

Because different consumers have independent processing responsibilities. The notification service and audit service must be able to process the same event independently.

### **Consumer processing**

```typescript
async function processEvent(event: ApprovalEvent) {
  await session.withTransaction(async () => {
    const existing = await Inbox.findOne({
      consumerName: "notification-service",
      eventId: event.eventId,
    }).session(session);

    if (existing) {
      return;
    }

    // Validate and update notification state.

    await Notification.create(
      [
        {
          eventId: event.eventId,
          transactionId: event.transactionId,
          status: "APPROVED",
        },
      ],
      { session },
    );

    await Inbox.create(
      [
        {
          consumerName: "notification-service",
          eventId: event.eventId,
          transactionId: event.transactionId,
          aggregateVersion: event.aggregateVersion,
          processedAt: new Date(),
        },
      ],
      { session },
    );
  });
}
```

The important detail is that the inbox record and database side effect commit together.

If the transaction fails, neither is committed.

If Kafka redelivers the event, the inbox prevents duplicate processing.

For production, handle duplicate-key races as an already-processed outcome, and ensure that the inbox uniqueness constraint is enforced by the database rather than by an application-level lookup alone.

## **3. Step 2 — Handle the database crash after 30 events**

Let's examine the failure.

**Events delivered**\
**45**

**Events committed**

30

**Events not committed**

15

**Database crashes.**

Kafka has not received successful acknowledgements for some in-flight events.

When the database becomes available again:

1. The consumer restarts.
2. Kafka redelivers unacknowledged events.
3. The consumer checks the inbox.
4. Previously committed events are skipped.
5. Uncommitted events are processed normally.

For example:

| Event | Previous status | Redelivery result |
| ----- | --------------- | ----------------- |
| E101  | Committed       | Skip              |
| E102  | Committed       | Skip              |
| E103  | Not committed   | Process           |
| E104  | Not committed   | Process           |

This is why the inbox and consumer side effect must be in one database transaction.

### **Kafka offset management**

I would disable automatic offset commits and commit offsets only after the corresponding database processing succeeds.

For batched processing, offsets must be committed only through the highest **contiguous successfully processed offset** in each partition.

For example:

```plaintext
Offset 100 → Success
Offset 101 → Success
Offset 102 → Failure
Offset 103 → Success
```

The consumer cannot commit offset 103 while 102 is still unprocessed.

Kafka commits represent progress through a partition, not independent acknowledgements for arbitrary records.

## **4. Step 3 — Implement version fencing**

Now consider this scenario:

```plaintext
T101 version 10
       |
       v
T101 version 12 processed
       |
       v
Delayed version 11 arrives
```

We must not let version 11 overwrite version 12.

Maintain a versioned notification state:

```typescript
interface NotificationState {
  transactionId: string;
  latestVersion: number;
  status: string;
}
```

The update must be conditional:

```typescript
const result = await NotificationState.updateOne(
  {
    transactionId: event.transactionId,
    latestVersion: { $lt: event.aggregateVersion },
  },
  {
    $set: {
      latestVersion: event.aggregateVersion,
      status: event.status,
    },
  },
  { session },
);
```

If the update matches no document, check the existing state:

- If its version is greater, this event is stale.
- If its version is equal, this may be a duplicate or conflicting event.
- If no document exists, create it with an appropriate concurrency-safe upsert strategy.

The inbox record should still be committed for a valid stale event that has been intentionally handled and discarded. Otherwise, Kafka may repeatedly deliver it.

**Important distinction:** A stale event is not necessarily a processing failure. It may be successfully consumed and safely ignored.

For patch events, however, a version gap must trigger recovery rather than silently skipping intermediate changes.

## **5. Step 4 — Separate notification creation from notification delivery**

There is another failure we must consider.

Suppose the notification consumer saves the notification to its database, but crashes before sending an email or push notification.

We need another transactional outbox.

```plaintext
Kafka approval event
       |
       v
Notification consumer
       |
       v
Database transaction
   ├── Inbox record
   ├── Notification record
   └── Notification outbox record
       |
       v
Notification publisher
       |
       v
Email / Push provider
```

The notification record and notification outbox record are committed together with the inbox.

A separate worker delivers the notification.

For example:

```typescript
await session.withTransaction(async () => {
  await Inbox.create([inboxRecord], { session });

  await Notification.create([notification], { session });

  await NotificationOutbox.create([outboxEvent], {
    session,
  });
});
```

The notification publisher retries delivery using a stable provider idempotency key where supported.

Without provider-side idempotency or a reliable delivery-status reconciliation mechanism, exactly-once external notification delivery cannot be guaranteed.

I would distinguish:

- Exactly-once database state transition within the consumer's database transaction.
- At-least-once Kafka delivery.
- Potentially repeated external delivery attempts, controlled through provider idempotency and reconciliation.

## **6. Step 5 — Retry policy for temporary outages**

The notification service is temporarily unavailable.

I would classify failures rather than retrying everything identically.

| Failure                   | Action                        |
| ------------------------- | ----------------------------- |
| Database unavailable      | Retry                         |
| Network timeout           | Retry                         |
| Temporary provider outage | Retry notification outbox     |
| Rate limit                | Retry using provider guidance |
| Invalid event schema      | DLQ                           |
| Permanently invalid data  | DLQ and investigate           |
| Duplicate event           | Acknowledge safely            |
| Stale event               | Record and acknowledge safely |
| Version gap               | Reconcile or request replay   |

### **Exponential backoff**

A typical retry strategy:

```typescript
function retryDelay(attempt: number) {
  const baseDelay = 1000;
  const maxDelay = 60000;

  const exponential = Math.min(baseDelay * 2 ** attempt, maxDelay);

  return Math.random() * exponential;
}
```

This uses jitter to prevent all consumers from retrying simultaneously.

I would also introduce:

- Maximum attempts or retry age, depending on event criticality.
- Circuit breaker for persistent dependency failures.
- Bounded concurrency.
- Monitoring of consumer lag.
- Alerts for prolonged processing delays.

For a database outage, I would generally pause consumption or allow controlled retries rather than rapidly moving valid banking events to a dead-letter queue.

## **7. Step 6 — Dead-letter queue handling**

A DLQ is for events that cannot be processed through normal recovery.

Example:

```typescript
interface DeadLetterEvent {
  originalEventId: string;
  originalTopic: string;
  originalPartition: number;
  originalOffset: number;
  payload: object;
  failureReason: string;
  attempts: number;
  failedAt: Date;
}
```

When an event repeatedly fails because of invalid data or an incompatible schema, I would:

1. Preserve the original payload.
2. Record the failure and source offset.
3. Publish or persist the event in a durable DLQ.
4. Alert the operations team.
5. Fix the underlying issue.
6. Replay the event through the normal idempotent consumer.

Never silently discard an approval event.

Also, avoid moving events to a DLQ simply because the database is temporarily unavailable. That would turn a temporary infrastructure outage into an unnecessary manual recovery problem.

For ordering-sensitive events, DLQ handling needs special care. If version 11 is blocked, processing version 12 for the same transaction may be unsafe when events are patches. Either pause that aggregate's processing or reconstruct its authoritative state before continuing.

## **8. Step 7 — What if version 12 was processed before version 11?**

Let's make the scenario more difficult.

| Event | Version | Arrival |
| ----- | ------- | ------- |
| E101  | 10      | First   |
| E103  | 12      | Second  |
| E102  | 11      | Third   |

For full-state events:

- Apply version 10.
- Apply version 12.
- Treat version 11 as stale.
- Commit its inbox record.
- Do not overwrite version 12.

For incremental patch events:

- Version 12 may depend on version 11.
- Detect the gap.
- Buffer or reconcile using an authoritative snapshot.
- Do not apply version 12 blindly.

This is an important interview distinction.

**Version fencing protects against stale writes; it does not automatically reconstruct missing business events.**

## **9. Step 8 — Final recovery architecture**

**Kafka approval topic**

At-least-once delivery

**Notification consumer**

Schema validation · Inbox deduplication

**Atomic consumer database transaction**

Inbox + version fencing + notification + outbox

**Committed**

Commit Kafka offset

**Failed**

Retry or DLQ

**Notification outbox publisher**

Retry external delivery

## **10. How I would monitor this in production**

| Metric                         | Why it matters                       |
| ------------------------------ | ------------------------------------ |
| Kafka consumer lag             | Detect processing delays             |
| Inbox duplicate count          | Understand redelivery frequency      |
| Oldest unprocessed event       | Detect stuck processing              |
| Version-gap count              | Detect missing or delayed events     |
| Retry count                    | Identify unstable dependencies       |
| DLQ size                       | Detect permanent failures            |
| Outbox publishing latency      | Measure notification delivery delays |
| Notification delivery failures | Track provider reliability           |

I would also propagate `eventId`, `operationId`, `transactionId`, and correlation IDs through logs and traces.

Avoid logging sensitive banking payloads unnecessarily.

## **11. Final principal-level interview answer**

"I would use a transactional inbox for consumer idempotency. Every consumer would have a unique event ID constraint, and the inbox record would be committed atomically with the consumer's database side effects.

Kafka offsets would be committed only after successful database commits. If the consumer crashes after processing 30 events, Kafka redelivers unacknowledged events, and the inbox prevents duplicate side effects.

For stale events, I would maintain aggregate versions and perform conditional database updates. Version 11 cannot overwrite version 12. If events are incremental patches and a version gap is detected, I would reconcile rather than blindly discard events.

For temporary failures, I would implement exponential backoff, jitter, bounded retries, and circuit breaking. Permanently invalid events would go to a durable DLQ with an operational replay mechanism.

Finally, I would use another transactional outbox for external notifications, because saving a notification and sending an email are also separate operations.

This provides at-least-once delivery with effectively-once database processing, eventual recovery, and protection against stale state."

## **12. Final follow-up: the hardest consistency problem**

Principal / Distributed architecture

Now suppose two notification consumers process different Kafka partitions.

- Consumer A processes T101 version 12.
- Consumer B processes T101 version 13.
- Both attempt to update the same notification state.
- Consumer B commits first.
- Consumer A commits afterward.
- The inbox records are in separate transactions.

**How would you guarantee that version 12 cannot overwrite version 13, even when both consumers operate concurrently on different partitions?**

Consider atomic conditional updates, unique indexes, database write conflicts, aggregate ownership, and fencing tokens.

The key insight: Kafka partition ordering alone cannot protect an aggregate when its events are allowed to arrive through different partitions.
